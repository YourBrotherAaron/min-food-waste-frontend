import { test, expect, type Page } from '@playwright/test';

const openMenu = (page: Page) => page.locator('.header-nav-icon .reusable-dropdown-trigger').click();
const menu = (page: Page) => page.locator('.profile-popup');

test('without a login, the account menu offers to log in or create an account', async ({ page }) => {
  await page.goto('/');
  await openMenu(page);

  await expect(menu(page).getByRole('button')).toHaveText(['Log in', 'Create account']);

  await menu(page).getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('login-title')).toBeVisible();

  await page.goto('/');
  await openMenu(page);
  await menu(page).getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByTestId('register-title')).toBeVisible();
});

test('signing out changes the account menu', async ({ page }) => {
  await page.route('**/api/auth/logout', (route) => route.fulfill({ status: 204 }));
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('auth-storage', JSON.stringify({
    state: { user: { id: 1, name: 'Jane', email: 'jane@email.com' } }, version: 0,
  })));
  await page.reload();

  await openMenu(page);
  await expect(menu(page)).toContainText('jane@email.com');
  await expect(menu(page).getByRole('button')).toHaveText(['Settings', 'Sign out']);

  await menu(page).getByRole('button', { name: 'Sign out' }).click();
  await expect(menu(page).getByRole('button')).toHaveText(['Log in', 'Create account']);
});
