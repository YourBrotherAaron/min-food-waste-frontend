import type { DetailedMealResponse } from '../../@types/meals'
import type { Units } from '../../@types/units'
import { formatAmounts, type Amount } from './amounts'
import { buildGroceryList } from './buildGroceryList'

export type ShoppingItem = {
    key: string
    name: string
    // What to buy, rounded up. Empty when no recipe says how much.
    amount: string
    // What the recipes need, when that is less
    exact?: string
}

type Recipes = Pick<DetailedMealResponse, 'ingredients'>[]

// The average weight in grams of things you buy per piece. Anything else is shown by weight.
const PIECES: Record<string, number> = {
    'apple': 180, 'fuji apple': 180, 'granny smith apple': 180, 'avocado': 170, 'banana': 120, 'grapefruit': 300,
    'kiwi': 75, 'lemon': 100, 'lime': 65, 'mango': 300, 'orange': 150, 'peach': 150, 'pear': 170, 'pineapple': 1000,
    'beet': 130, 'bell pepper': 160, 'green bell pepper': 160, 'red bell pepper': 160, 'yellow bell pepper': 160,
    'broccoli': 400, 'butternut squash': 1000, 'cabbage': 1000, 'napa cabbage': 900, 'red cabbage': 1000,
    'carrot': 70, 'cauliflower': 800, 'cucumber': 300, 'eggplant': 300, 'fennel bulb': 250, 'jalapeno pepper': 15,
    'leek': 200, 'onion': 150, 'red onion': 150, 'white onion': 150, 'yellow onion': 150, 'parsnip': 120,
    'potato': 170, 'romaine lettuce': 300, 'shallot': 30, 'spring onion': 15, 'sweet potato': 200, 'tomato': 120,
    'turnip': 150, 'zucchini': 200,
}
// How much of a piece one unit is
const PIECE_UNITS: Record<string, number> = {
    '': 1, large: 1, medium: 1, small: 1, whole: 1, piece: 1, head: 1, bulb: 1,
    half: 0.5, quarter: 0.25, wedge: 0.2, slice: 0.1,
}
// Garlic is sold per bulb, but "2 garlic" in a recipe means 2 cloves
const GARLIC_UNITS: Record<string, number> = {
    '': 0.1, large: 0.1, medium: 0.1, small: 0.1, whole: 0.1, piece: 0.1, clove: 0.1, slice: 0.01, head: 1, bulb: 1,
}
const GRAMS_PER_BULB = 50
// Chopped vegetables don't fill a cup completely
const GRAMS_PER_ML = 0.65

const PANTRY = new Set([
    'salt', 'pepper', 'sugar', 'oil', 'olive oil', 'vegetable oil', 'canola oil', 'sunflower oil', 'cooking oil',
    'allspice', 'ancho chili powder', 'bay leaf', 'cardamom', 'cayenne pepper', 'chili powder', 'cinnamon',
    'clove', 'cumin', 'cumin seed', 'curry powder', 'dried basil', 'dried oregano', 'dried thyme', 'garam masala',
    'garlic powder', 'ground cinnamon', 'ground coriander', 'ground ginger', 'ground nutmeg', 'italian seasoning',
    'nutmeg', 'onion powder', 'oregano', 'paprika', 'pepper flake', 'peppercorn', 'red pepper flake',
    'smoked paprika', 'turmeric',
])
// Someone who needs this much in grams or millilitres probably has to buy it
const MORE_THAN_AT_HOME = 100

const FROM_THE_TAP = /^((boiling|cold|hot|ice|lukewarm|warm) )?water$/
// "5 servings" says nothing about how much to buy
const WITHOUT_AMOUNT = ['serving', 'pinch', 'dash']

const POUND = 453.592
const OUNCE = 28.3495

// A few percent more than a round number is not worth another step
const roundUp = (value: number, step: number) => Math.max(1, Math.ceil(value / step - 0.05)) * step

function weightStep(grams: number, units: Units) {
    if (units === 'US') return grams > POUND * 0.95 ? POUND / 4 : OUNCE
    if (grams < 100) return 25
    return grams < 1000 ? 50 : 100
}

function volumeStep(ml: number) {
    if (ml < 250) return 25
    return ml < 1000 ? 50 : 100
}

/** Rounds up to an amount that is easy to buy. */
function toBuy(amount: Amount, units: Units): Amount {
    const { kind, value } = amount
    if (kind === 'count') return { ...amount, value: Math.ceil(value - 0.05) || 1 }
    // Small amounts, such as 7 g of yeast or 2 spoons, come from a pack anyway
    if (kind === 'mass') return value < 10 ? amount : { ...amount, value: roundUp(value, weightStep(value, units)) }
    return value <= 60.5 || units === 'US' ? amount : { ...amount, value: roundUp(value, volumeStep(value)) }
}

/** How many pieces to buy, with the amounts that can't be counted in pieces, such as a handful. */
function countPieces(amounts: Amount[], gramsPerPiece: number, parts: Record<string, number>, unit = '') {
    let pieces = 0
    const rest: Amount[] = []

    for (const amount of amounts) {
        if (amount.kind === 'mass') pieces += amount.value / gramsPerPiece
        else if (amount.kind === 'volume') pieces += amount.value * GRAMS_PER_ML / gramsPerPiece
        else if (amount.unit in parts) pieces += amount.value * parts[amount.unit]
        else rest.push(amount)
    }

    const total: Amount[] = pieces > 0 ? [{ kind: 'count', value: Math.ceil(pieces - 0.05) || 1, unit }] : []
    return [...total, ...rest]
}

function amountsToBuy(key: string, amounts: Amount[], metricAmounts: Amount[], units: Units) {
    // Pieces are counted with the metric amounts, which have grams where the US ones have cups
    if (key === 'garlic') return countPieces(metricAmounts, GRAMS_PER_BULB, GARLIC_UNITS, 'bulb')
    if (PIECES[key]) return countPieces(metricAmounts, PIECES[key], PIECE_UNITS)
    return amounts.map((amount) => toBuy(amount, units))
}

const isAtHome = (key: string, amounts: Amount[]) =>
    PANTRY.has(key) && !amounts.some(({ kind, value }) => kind !== 'count' && value > MORE_THAN_AT_HOME)

const hasAmount = ({ kind, unit }: Amount) => kind !== 'count' || !WITHOUT_AMOUNT.includes(unit)

const isSameCount = (a: Amount, b: Amount) =>
    a.kind === 'count' && a.unit in PIECE_UNITS && PIECE_UNITS[a.unit] === 1 && b.unit === '' && a.value === b.value

export function buildShoppingList(recipes: Recipes, units: Units) {
    const metric = new Map(buildGroceryList(recipes, 'METRIC').map((item) => [item.key, item.amounts]))
    const shopping: ShoppingItem[] = []
    const atHome: ShoppingItem[] = []

    for (const { key, name, amounts } of buildGroceryList(recipes, units)) {
        if (FROM_THE_TAP.test(key)) continue
        if (isAtHome(key, amounts)) {
            atHome.push({ key, name, amount: '' })
            continue
        }

        const needed = amounts.filter(hasAmount)
        const buy = amountsToBuy(key, needed, (metric.get(key) ?? []).filter(hasAmount), units)
        const amount = formatAmounts(buy, units)
        const exact = formatAmounts(needed, units)
        // "2 (2 heads)" says the same thing twice
        const isSame = exact === amount || (needed.length === 1 && isSameCount(needed[0], buy[0]))
        shopping.push({ key, name, amount, exact: isSame ? undefined : exact })
    }

    return { shopping, atHome }
}
