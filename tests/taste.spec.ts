import { test, expect, type Page } from '@playwright/test';

const emptyTaste = { cuisines: [], diet: null, intolerances: [], dislikedIngredients: [], allergyConsent: false };
const filledTaste = { cuisines: ['ITALIAN'], diet: 'VEGAN', intolerances: ['PEANUT'], dislikedIngredients: ['olives'], allergyConsent: true };

const recipes = (count: number, name = 'Recipe') => Array.from({ length: count }, (_, i) => ({
  id: i + 1,
  title: `${name} ${i + 1}`,
  imageUrl: '',
  readyInMinutes: 45,
  servings: 2,
  summary: '',
  sourceName: 'Foodista',
  sourceUrl: `https://www.foodista.com/recipe/${i + 1}`,
}));

// Logs in and answers the API like the backend, remembering what was saved and how often recipes were loaded
async function open(page: Page, path: string, taste: object = emptyTaste) {
  const calls = { saved: [] as unknown[], lists: 0, searches: [] as (string | null)[] };
  let current = taste;

  await page.addInitScript(() => {
    localStorage.setItem('auth-storage', JSON.stringify({
      state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
    }));
  });
  await page.route('**/api/users/me/taste', async (route) => {
    if (route.request().method() === 'PUT') {
      current = route.request().postDataJSON();
      calls.saved.push(current);
    }
    await route.fulfill({ json: current });
  });
  await page.route('**/api/favorites/me', (route) => route.fulfill({ json: [] }));
  await page.route('**/api/recipes/load-recipes', async (route) => {
    calls.lists++;
    await route.fulfill({ json: recipes(25) });
  });
  await page.route('**/api/recipes/search?*', async (route) => {
    calls.searches.push(new URL(route.request().url()).searchParams.get('value'));
    await route.fulfill({ json: recipes(20, 'Soup') });
  });

  await page.goto(path);
  return calls;
}

const ingredientInput = (page: Page) => page.getByLabel("Ingredients you don't like");
const tags = (page: Page) => page.locator('.taste-tag');
const consent = (page: Page) => page.getByRole('checkbox', { name: 'may save my allergies' });
const recipeCards = (page: Page) => page.locator('.recipe-card');

test('saving a taste goes to the recipes', async ({ page }) => {
  const calls = await open(page, '/taste');

  await page.getByLabel('Italian').check();
  await page.getByLabel('Thai').check();
  await page.getByLabel('Thai').uncheck();
  await page.getByLabel('Vegetarian').check();
  await page.getByLabel('Tree nuts').check();
  await consent(page).check();
  await ingredientInput(page).fill(' mushrooms, blue cheese,, Mushrooms ');
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page).toHaveURL('/make-weekplan');
  await expect(page.getByText('Always check the ingredients')).toBeVisible();
  await expect(page.getByText('These are popular recipes')).toHaveCount(0);
  expect(calls.saved).toEqual([{
    cuisines: ['ITALIAN'],
    diet: 'VEGETARIAN',
    intolerances: ['TREE_NUT'],
    dislikedIngredients: ['mushrooms', 'blue cheese'],
    allergyConsent: true,
  }]);
});

test('skipping saves nothing, and the recipes link back to the taste page', async ({ page }) => {
  const calls = await open(page, '/taste');

  await page.getByRole('link', { name: 'Skip for now' }).click();
  await expect(page).toHaveURL('/make-weekplan');
  expect(calls.saved).toEqual([]);

  await page.getByRole('link', { name: 'Tell us what you like' }).click();
  await expect(page).toHaveURL('/taste');
});

test('something that is not an ingredient is not saved', async ({ page }) => {
  const calls = await open(page, '/taste');

  await ingredientInput(page).fill('olives, 100%');
  await ingredientInput(page).press('Enter');

  await expect(page.getByRole('alert')).toContainText('"100%"');
  await expect(tags(page)).toHaveCount(0);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('alert')).toContainText('"100%"');
  expect(calls.saved).toEqual([]);
});

test('Enter adds an ingredient that can be removed again, and saves when nothing is typed', async ({ page }) => {
  const calls = await open(page, '/taste');

  await ingredientInput(page).fill('mushrooms');
  await ingredientInput(page).press('Enter');
  await ingredientInput(page).fill('olives');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  await expect(tags(page)).toHaveText(['mushrooms', 'olives']);
  await expect(ingredientInput(page)).toHaveValue('');
  expect(calls.saved).toEqual([]);

  await page.getByRole('button', { name: 'Remove mushrooms' }).click();
  await expect(tags(page)).toHaveText(['olives']);

  await ingredientInput(page).press('Enter');
  await expect(page).toHaveURL('/make-weekplan');
  expect(calls.saved).toEqual([{ ...emptyTaste, dislikedIngredients: ['olives'] }]);
});

test('every cuisine and allergy has a picture that loads', async ({ page }) => {
  await open(page, '/taste');

  const pictures = page.locator('.taste-card img:not(.taste-card__flag)');
  await expect(pictures).toHaveCount(19 + 12);
  await expect(page.locator('.taste-card__flag')).toHaveCount(14);
  await expect.poll(() => page.locator('.taste-card img').evaluateAll((images) =>
    images.filter((image) => !(image as HTMLImageElement).naturalWidth).length)).toBe(0);
});

test('settings show the saved taste, and changing it loads a new list', async ({ page }) => {
  const calls = await open(page, '/make-weekplan', filledTaste);
  await expect(recipeCards(page)).toHaveCount(12);
  expect(calls.lists).toBe(1);

  // Inside the app, so the recipes that are already loaded stay in memory
  await page.evaluate(() => {
    history.pushState({}, '', '/settings');
    dispatchEvent(new PopStateEvent('popstate'));
  });
  await expect(page.getByLabel('Italian')).toBeChecked();
  await expect(page.getByLabel('Vegan')).toBeChecked();
  await expect(page.getByLabel('Peanut')).toBeChecked();
  await expect(tags(page)).toHaveText(['olives']);

  await page.getByLabel('I eat everything').check();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Saved!')).toBeVisible();
  expect(calls.saved).toEqual([{ ...filledTaste, diet: null }]);

  await page.goBack();
  await expect(recipeCards(page)).toHaveCount(12);
  expect(calls.lists).toBe(2);
});

test('"Load more" shows the rest of the list without a new request', async ({ page }) => {
  const calls = await open(page, '/make-weekplan');

  await expect(recipeCards(page)).toHaveCount(12);
  await page.getByRole('button', { name: 'Load more' }).click();
  await expect(recipeCards(page)).toHaveCount(24);
  await page.getByRole('button', { name: 'Load more' }).click();
  await expect(recipeCards(page)).toHaveCount(25);
  await expect(page.getByRole('button', { name: 'Load more' })).toHaveCount(0);
  expect(calls.lists).toBe(1);
});

test('every recipe shows its time and links to its source', async ({ page }) => {
  await open(page, '/make-weekplan');

  const first = recipeCards(page).first();
  await expect(first.getByText('45 min')).toBeVisible();
  await expect(first.getByRole('link', { name: 'Foodista' }))
    .toHaveAttribute('href', 'https://www.foodista.com/recipe/1');
  await expect(page.getByRole('link', { name: 'spoonacular' })).toBeVisible();
});

test('searching starts at the first twelve results', async ({ page }) => {
  const calls = await open(page, '/make-weekplan');

  await page.getByRole('button', { name: 'Load more' }).click();
  await page.getByPlaceholder('Search recipes...').fill('chicken soup');
  await page.getByPlaceholder('Search recipes...').press('Enter');

  await expect(page.getByText('Soup 1', { exact: true })).toBeVisible();
  await expect(recipeCards(page)).toHaveCount(12);
  expect(calls.searches).toEqual(['chicken soup']);
});

test('too many requests are explained and not repeated', async ({ page }) => {
  await open(page, '/taste');
  let requests = 0;
  await page.route('**/api/recipes/load-recipes', async (route) => {
    requests++;
    await route.fulfill({ status: 429 });
  });

  await page.getByRole('link', { name: 'Skip for now' }).click();

  await expect(page.getByRole('alert')).toContainText('try again in a few minutes');
  expect(requests).toBe(1);
});

test('allergies are only saved with permission', async ({ page }) => {
  const calls = await open(page, '/taste');
  const save = page.getByRole('button', { name: 'Save' });
  await expect(consent(page)).toHaveCount(0);

  await page.getByLabel('Peanut').check();
  await expect(consent(page)).not.toBeChecked();
  await save.click();
  await expect(page.getByRole('alert')).toContainText('We need your permission');
  await expect(consent(page)).toBeFocused();
  // In a new tab, so the choices on this page are not lost
  await expect(page.getByRole('link', { name: 'Read more' })).toHaveAttribute('target', '_blank');
  expect(calls.saved).toEqual([]);

  await page.getByRole('button', { name: 'remove your allergies' }).click();
  await expect(page.getByLabel('Peanut')).not.toBeChecked();
  await expect(consent(page)).toHaveCount(0);

  // Asks again after the allergies were removed
  await page.getByLabel('Peanut').check();
  await consent(page).check();
  await page.getByLabel('Peanut').uncheck();
  await page.getByLabel('Egg').check();
  await expect(consent(page)).not.toBeChecked();
  await consent(page).check();
  await save.click();
  await expect(page).toHaveURL('/make-weekplan');
  expect(calls.saved).toEqual([{ ...emptyTaste, intolerances: ['EGG'], allergyConsent: true }]);
});

test('removing the allergies in the settings takes back the permission', async ({ page }) => {
  const calls = await open(page, '/settings', filledTaste);
  await expect(consent(page)).toBeChecked();

  await page.getByLabel('Peanut').uncheck();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await expect(page.getByText('Saved!')).toBeVisible();
  expect(calls.saved).toEqual([{ ...filledTaste, intolerances: [], allergyConsent: false }]);
});
