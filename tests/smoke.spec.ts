import { test, expect } from '@playwright/test';

test('login form renders', async ({ page }) => {
  await page.goto('/auth?mode=login');

  await expect(page.getByText('Login now!')).toBeVisible();
  await expect(page.getByPlaceholder('Jane@email.com')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('protected page redirects to /auth when logged out', async ({ page }) => {
  await page.goto('/favorites');

  await expect(page).toHaveURL('/auth');
});

test('unknown URL lands on not-found page', async ({ page }) => {
  await page.goto('/some-nonsense-url');

  await expect(page).toHaveURL('/not-found');
});