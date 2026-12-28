export type Taste = {
    cuisines: string[];
    diet: string | null;
    intolerances: string[];
    dislikedIngredients: string[];
    // Allergies are health data, so we may only store them when the user says so
    allergyConsent: boolean;
}

type Option = { value: string; label: string }

export const CUISINES: Option[] = [
    { value: 'AFRICAN', label: 'African' },
    { value: 'AMERICAN', label: 'American' },
    { value: 'BRITISH', label: 'British' },
    { value: 'CARIBBEAN', label: 'Caribbean' },
    { value: 'CHINESE', label: 'Chinese' },
    { value: 'FRENCH', label: 'French' },
    { value: 'GERMAN', label: 'German' },
    { value: 'GREEK', label: 'Greek' },
    { value: 'INDIAN', label: 'Indian' },
    { value: 'ITALIAN', label: 'Italian' },
    { value: 'JAPANESE', label: 'Japanese' },
    { value: 'KOREAN', label: 'Korean' },
    { value: 'LATIN_AMERICAN', label: 'Latin American' },
    { value: 'MEDITERRANEAN', label: 'Mediterranean' },
    { value: 'MEXICAN', label: 'Mexican' },
    { value: 'MIDDLE_EASTERN', label: 'Middle Eastern' },
    { value: 'SPANISH', label: 'Spanish' },
    { value: 'THAI', label: 'Thai' },
    { value: 'VIETNAMESE', label: 'Vietnamese' },
]

export const DIETS: { value: string | null; label: string }[] = [
    { value: null, label: 'I eat everything' },
    { value: 'VEGETARIAN', label: 'Vegetarian' },
    { value: 'VEGAN', label: 'Vegan' },
    { value: 'PESCETARIAN', label: 'Fish, no meat' },
]

export const INTOLERANCES: Option[] = [
    { value: 'DAIRY', label: 'Dairy' },
    { value: 'EGG', label: 'Egg' },
    { value: 'GLUTEN', label: 'Gluten' },
    { value: 'GRAIN', label: 'Grain' },
    { value: 'PEANUT', label: 'Peanut' },
    { value: 'SEAFOOD', label: 'Seafood' },
    { value: 'SESAME', label: 'Sesame' },
    { value: 'SHELLFISH', label: 'Shellfish' },
    { value: 'SOY', label: 'Soy' },
    { value: 'SULFITE', label: 'Sulfite' },
    { value: 'TREE_NUT', label: 'Tree nuts' },
    { value: 'WHEAT', label: 'Wheat' },
]

export const isTasteEmpty = (taste: Taste) =>
    taste.cuisines.length === 0
    && taste.diet === null
    && taste.intolerances.length === 0
    && taste.dislikedIngredients.length === 0
