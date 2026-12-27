export type IngredientResponse = {
    id: number;
    name: string;
    amount: string
    unit: string;
    // The same amount in grams or millilitres, if that is known
    metricAmount?: string | null;
    metricUnit?: string | null;
}