import { test, expect, type Page } from '@playwright/test';
import type { IngredientResponse } from '../src/@types/Ingredient';
import type { Units } from '../src/@types/units';
import { formatAmount, formatAmounts, readAmount, toAmount } from '../src/utils/grocery/amounts';
import { buildGroceryList } from '../src/utils/grocery/buildGroceryList';
import { buildShoppingList } from '../src/utils/grocery/buildShoppingList';

// us and metric as "amount unit", such as "0.5 cups"
function ingredient(name: string, us: string, metric: string | null = us): IngredientResponse {
  const [amount, unit = ''] = us.split(/ (.*)/);
  const [metricAmount, metricUnit = ''] = metric?.split(/ (.*)/) ?? [null, null];
  return { id: 1, name, amount, unit, metricAmount, metricUnit };
}

const list = (ingredients: IngredientResponse[], units: Units = 'METRIC') =>
  buildGroceryList([{ ingredients }], units)
    .map(({ name, amounts }) => `${name}: ${formatAmounts(amounts, units)}`);

test.describe('amounts', () => {
  for (const [amount, unit, metric, us] of [
    [226.796, 'g', '227 g', '8 oz'],
    [2.722, 'kgs', '2.72 kg', '6 lb'],
    [0.5, 'cups', '120 ml', '1/2 cup'],
    [1.5, 'T', '1 1/2 tbsp', '1 1/2 tbsp'],
    [0.25, 'tsps', '1/4 tsp', '1/4 tsp'],
    [2.333, 'cups', '560 ml', '2 1/3 cups'],
    [5, 'tsps', '1 2/3 tbsp', '1 2/3 tbsp'],
    [50, 'ml', '50 ml', '3 1/3 tbsp'],
    [7, 'tbsp', '105 ml', '7 tbsp'],
    [1500, 'ml', '1.5 l', '6 1/4 cups'],
    [2, 'cloves', '2 cloves', '2 cloves'],
    [1, 'leaves', '1 leaf', '1 leaf'],
    [2, 'large', '2 large', '2 large'],
    [3, '', '3', '3'],
  ] as const) {
    test(`${amount} ${unit}`, () => {
      expect(formatAmount(toAmount(amount, unit), 'METRIC')).toBe(metric);
      expect(formatAmount(toAmount(amount, unit), 'US')).toBe(us);
    });
  }

  test('metric amounts are used when they are known', () => {
    const ricotta = ingredient('ricotta', '1.0 cup', '248.0 g');
    expect(formatAmount(readAmount(ricotta, 'METRIC')!, 'METRIC')).toBe('248 g');
    expect(formatAmount(readAmount(ricotta, 'US')!, 'US')).toBe('1 cup');

    const old = ingredient('beef', '1 lb', null);
    expect(formatAmount(readAmount(old, 'METRIC')!, 'METRIC')).toBe('454 g');
    expect(readAmount(ingredient('salt', ' '), 'METRIC')).toBeNull();
  });
});

test.describe('grocery list', () => {
  test('one product with different names becomes one line', () => {
    expect(list([
      ingredient('onion', '1.0'), ingredient('onions', '2.0'), ingredient('sized onion', '1.0'),
      ingredient('egg', '2.0'), ingredient('hardboiled eggs', '4.0'),
      ingredient('big tomatoes', '3.0'), ingredient('vine tomato', '1.0'),
      ingredient('chillies', '2.0'), ingredient('chilies', '1.0'),
      ingredient('cilantro leaves', '1 handful'), ingredient('coriander to garnish', '1 handful'),
      ingredient('potatoes - remove skin', '2.0'), ingredient('potato', '1.0'),
      ingredient('capsicum', '1.0'), ingredient('peppers', '2.0'),
    ])).toEqual([
      'onions: 4', 'eggs: 6', 'tomatoes: 4', 'chili peppers: 3', 'fresh coriander (cilantro): 2 handfuls',
      'potatoes: 3', 'bell pepper: 3',
    ]);
  });

  test('different products stay apart', () => {
    const names = ['tomatoes', 'cherry tomatoes', 'garlic', 'garlic powder', 'pepper', 'bell pepper',
      'ground beef', 'beef', 'egg', 'egg yolk', 'coriander', 'ground coriander', 'lime', 'lime leaves', 'butter',
      'smooth peanut butter'];
    expect(list(names.map((name) => ingredient(name, '1.0')))).toHaveLength(names.length);
  });

  test('salt & pepper are two products', () => {
    expect(list([
      ingredient('salt & pepper', '4.0 servings'), ingredient('salt', '1.0 tsp'), ingredient('ground pepper', '0.5 tsp'),
      ingredient('salt and freshly ground black pepper', '1.0 pinch'), ingredient('salt );', '1.0 tsp'),
    ])).toEqual(['salt: 2 tsp', 'pepper: 1/2 tsp']);
  });

  test('nothing disappears when the units differ', () => {
    const flour = [ingredient('flour', '7.0 oz', '200.0 g'), ingredient('flour', '1.0 Tbsps')];
    expect(list(flour)).toEqual(['flour: 200 g + 1 tbsp']);
    expect(list(flour, 'US')).toEqual(['flour: 7 oz + 1 tbsp']);
    expect(list([ingredient('beef', '1.0 lb', '453.592 g'), ingredient('beef', '4.0 oz', '113.398 g')], 'US'))
      .toEqual(['beef: 1.25 lb']);
    expect(list([ingredient('milk', '1.0 Tbsp'), ingredient('milk', '1.0 cup', '244.0 ml')])).toEqual(['milk: 259 ml']);
    expect(list([ingredient('garlic cloves', '2.0'), ingredient('garlic', '1.0 clove'), ingredient('garlic', '1.0 Tbsp')]))
      .toEqual(['garlic: 3 cloves + 1 tbsp']);
  });
});

const shop = (ingredients: IngredientResponse[], units: Units = 'METRIC') => {
  const { shopping, atHome } = buildShoppingList([{ ingredients }], units);
  return {
    shopping: shopping.map(({ name, amount, exact }) => `${name}: ${amount}${exact ? ` (${exact})` : ''}`),
    atHome: atHome.map(({ name }) => name),
  };
};

test.describe('what to buy', () => {
  test('things sold per piece are counted in pieces, after adding everything up', () => {
    const ingredients = [
      ingredient('tomatoes', '3.0 oz', '85.0 g'),
      ingredient('onion', '0.5'), ingredient('onions', '0.5 cups', '80.0 g'), ingredient('onion', '2.0 tbsp'),
      ingredient('garlic cloves', '4.0'), ingredient('garlic', '1.0 tbsp'), ingredient('garlic', '2.0'),
      ingredient('lemon', '3.0'),
      ingredient('carrots', '250.0 g'), ingredient('carrots', '2.0 slices'), ingredient('carrots', '1.0 handful'),
      ingredient('lime', '1.0 halves'), ingredient('juice of lime', '1.0'),
    ];
    expect(shop(ingredients).shopping).toEqual([
      'tomatoes: 1 (85 g)', 'onions: 2 (1/2 + 80 g + 2 tbsp)', 'garlic: 1 bulb (4 cloves + 1 tbsp + 2)', 'lemon: 3',
      'carrots: 4 + 1 handful (250 g + 2 slices + 1 handful)',
      'lime: 2 (1 half + 1)',
    ]);
    expect(shop(ingredients, 'US').shopping.slice(0, 2))
      .toEqual(['tomatoes: 1 (3 oz)', 'onions: 2 (1/2 + 0.63 cup)']);
  });

  test('weights and volumes are rounded up', () => {
    const ingredients = [
      ingredient('mushrooms', '8.0 oz', '226.796 g'), ingredient('beef', '6.0 lb', '2.722 kgs'),
      ingredient('gruyere cheese', '2.3 oz', '66.0 g'), ingredient('fish', '1.984 lb', '900.0 g'),
      ingredient('yeast', '0.25 oz', '7.0 g'), ingredient('heavy cream', '0.5 cups', '119.0 ml'),
      ingredient('red wine', '2.0 Tbsps'), ingredient('basil', '0.5 bunch'),
      ingredient('romaine lettuce', '2.0 heads'),
    ];
    expect(shop(ingredients).shopping).toEqual([
      'mushrooms: 250 g (227 g)', 'beef: 2.8 kg (2.72 kg)', 'gruyere cheese: 75 g (66 g)', 'fish: 900 g',
      'yeast: 7 g', 'heavy cream: 125 ml (119 ml)', 'red wine: 2 tbsp', 'basil: 1 bunch (1/2 bunch)',
      'romaine lettuce: 2',
    ]);
    expect(shop(ingredients, 'US').shopping.slice(0, 4)).toEqual([
      'mushrooms: 8 oz', 'beef: 6 lb', 'gruyere cheese: 3 oz (2.3 oz)', 'fish: 2 lb (1.98 lb)',
    ]);
  });

  test('basics are apart, unless a recipe needs a lot of them', () => {
    expect(shop([
      ingredient('salt & pepper', '4.0 servings'), ingredient('castor sugar', '2.0 tbsp'),
      ingredient('olive oil', '1.0 cup', '216.0 ml'), ingredient('water', '1.0 cup', '237.0 ml'),
      ingredient('cumin', '1.0 tsp'), ingredient('glaze', '5.0 servings'),
    ])).toEqual({ shopping: ['olive oil: 225 ml (216 ml)', 'glaze: '], atHome: ['salt', 'pepper', 'sugar', 'cumin'] });
  });
});

const mealPlan = {
  id: 7, name: 'My week', lastOpened: '2026-01-01T00:00:00', createdAt: '2026-01-01T00:00:00',
  meals: [
    {
      id: 1, externalId: 1, title: 'Beef Wellington', readyInMinutes: 45, servings: 2, instructions: [],
      ingredients: [ingredient('beef', '6.0 lb', '2.722 kgs'), ingredient('onion', '1.0')],
    },
    {
      id: 2, externalId: 2, title: 'Pie', readyInMinutes: 30, servings: 2, instructions: [],
      ingredients: [
        ingredient('ricotta cheese', '1.0 cup', '248.0 g'), ingredient('onions', '2.0'), ingredient('salt', '1.0 tsp'),
      ],
    },
  ],
};

async function open(page: Page, path: string, saveStatus = 200) {
  const saved: unknown[] = [];
  const user = { id: 1, name: 'Jane', email: 'jane@email.com' };

  await page.addInitScript((user) => {
    if (!localStorage.getItem('auth-storage')) {
      localStorage.setItem('auth-storage', JSON.stringify({ state: { user }, version: 0 }));
    }
  }, user);
  await page.route('**/api/users/me/taste', (route) => route.fulfill({
    json: { cuisines: [], diet: null, intolerances: [], dislikedIngredients: [] },
  }));
  await page.route('**/api/users/me/units', async (route) => {
    const request = route.request().postDataJSON();
    saved.push(request);
    await route.fulfill({ status: saveStatus, json: { ...user, ...request } });
  });
  await page.route(/\/api\/meal-?plans?\b/i, (route) => route.fulfill({ json: mealPlan }));
  await page.goto(path);
  return saved;
}

const rows = (page: Page) => page.locator('.dropdown-list__row');

test('amounts are metric until the user chooses US units', async ({ page }) => {
  const saved = await open(page, '/grocery-overview?id=7');
  await expect(rows(page)).toHaveText(['beef2.8 kg (2.72 kg)', 'onions3', 'ricotta cheese250 g (248 g)', 'salt']);

  await expect(page.locator('.dropdown-list').filter({ hasText: 'Probably at home' }).locator(rows(page))).toHaveText(['salt']);

  await page.goto('/settings');
  await expect(page.getByRole('radio', { name: 'Metric' })).toBeChecked();
  await page.getByRole('radio', { name: 'US' }).check();
  await expect(page.getByText('Saved!')).toBeVisible();
  expect(saved).toEqual([{ units: 'US' }]);

  await page.goto('/grocery-overview?id=7');
  await expect(rows(page)).toHaveText(['beef6 lb', 'onions3', 'ricotta cheese1 cup', 'salt']);
  await page.goto('/meal-plan?id=7');
  await expect(page.locator('.meal-ingredients li').filter({ hasText: 'beef' })).toHaveText('beef6 lb');
});

test('the old units stay selected when saving fails', async ({ page }) => {
  await open(page, '/settings', 500);
  await page.getByRole('radio', { name: 'US' }).click();
  await expect(page.getByRole('alert')).toContainText('try again');
  await expect(page.getByRole('radio', { name: 'Metric' })).toBeChecked();
});

test('the grocery list downloads as a PDF', async ({ page }) => {
  await open(page, '/grocery-overview?id=7');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download as PDF' }).click();
  expect((await download).suggestedFilename()).toBe('grocery-list.pdf');
});
