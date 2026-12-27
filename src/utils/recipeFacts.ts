import type { RecipeBase } from '../@types/recipe'

// Spoonacular's names that say something useful, with the label we show
const DIET_LABELS: Record<string, string> = {
    'vegan': 'Vegan',
    'lacto ovo vegetarian': 'Vegetarian',
    'pescatarian': 'Pescatarian',
    'gluten free': 'Gluten free',
    'dairy free': 'Dairy free',
    'ketogenic': 'Keto',
}

export function dietLabels(diets: string[] = []) {
    return Object.keys(DIET_LABELS)
        .filter((diet) => diets.includes(diet))
        // Everything vegan is also vegetarian and dairy free
        .filter((diet) => !diets.includes('vegan') || !['lacto ovo vegetarian', 'pescatarian', 'dairy free'].includes(diet))
        .map((diet) => DIET_LABELS[diet])
}

// The nutrition is only in Spoonacular's text, such as "contains <b>394 calories</b>, <b>23g of protein</b>"
export function recipeFacts({ summary, healthScore }: Pick<RecipeBase, 'summary' | 'healthScore'>) {
    const text = (summary ?? '').replace(/<[^<>]*>/g, '')
    const find = (pattern: RegExp) => pattern.exec(text)?.[1]

    const calories = find(/(\d{1,5}) calories/i)
    const protein = find(/(\d{1,5}) ?g of protein/i)
    const fat = find(/(\d{1,5}) ?g of fat/i)

    return [
        { label: 'calories', value: calories },
        { label: 'protein', value: protein && `${protein} g` },
        { label: 'fat', value: fat && `${fat} g` },
        { label: 'health score', value: healthScore == null ? undefined : String(Math.round(healthScore)) },
    ].filter((fact) => fact.value)
}
