import { test, expect } from '@playwright/test';

const fakeUser = { id: 1, name: 'Jane', email: 'jane@email.com' };

test.describe('login', () => {
  test('successful login redirects to /make-weekplan', async ({ page }) => {
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=login');
    await page.getByPlaceholder('Jane@email.com').fill('jane@email.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL('/make-weekplan');
  });

  test('wrong credentials show an error message', async ({ page }) => {
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({ status: 401, json: { message: 'Unauthorized' } });
    });

    await page.goto('/auth?mode=login');
    await page.getByPlaceholder('Jane@email.com').fill('jane@email.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('wrong-password');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Email or password is incorrect.')).toBeVisible();
    await expect(page).toHaveURL('/auth?mode=login');
  });

  test('invalid email is rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/login', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=login');
    await page.getByPlaceholder('Jane@email.com').fill('not-an-email');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret123');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Invalid email format')).toBeVisible();
    expect(apiWasCalled).toBe(false);
  });
});

test.describe('register', () => {
  test('successful registration redirects to /make-weekplan', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=register');
    await page.getByPlaceholder('Jane', { exact: true }).fill('Jane');
    await page.getByPlaceholder('Jane@email.com').fill('jane@email.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret123');
    await page.getByPlaceholder('Confirm password').fill('secret123');
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page).toHaveURL('/make-weekplan');
  });

  test('existing email shows a duplicate-account error', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({ status: 409, json: { message: 'Conflict' } });
    });

    await page.goto('/auth?mode=register');
    await page.getByPlaceholder('Jane', { exact: true }).fill('Jane');
    await page.getByPlaceholder('Jane@email.com').fill('taken@email.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret123');
    await page.getByPlaceholder('Confirm password').fill('secret123');
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page.getByText('An account with this email already exists.')).toBeVisible();
  });

  test('mismatched passwords are rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/register', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=register');
    await page.getByPlaceholder('Jane', { exact: true }).fill('Jane');
    await page.getByPlaceholder('Jane@email.com').fill('jane@email.com');
    await page.getByPlaceholder('Password', { exact: true }).fill('secret123');
    await page.getByPlaceholder('Confirm password').fill('different123');
    await page.getByRole('button', { name: 'Signup' }).click();

    await expect(page.getByText('Passwords do not match')).toBeVisible();
    expect(apiWasCalled).toBe(false);
  });
});
