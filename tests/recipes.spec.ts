import { test, expect, type Page } from '@playwright/test';

import { formatMinutes } from '../src/utils/formatMinutes';
import { dietLabels, recipeFacts } from '../src/utils/recipeFacts';

const recipes = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1, title: `Recipe ${i + 1}`, imageUrl: '', readyInMinutes: 139, servings: 1, healthScore: 34,
  summary: 'One serving contains <b>394 calories</b>, <b>23g of protein</b>, and <b>17g of fat</b>. Try <a href="https://spoonacular.com/x">this</a>.',
  sourceName: 'Foodista', sourceUrl: 'https://www.foodista.com/recipe/1',
  diets: ['gluten free', 'dairy free', 'fodmap friendly'], ingredients: ['beef', 'sugar', 'beef'],
}));

// As the backend sends it: its own ID in `id`, Spoonacular's in `externalId`
const favorite = (externalId: number) => ({ ...recipes[externalId - 1], id: 500 + externalId, externalId, ingredients: [], instructions: [] });

async function open(page: Page, { path = '/make-weekplan', favorites = [] as number[], failing = false } = {}) {
  const saved: string[] = [];
  let ids = favorites;
  await page.addInitScript(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
  })));
  await page.route('**/api/users/me/taste', (route) => route.fulfill({
    json: { cuisines: ['ITALIAN'], diet: null, intolerances: [], dislikedIngredients: [] },
  }));
  await page.route('**/api/recipes/load-recipes', (route) => route.fulfill({ json: recipes }));
  await page.route('**/api/favorites/*', (route) => {
    const method = route.request().method();
    const id = Number(route.request().url().split('/').pop());
    if (method === 'GET') return route.fulfill({ json: ids.map(favorite) });

    saved.push(`${method} ${id}`);
    if (failing) return route.fulfill({ status: 500, json: {} });
    ids = method === 'POST' ? [...ids, id] : ids.filter((other) => other !== id);
    return route.fulfill({ json: favorite(id) });
  });
  await page.goto(path);
  return saved;
}

const card = (page: Page, n: number) => page.locator('.recipe-card').nth(n - 1);

test('times and facts are easy to read', () => {
  expect([45, 60, 139].map(formatMinutes)).toEqual(['45 min', '1 h', '2 h 19 min']);
  expect(recipeFacts(recipes[0]).map(({ label, value }) => `${label} ${value}`))
    .toEqual(['calories 394', 'protein 23 g', 'fat 17 g', 'health score 34']);
  expect(recipeFacts({ summary: 'A nice dish.' })).toEqual([]);
  expect(dietLabels(['vegan', 'dairy free', 'lacto ovo vegetarian', 'gluten free'])).toEqual(['Vegan', 'Gluten free']);
  expect(dietLabels()).toEqual([]);
});

test('details show facts instead of the text, and adding works from there', async ({ page }) => {
  const saved = await open(page);
  await card(page, 1).getByRole('button', { name: 'Details' }).click();

  const details = page.getByRole('dialog', { name: 'Recipe 1' });
  await expect(details.getByText('2 h 19 min')).toBeVisible();
  await expect(details.getByRole('list', { name: 'Diets' }).getByRole('listitem')).toHaveText(['Gluten free', 'Dairy free']);
  await expect(details.locator('.recipe-details__ingredients li')).toHaveText(['beef', 'sugar']);
  await expect(details.getByText('One serving contains')).toHaveCount(0);

  await details.getByRole('button', { name: 'Save' }).click();
  await details.getByRole('button', { name: 'Add Recipe 1 to your plan' }).click();
  await expect.poll(() => saved).toEqual(['POST 1']);

  await page.keyboard.press('Escape');
  await expect(details).toHaveCount(0);
  await expect(card(page, 1)).toHaveClass(/recipe-card--selected/);
  await expect(card(page, 1).getByRole('button', { name: 'Favourite' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('(1/7) recipes selected')).toBeVisible();
});

test('the details close with the button and with a click next to them', async ({ page }) => {
  await open(page);
  const details = page.getByRole('dialog');

  await card(page, 1).getByRole('button', { name: 'Details' }).click();
  await details.getByRole('button', { name: 'Close' }).click();
  await expect(details).toHaveCount(0);

  await card(page, 1).getByRole('button', { name: 'Details' }).click();
  await expect(details).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(details).toHaveCount(0);
});

test('a full plan takes no more recipes', async ({ page }) => {
  await open(page);
  for (let n = 1; n <= 7; n++) await card(page, n).getByRole('button', { name: /^Add/ }).click();
  await expect(card(page, 8).getByRole('button', { name: /^Add/ })).toBeDisabled();

  await card(page, 1).getByRole('button', { name: /^Remove/ }).click();
  await expect(card(page, 8).getByRole('button', { name: /^Add/ })).toBeEnabled();
});

test('on a phone, two recipes fit next to each other and a tap opens the details', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);

  const [first, second] = [await card(page, 1).boundingBox(), await card(page, 2).boundingBox()];
  expect(first?.y).toBe(second?.y);
  await card(page, 1).getByRole('button', { name: 'Add Recipe 1 to your plan' }).click();
  await expect(card(page, 1)).toHaveClass(/recipe-card--selected/);
  await expect(card(page, 1).getByRole('button', { name: 'Details' })).toBeHidden();

  // On the title, which lies on top of the photo
  const title = await card(page, 1).getByRole('heading').boundingBox();
  await page.mouse.click(title!.x + 10, title!.y + 8);
  await expect(page.getByRole('dialog', { name: 'Recipe 1' })).toBeVisible();
});

const heart = (page: Page, n: number) => card(page, n).getByRole('button', { name: 'Favourite' });

test('hearts show what is saved, and a click removes it', async ({ page }) => {
  const saved = await open(page, { favorites: [2] });
  await expect(heart(page, 2)).toHaveAttribute('aria-pressed', 'true');
  await expect(heart(page, 1)).toHaveAttribute('aria-pressed', 'false');

  await heart(page, 2).click();
  await expect(heart(page, 2)).toHaveAttribute('aria-pressed', 'false');
  expect(saved).toEqual(['DELETE 2']);
});

test('the heart goes back when saving fails', async ({ page }) => {
  await open(page, { failing: true });
  await heart(page, 1).click();
  await expect(card(page, 1).getByRole('alert')).toContainText('try again later');
  await expect(heart(page, 1)).toHaveAttribute('aria-pressed', 'false');
});

test('a plan from favourites has exactly the chosen recipes', async ({ page }) => {
  let request: unknown;
  await page.route('**/api/meal-plan', (route) => {
    request = route.request().postDataJSON();
    return route.fulfill({ status: 500, json: {} });
  });
  await open(page, { path: '/favorites', favorites: [2, 3] });
  await card(page, 1).getByRole('button', { name: /^Add/ }).click();

  // The same recipe is also chosen in the list with all recipes
  await page.goto('/make-weekplan');
  await expect(card(page, 2)).toHaveClass(/recipe-card--selected/);
  await card(page, 1).getByRole('button', { name: /^Add/ }).click();

  await page.getByRole('button', { name: 'Make weekplan' }).click();
  await expect.poll(() => request).toMatchObject({ externalRecipeIds: [2, 1] });
});

test('recipes chosen before this fix get the right ID, once', async ({ page }) => {
  await page.addInitScript((selectedRecipes) => localStorage.setItem('week-plan-storage', JSON.stringify({
    state: { selectedRecipes, maxSelectableRecipes: 7 }, version: 0,
  })), [recipes[1], favorite(2), favorite(3)]);
  await open(page);

  await expect(page.getByText('(2/7) recipes selected')).toBeVisible();
  await expect(page.locator('.recipe-card--selected h2')).toHaveText(['Recipe 2', 'Recipe 3']);
});

test('a removed favourite stays on the page until you leave it', async ({ page }) => {
  await open(page, { path: '/favorites', favorites: [2, 3] });
  await heart(page, 1).click();
  await expect(heart(page, 1)).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.recipe-card')).toHaveCount(2);

  await page.reload();
  await expect(page.locator('.recipe-card h2')).toHaveText(['Recipe 3']);
});
