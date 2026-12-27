import { test, expect, type Page } from '@playwright/test';

const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

const meal = (id: number) => ({
  id, externalId: 100 + id, title: `Meal ${id}`, imageUrl: `https://images.test/${id}.png`, readyInMinutes: 30, servings: 2,
  summary: '',
  instructions: [{ id: 1, stepNumber: 1, step: 'Cut the onion.' }],
  ingredients: [{ id: 1, name: 'onion', amount: '1.0', unit: '' }],
});
const plan = {
  id: 7, name: 'Christmas week', createdAt: '2026-12-20T10:00:00Z', lastOpened: '2026-12-20T10:00:00Z',
  meals: [1, 2, 3, 4, 5, 6, 7].map(meal),
};

async function open(page: Page, path: string) {
  const renames: unknown[] = [];
  await page.addInitScript(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com', units: 'METRIC' } }, version: 0,
  })));
  await page.route('https://images.test/**', (route) =>
    route.request().url().endsWith('/3.png') ? route.fulfill({ status: 404 }) : route.fulfill({ contentType: 'image/png', body: PIXEL }));
  await page.route('**/api/meal-plan/**', (route) => {
    if (route.request().method() === 'PATCH') {
      renames.push(route.request().postDataJSON());
      return route.fulfill({ json: {} });
    }
    return route.fulfill({ json: route.request().url().endsWith('/me') ? [plan] : plan });
  });
  await page.goto(path);
  return renames;
}

const mainMenu = (page: Page) => page.getByRole('navigation', { name: 'Main menu' });

test('the menu shows which page is open', async ({ page }) => {
  await open(page, '/my-weeks');
  await expect(mainMenu(page).getByRole('link', { name: 'My weeks' })).toHaveClass(/nav-link--active/);
  await expect(mainMenu(page).getByRole('link', { name: 'Home' })).not.toHaveClass(/nav-link--active/);

  // A plan belongs to My weeks
  await page.getByRole('link', { name: 'Open plan' }).click();
  await expect(page).toHaveURL('/meal-plan?id=7');
  await expect(mainMenu(page).getByRole('link', { name: 'My weeks' })).toHaveClass(/nav-link--active/);
});

test('the menu opens and closes on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, '/my-weeks');
  await expect(mainMenu(page)).toBeHidden();
  await page.getByRole('button', { name: 'Toggle navigation menu' }).click();
  await expect(mainMenu(page).getByRole('link', { name: 'New meal plan' })).toBeVisible();
  await mainMenu(page).getByRole('link', { name: 'Home' }).click();
  await expect(page).toHaveURL('/');
  await expect(mainMenu(page)).toBeHidden();
});

test('a week shows its meals, photos and shopping list', async ({ page }) => {
  await open(page, '/my-weeks');
  const card = page.locator('.week-card');
  await expect(card.getByText('Meal 1, Meal 2, Meal 3 and 4 more')).toBeVisible();
  await expect(card.getByText('Made on 20 December 2026')).toBeVisible();
  await expect(card.getByText('+2', { exact: true })).toBeVisible();
  // The photo that doesn't load gets a drawing instead
  await expect(card.locator('.recipe-image-placeholder')).toHaveCount(1);
  await card.getByRole('link', { name: 'Shopping list' }).click();
  await expect(page).toHaveURL('/grocery-overview?id=7');
});

test('renaming a week saves once, and Escape keeps the old name', async ({ page }) => {
  const renames = await open(page, '/my-weeks');
  const name = page.getByLabel('Name of the plan');

  await page.getByRole('button', { name: 'Rename Christmas week' }).click();
  await name.fill('Something else');
  await name.press('Escape');
  await expect(page.getByRole('heading', { name: 'Christmas week' })).toBeVisible();

  await page.getByRole('button', { name: 'Rename Christmas week' }).click();
  await name.fill('Holiday');
  await name.press('Enter');
  await expect(page.getByRole('heading', { name: 'Holiday' })).toBeVisible();

  await page.getByRole('button', { name: 'Rename Holiday' }).click();
  await name.fill('New year');
  await page.getByRole('heading', { name: 'My week plans' }).click();
  await expect(page.getByRole('heading', { name: 'New year' })).toBeVisible();
  await expect.poll(() => renames).toEqual([{ mealPlanId: 7, name: 'Holiday' }, { mealPlanId: 7, name: 'New year' }]);
});
