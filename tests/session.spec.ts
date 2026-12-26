import { test, expect, type Page } from '@playwright/test';

const fakeUser = { id: 1, name: 'Jane', email: 'jane@email.com' };

// Starts logged in, with an access token the server no longer accepts until a refresh succeeds
async function startWithExpiredAccessToken(page: Page, refreshStatuses: number[]) {
  const calls = { refresh: 0, favorites: 0 };
  let refreshed = false;

  await page.addInitScript((user) => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', 'true');
      localStorage.setItem('auth-storage', JSON.stringify({ state: { user }, version: 0 }));
    }
  }, fakeUser);

  await page.route('**/api/**', async (route) => {
    const path = new URL(route.request().url()).pathname;

    if (path === '/api/auth/refresh') {
      const status = refreshStatuses[Math.min(calls.refresh, refreshStatuses.length - 1)];
      calls.refresh++;
      refreshed = status === 200;
      await route.fulfill({ status, json: status === 200 ? fakeUser : {} });
      return;
    }
    if (path === '/api/favorites/me') {
      calls.favorites++;
    }
    await route.fulfill(refreshed ? { status: 200, json: [] } : { status: 401, json: {} });
  });

  return calls;
}

test('an expired access token is refreshed without the user noticing', async ({ page }) => {
  const calls = await startWithExpiredAccessToken(page, [200]);

  await page.goto('/favorites');

  await expect(page.getByText('No favourites yet')).toBeVisible();
  await expect(page).toHaveURL('/favorites');
  expect(calls.refresh).toBe(1);
});

test('requests that fail together share one refresh', async ({ page }) => {
  const calls = await startWithExpiredAccessToken(page, [200]);
  await page.goto('/not-found');

  await page.evaluate(async () => {
    const path = '/src/@api/axiosClient.ts';
    const { axiosClient } = await import(path);
    await Promise.all([1, 2, 3].map(() => axiosClient.get('/favorites/me')));
  });

  expect(calls.refresh).toBe(1);
  expect(calls.favorites).toBe(6);
});

test('a refresh that lost to another tab is tried again', async ({ page }) => {
  const calls = await startWithExpiredAccessToken(page, [409, 200]);

  await page.goto('/favorites');

  await expect(page.getByText('No favourites yet')).toBeVisible();
  expect(calls.refresh).toBe(2);
});

test('an ended session sends the user to the login page', async ({ page }) => {
  await startWithExpiredAccessToken(page, [401]);

  await page.goto('/favorites');

  await expect(page).toHaveURL('/auth');
});

test('a server error during a refresh keeps the user logged in', async ({ page }) => {
  const calls = await startWithExpiredAccessToken(page, [500, 200]);

  await page.goto('/favorites');

  await expect(page.getByText('No favourites yet')).toBeVisible();
  await expect(page).toHaveURL('/favorites');
  expect(calls.refresh).toBe(2);
});

test('a wrong password does not trigger a refresh', async ({ page }) => {
  const calls = await startWithExpiredAccessToken(page, [200]);

  await page.goto('/auth?mode=login');
  await page.getByTestId('login-email').fill('jane@email.com');
  await page.getByTestId('login-password').fill('wrong-password');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('login-error-message')).toHaveText('Email or password is incorrect.');
  expect(calls.refresh).toBe(0);
});
