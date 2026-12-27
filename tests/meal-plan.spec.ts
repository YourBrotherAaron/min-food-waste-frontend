import { test, expect, type Page } from '@playwright/test';

const ingredient = (name: string) => ({ name, amount: 2, unit: '' });

const meal = (id: number, title: string, steps: string[]) => ({
  id, externalId: 1000 + id, title, imageUrl: '', readyInMinutes: 75, servings: 4,
  // Spoonacular starts at 1 again for every part of a recipe
  instructions: steps.map((step) => ({ number: 1, step })),
  ingredients: [ingredient('onions'), ingredient('eggs')],
});

const plan = {
  id: 7, name: 'Christmas week', createdAt: '2026-12-20T10:00:00Z', lastOpened: '2026-12-20T10:00:00Z',
  meals: [
    meal(1, 'Soup', ['Chop the onions.', 'Boil the water.', 'Serve.']),
    meal(2, "Mom's Beef & Rice", []),
  ],
};

async function open(page: Page) {
  await page.addInitScript(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
  })));
  await page.route('**/api/**', (route) => route.fulfill({ json: plan }));
  await page.goto('/meal-plan?id=7');
}

const openMeal = (page: Page, title: string) =>
  page.getByRole('navigation', { name: 'Meals' }).getByRole('button', { name: title }).click();

test('the plan shows one recipe at a time, with numbered steps', async ({ page }) => {
  await open(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Christmas week');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Soup');
  await expect(page.locator('.meal-steps__number')).toHaveText(['1', '2', '3']);

  await openMeal(page, "Mom's Beef & Rice");
  await expect(page.getByRole('heading', { level: 2 })).toHaveText("Mom's Beef & Rice");
  await expect(page.getByText('Chop the onions.')).toHaveCount(0);
});

test('ticked ingredients stay ticked after a look at another meal', async ({ page }) => {
  await open(page);
  await page.getByRole('checkbox', { name: 'onions' }).check();

  await openMeal(page, "Mom's Beef & Rice");
  await expect(page.getByRole('checkbox', { name: 'onions' })).not.toBeChecked();

  await openMeal(page, 'Soup');
  await expect(page.getByRole('checkbox', { name: 'onions' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'eggs' })).not.toBeChecked();
});

test('a recipe without steps links to the original', async ({ page }) => {
  await open(page);
  await openMeal(page, "Mom's Beef & Rice");
  await expect(page.getByRole('link', { name: 'Open the recipe' }))
    .toHaveAttribute('href', 'https://spoonacular.com/recipes/mom-s-beef-rice-1002');
  await expect(page.getByRole('button', { name: 'Start cooking' })).toHaveCount(0);
});

test('cooking mode shows one step at a time', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Start cooking' }).click();

  const cooking = page.getByRole('dialog', { name: 'Cooking Soup' });
  await expect(cooking.getByText('Step 1 of 3')).toBeVisible();
  await expect(cooking.getByText('Chop the onions.')).toBeVisible();
  await expect(cooking.getByRole('button', { name: 'Back' })).toBeDisabled();

  await cooking.getByRole('button', { name: 'Next step' }).click();
  await expect(cooking.getByText('Boil the water.')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(cooking.getByText('Step 1 of 3')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(cooking.getByText('Step 3 of 3')).toBeVisible();

  await cooking.getByRole('button', { name: 'Done' }).click();
  await expect(cooking).toHaveCount(0);
});
