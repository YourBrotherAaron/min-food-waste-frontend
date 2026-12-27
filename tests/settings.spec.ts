import { test, expect, type Page } from '@playwright/test';

async function open(page: Page, path: string) {
  await page.addInitScript(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
  })));
  await page.route('**/api/users/me/taste', (route) => route.fulfill({
    json: { cuisines: [], diet: null, intolerances: [], dislikedIngredients: [] },
  }));
  await page.goto(path);
}

const tab = (page: Page, name: string) => page.getByRole('navigation', { name: 'Settings' }).getByRole('link', { name });

test('preferences and account have their own tab', async ({ page }) => {
  await open(page, '/settings');
  await expect(tab(page, 'Preferences')).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('checkbox', { name: 'Italian' })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Metric' })).toBeVisible();
  await expect(page.getByPlaceholder('Enter your current password')).toBeHidden();

  await tab(page, 'Account').click();
  await expect(page).toHaveURL('/settings/account');
  await expect(tab(page, 'Account')).toHaveAttribute('aria-current', 'page');
  for (const name of ['Name', 'Email', 'Current Password', 'New Password', 'Confirm New Password']) {
    await expect(page.getByRole('textbox', { name, exact: true })).toBeVisible();
  }
  await expect(page.getByPlaceholder('Enter your current password')).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Italian' })).toBeHidden();
});

test('switching tabs keeps changes that are not saved yet', async ({ page }) => {
  await open(page, '/settings');
  await page.getByRole('checkbox', { name: 'Italian' }).check();
  await tab(page, 'Account').click();
  await page.getByPlaceholder('Your name').fill('Janet');

  await page.goBack();
  await expect(page.getByRole('checkbox', { name: 'Italian' })).toBeChecked();
  await tab(page, 'Account').click();
  await expect(page.getByPlaceholder('Your name')).toHaveValue('Janet');
});

test('an unknown tab opens the preferences', async ({ page }) => {
  await open(page, '/settings/something');
  await expect(page).toHaveURL('/settings');
  await expect(page.getByRole('checkbox', { name: 'Italian' })).toBeVisible();
});
