import { test, expect, type Page } from '@playwright/test';

import { formatMinutes } from '../src/utils/formatMinutes';
import { dietLabels, recipeFacts } from '../src/utils/recipeFacts';

const recipes = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1, title: `Recipe ${i + 1}`, imageUrl: '', readyInMinutes: 139, servings: 1, healthScore: 34,
  summary: 'One serving contains <b>394 calories</b>, <b>23g of protein</b>, and <b>17g of fat</b>. Try <a href="https://spoonacular.com/x">this</a>.',
  sourceName: 'Foodista', sourceUrl: 'https://www.foodista.com/recipe/1',
  diets: ['gluten free', 'dairy free', 'fodmap friendly'], ingredients: ['beef', 'sugar', 'beef'],
}));

async function open(page: Page) {
  const saved: string[] = [];
  await page.addInitScript(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
  })));
  await page.route('**/api/users/me/taste', (route) => route.fulfill({
    json: { cuisines: ['ITALIAN'], diet: null, intolerances: [], dislikedIngredients: [] },
  }));
  await page.route('**/api/recipes/load-recipes', (route) => route.fulfill({ json: recipes }));
  await page.route('**/api/favorites/*', (route) => {
    saved.push(`${route.request().method()} ${route.request().url().split('/').pop()}`);
    return route.fulfill({ json: {} });
  });
  await page.goto('/make-weekplan');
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
