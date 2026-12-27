import type { IngredientResponse } from '../../@types/Ingredient'
import type { Units } from '../../@types/units'

// Everything is counted in grams, millilitres or a number of something, such as 2 cloves
type Kind = 'mass' | 'volume' | 'count'
export type Amount = { kind: Kind; value: number; unit: string }

const POUND = 453.592
const OUNCE = 28.3495
const CUP = 240
const TABLESPOON = 15
const TEASPOON = 5

const MASS: Record<string, number> = {
    g: 1, gram: 1, kg: 1000, kilogram: 1000, oz: OUNCE, ounce: OUNCE, lb: POUND, pound: POUND,
}
const VOLUME: Record<string, number> = {
    ml: 1, milliliter: 1, millilitre: 1, cl: 10, dl: 100, l: 1000, liter: 1000, litre: 1000,
    t: TEASPOON, tsp: TEASPOON, teaspoon: TEASPOON,
    tb: TABLESPOON, tbs: TABLESPOON, tbsp: TABLESPOON, tablespoon: TABLESPOON,
    c: CUP, cup: CUP, 'fl oz': 29.5735, 'fluid ounce': 29.5735, pint: 2 * CUP, quart: 4 * CUP,
}
const IRREGULAR: Record<string, string> = { leaves: 'leaf', halves: 'half', loaves: 'loaf' }
// "2 large", not "2 larges"
const WITHOUT_PLURAL = ['large', 'medium', 'small']

function singularUnit(unit: string) {
    if (IRREGULAR[unit]) return IRREGULAR[unit]
    if (/(ch|sh|x|ss)es$/.test(unit)) return unit.slice(0, -2)
    return /[^s]s$/.test(unit) ? unit.slice(0, -1) : unit
}

function pluralUnit(unit: string) {
    if (WITHOUT_PLURAL.includes(unit)) return unit
    const irregular = Object.keys(IRREGULAR).find((plural) => IRREGULAR[plural] === unit)
    return irregular ?? (/(ch|sh|x|ss)$/.test(unit) ? `${unit}es` : `${unit}s`)
}

export function toAmount(value: number, unit: string | null): Amount {
    const text = (unit ?? '').trim().replace(/\.$/, '')
    // In recipes a capital T is a tablespoon and a small t a teaspoon
    const name = text === 'T' ? 'tbsp' : singularUnit(text.toLowerCase())

    if (name in MASS) return { kind: 'mass', value: value * MASS[name], unit: '' }
    if (name in VOLUME) return { kind: 'volume', value: value * VOLUME[name], unit: '' }
    return { kind: 'count', value, unit: name }
}

/** Null when the recipe has no amount. */
export function readAmount(ingredient: IngredientResponse, units: Units): Amount | null {
    const useMetric = units === 'METRIC' && ingredient.metricAmount != null
    const value = parseFloat((useMetric ? ingredient.metricAmount : ingredient.amount) ?? '')
    if (!Number.isFinite(value) || value <= 0) return null
    return toAmount(value, (useMetric ? ingredient.metricUnit : ingredient.unit) ?? null)
}

/** Adds up what can be added up: grams and cloves stay apart. */
export function addAmount(amounts: Amount[], extra: Amount): Amount[] {
    const index = amounts.findIndex(({ kind, unit }) => kind === extra.kind && unit === extra.unit)
    if (index === -1) return [...amounts, extra]
    return amounts.map((amount, i) => i === index ? { ...amount, value: amount.value + extra.value } : amount)
}

const FRACTIONS: [number, string][] = [
    [0, ''], [1 / 8, '1/8'], [1 / 4, '1/4'], [1 / 3, '1/3'], [1 / 2, '1/2'], [2 / 3, '2/3'], [3 / 4, '3/4'], [1, ''],
]

const decimals = (value: number, digits: number) => String(Number(value.toFixed(digits)))

/** 1.5 becomes "1 1/2". Numbers that are not close to a normal fraction stay decimal. */
function withFraction(value: number) {
    const whole = Math.floor(value)
    const match = FRACTIONS.find(([size]) => Math.abs(value - whole - size) < 0.03)
    const rounded = match?.[0] === 1 ? whole + 1 : whole
    if (!match || (rounded === 0 && !match[1])) return decimals(value, 2)
    return [rounded || '', match[1]].filter(Boolean).join(' ')
}

const counted = (value: number, unit: string) =>
    `${withFraction(value)} ${value > 1.03 ? pluralUnit(unit) : unit}`

function formatMass(grams: number, units: Units) {
    if (units === 'US') {
        return grams >= POUND * 0.99 ? `${decimals(grams / POUND, 2)} lb` : `${decimals(grams / OUNCE, 1)} oz`
    }
    if (grams >= 999.5) return `${decimals(grams / 1000, 2)} kg`
    return `${decimals(grams, grams < 10 ? 1 : 0)} g`
}

function formatVolume(ml: number, units: Units) {
    const isRound = (text: string) => !text.includes('.')
    const spoons = withFraction(ml / TABLESPOON)

    if (units === 'US' && ml >= CUP / 4 - 0.5) {
        // 7 tablespoons instead of 0.44 cup
        return !isRound(withFraction(ml / CUP)) && isRound(spoons) && ml < CUP / 2
            ? `${spoons} tbsp`
            : counted(ml / CUP, 'cup')
    }
    if (ml < TABLESPOON * 0.97) return `${withFraction(ml / TEASPOON)} tsp`
    // Spoons are normal in metric recipes too, but nobody there measures 3 1/3 of them
    const isUsual = units === 'US' || ml < 30 || !spoons.includes('/3')
    if (ml < TABLESPOON * 4.03 && isRound(spoons) && isUsual) return `${spoons} tbsp`
    if (units === 'US') return `${decimals(ml / TABLESPOON, 1)} tbsp`
    if (ml >= 999.5) return `${decimals(ml / 1000, 2)} l`
    return `${decimals(ml, 0)} ml`
}

export function formatAmount({ kind, value, unit }: Amount, units: Units): string {
    if (kind === 'mass') return formatMass(value, units)
    if (kind === 'volume') return formatVolume(value, units)
    return unit ? counted(value, unit) : withFraction(value)
}

export const formatAmounts = (amounts: Amount[], units: Units) =>
    amounts.map((amount) => formatAmount(amount, units)).join(' + ')
