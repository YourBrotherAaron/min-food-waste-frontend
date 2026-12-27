import type { DetailedMealResponse } from '../../@types/meals'
import type { Units } from '../../@types/units'
import { addAmount, readAmount, type Amount } from './amounts'
import { toProducts } from './ingredientNames'

export type GroceryItem = {
    key: string
    name: string
    // Empty when no recipe says how much. Several when they can't be added up, such as 50 g and 2 tbsp.
    amounts: Amount[]
}

export function buildGroceryList(recipes: Pick<DetailedMealResponse, 'ingredients'>[], units: Units): GroceryItem[] {
    const items = new Map<string, GroceryItem>()

    for (const ingredient of recipes.flatMap((recipe) => recipe.ingredients)) {
        const products = toProducts(ingredient.name)
        // "1 tsp salt and pepper" doesn't say how much of each
        const amount = products.length === 1 ? readAmount(ingredient, units) : null

        for (const { key, name, unit } of products) {
            const item = items.get(key) ?? { key, name, amounts: [] }
            const needed = amount && unit && amount.kind === 'count' ? { ...amount, unit } : amount

            items.set(key, {
                key,
                // The longest is the plural: onions instead of onion
                name: name.length > item.name.length ? name : item.name,
                amounts: needed ? addAmount(item.amounts, needed) : item.amounts,
            })
        }
    }

    return [...items.values()]
}
