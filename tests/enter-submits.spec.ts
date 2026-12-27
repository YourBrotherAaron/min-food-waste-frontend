import { test, expect, type Page } from '@playwright/test';

const fakeUser = { id: 1, name: 'Jane', email: 'jane@email.com' };

// Answers one API call and keeps the bodies that were sent to it
async function mockApi(page: Page, path: string, response: { status: number; json?: unknown }) {
  const requests: unknown[] = [];
  await page.route(`**/api${path}`, async (route) => {
    requests.push(route.request().postDataJSON());
    await route.fulfill(response);
  });
  return requests;
}

async function openSettings(page: Page) {
  await page.addInitScript((user) => {
    localStorage.setItem('auth-storage', JSON.stringify({ state: { user }, version: 0 }));
  }, fakeUser);
  // Otherwise a backend that runs on this computer logs the fake user out
  await mockApi(page, '/users/me/taste', {
    status: 200,
    json: { cuisines: [], diet: null, intolerances: [], dislikedIngredients: [] },
  });
  await page.goto('/settings/account');
}

test('Enter logs in', async ({ page }) => {
  const requests = await mockApi(page, '/auth/login', { status: 200, json: fakeUser });

  await page.goto('/auth?mode=login');
  await page.getByTestId('login-email').fill('jane@email.com');
  await page.getByTestId('login-password').fill('secret123');
  await page.getByTestId('login-password').press('Enter');

  await expect(page).toHaveURL('/make-weekplan');
  expect(requests).toEqual([{ email: 'jane@email.com', password: 'secret123' }]);
});

test('Enter registers after correcting the email address', async ({ page }) => {
  const requests = await mockApi(page, '/auth/register', { status: 202 });

  await page.goto('/auth?mode=register');
  const email = page.getByTestId('register-email');
  await email.fill('not-an-email');
  await email.blur();
  await expect(page.getByTestId('register-email-error')).toBeVisible();
  await email.fill('jane@email.com');
  await email.press('Enter');

  await expect(page.getByTestId('check-email')).toBeVisible();
  expect(requests).toEqual([{ email: 'jane@email.com' }]);
});

test('Enter finishes the sign-up', async ({ page }) => {
  const requests = await mockApi(page, '/auth/verify-email', { status: 200, json: fakeUser });

  await page.goto('/verify-email#token=abc-123');
  await page.getByTestId('verify-name').fill('Jane');
  await page.getByTestId('verify-password').fill('secret123');
  await page.getByTestId('verify-confirm-password').fill('secret123');
  await page.getByTestId('verify-confirm-password').press('Enter');

  await expect(page).toHaveURL('/taste');
  expect(requests).toHaveLength(1);
});

test('Enter saves the profile after correcting the email address', async ({ page }) => {
  const requests = await mockApi(page, '/users/me/update', { status: 200, json: { ...fakeUser, name: 'Janet' } });

  await openSettings(page);
  await page.getByPlaceholder('Your name').fill('Janet');
  const email = page.getByPlaceholder('Your email');
  await email.fill('not-an-email');
  await email.blur();
  await expect(page.getByText('Invalid email format')).toBeVisible();
  await email.fill('jane@email.com');
  await email.press('Enter');

  await expect(page.getByText('Changes saved!')).toBeVisible();
  expect(requests).toEqual([{ name: 'Janet' }]);
});

test('Enter changes the password', async ({ page }) => {
  const requests = await mockApi(page, '/users/me/update-password', { status: 204 });

  await openSettings(page);
  await page.getByPlaceholder('Enter your current password').fill('secret123');
  await page.getByPlaceholder('Enter a new password').fill('secret456');
  await page.getByPlaceholder('Repeat your new password').fill('secret456');
  await page.getByPlaceholder('Repeat your new password').press('Enter');

  await expect(page.getByText('Password updated!')).toBeVisible();
  expect(requests).toHaveLength(1);
});

test('errors only show after leaving a field', async ({ page }) => {
  await page.goto('/auth?mode=login');
  await page.getByTestId('login-email').pressSequentially('jane');
  await expect(page.getByTestId('login-email')).toHaveValue('jane');
  await expect(page.locator('.error-message')).toHaveCount(0);

  await page.getByTestId('login-password').focus();
  await expect(page.getByTestId('login-email-error')).toHaveText('Invalid email format');
  await expect(page.getByTestId('login-password-error')).toHaveCount(0);
});
