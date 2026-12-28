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

test('deleting the account needs the password, and forgets everything in this browser', async ({ page }) => {
  const passwords: string[] = [];
  await page.route('**/api/users/me/delete', async (route) => {
    const { password } = route.request().postDataJSON();
    passwords.push(password);
    await route.fulfill({ status: password === 'Password1!' ? 200 : 422 });
  });
  await open(page, '/settings/account');
  await page.evaluate(() => localStorage.setItem('week-plan-storage', JSON.stringify({
    state: { selectedRecipes: [{ id: 1, title: 'Soup' }] }, version: 1,
  })));
  await page.reload();

  const dialog = page.getByRole('dialog', { name: 'Delete your account' });
  await page.getByRole('button', { name: 'Delete my account' }).click();
  await dialog.getByRole('button', { name: 'Keep my account' }).click();
  await expect(dialog).toHaveCount(0);
  expect(passwords).toEqual([]);

  await page.getByRole('button', { name: 'Delete my account' }).click();
  await dialog.getByLabel('Your password').fill('wrong');
  await dialog.getByRole('button', { name: 'Delete for good' }).click();
  await expect(dialog.getByRole('alert')).toHaveText('Incorrect password. Please try again.');

  await dialog.getByLabel('Your password').fill('Password1!');
  await dialog.getByRole('button', { name: 'Delete for good' }).click();
  await expect(page).toHaveURL('/auth');
  await expect(page.getByText('Your account and everything in it is deleted.')).toBeVisible();
  expect(passwords).toEqual(['wrong', 'Password1!']);

  const stored = await page.evaluate(() => ['auth-storage', 'week-plan-storage'].map((key) => localStorage.getItem(key)).join());
  expect(stored).not.toContain('Jane');
  expect(stored).not.toContain('Soup');
});
