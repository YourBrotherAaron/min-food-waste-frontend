// Spoonacular's names come from many websites, so one product has many names. These rules bring them together.
// Different products, such as tomatoes and cherry tomatoes, have to stay apart.

type Product = {
    // Two ingredients with the same key are the same product
    key: string
    name: string
    // For names that contain the unit, such as "2 garlic cloves"
    unit?: string
}

// Only at the start of a name. Not "ground" or "minced": ground beef is something else than beef.
const DESCRIPTIONS = new Set([
    'big', 'large', 'medium', 'small', 'sized', 'medium-sized', 'baby/lolo', 'fresh', 'freshly', 'ripe', 'vine',
    'finely', 'roughly', 'coarsely', 'thinly', 'chopped', 'diced', 'sliced', 'peeled', 'grated', 'of',
])

const COOKING_NOTES = / (to|for) (garnish|taste|serve|serving)$/

// The leaves are what you buy. Not for bay, curry and lime leaves: those are products of their own.
const HERB_LEAVES = /^(basil|cilantro|coriander|mint|parsley|spinach|thyme) leaf$/

const SINGULAR_WITH_S = /(ss|us|is|molasses|hummus)$/

const SYNONYMS: Record<string, string[]> = {
    'salt': ['kosher salt', 'sea salt', 'fine sea salt', 'coarse salt', 'table salt'],
    'pepper': ['black pepper', 'ground pepper', 'ground black pepper'],
    'egg': ['hardboiled egg', 'hard-boiled egg', 'hard boiled egg', 'boiled egg'],
    'flour': ['all purpose flour', 'all-purpose flour', 'plain flour', 'wheat flour'],
    'sugar': ['castor sugar', 'caster sugar', 'granulated sugar', 'white sugar'],
    'icing sugar': ['powdered sugar', "confectioners' sugar", 'confectioners sugar'],
    'cornstarch': ['corn starch', 'cornflour'],
    'butter': ['unsalted butter', 'salted butter'],
    'olive oil': ['extra virgin olive oil', 'extra-virgin olive oil'],
    'parmesan cheese': ['parmesan', 'parmigiano reggiano'],
    'yogurt': ['yoghurt', 'plain yogurt'],
    'fresh coriander (cilantro)': ['cilantro', 'coriander'],
    'cumin': ['ground cumin'],
    'turmeric': ['turmeric powder', 'ground turmeric'],
    'chili powder': ['chilli powder'],
    'chili pepper': ['chili', 'chilli', 'chile', 'chilli pepper'],
    'spring onion': ['scallion', 'green onion'],
    'bell pepper': ['capsicum'],
    'eggplant': ['aubergine'],
    'zucchini': ['courgette'],
    'shrimp': ['prawn'],
    'ginger': ['ginger root', 'gingerroot'],
    'lemongrass': ['lemon grass', 'long stalks lemon grass', 'long stalk lemon grass'],
    // "Juice of 1 lemon": you buy the lemon
    'lemon': ['juice of lemon'],
    'lime': ['juice of lime'],
    'parsley': ['flat leaf parsley', 'flat-leaf parsley'],
    'rice vinegar': ['rice wine vinegar'],
}

const PREFERRED = new Map(Object.entries(SYNONYMS)
    .flatMap(([name, others]) => [name, ...others].map((other) => [other, name] as const)))

function singular(name: string) {
    if (SINGULAR_WITH_S.test(name)) return name
    if (/leaves$/.test(name)) return name.replace(/leaves$/, 'leaf')
    if (/(tomato|potato|mango|chilli|chili|radish|peach|squash|sandwich)es$/.test(name)) return name.slice(0, -2)
    if (/(chil|chill|cook|brown|smooth)ies$/.test(name)) return name.replace(/(chill?)ies$/, '$1i').replace(/s$/, '')
    if (/[^aeiou]ies$/.test(name)) return `${name.slice(0, -3)}y`
    return name.replace(/s$/, '')
}

function clean(name: string) {
    const words = name.toLowerCase()
        // "potatoes - remove skin", "salt );"
        .split(/ - |,|\(|\)|;/)[0]
        .replace(COOKING_NOTES, '')
        .trim()
        .split(/\s+/)

    const isDescription = (word: string) =>
        DESCRIPTIONS.has(word) || /^(finely|roughly|coarsely|thinly|freshly)-/.test(word)
    while (words.length > 1 && isDescription(words[0])) words.shift()
    return words.join(' ')
}

function toProduct(name: string): Product {
    const cleaned = clean(name)
    // One pepper is the spice, peppers are vegetables
    const key = cleaned === 'peppers' ? 'bell pepper' : singular(cleaned).replace(HERB_LEAVES, '$1')

    if (key === 'garlic clove') return { key: 'garlic', name: 'garlic', unit: 'clove' }
    const preferred = PREFERRED.get(key)
    // The recipe's own name already has the right plural, such as eggs
    if (!preferred || preferred === key) return { key, name: cleaned }
    const isPlural = cleaned !== key && singular(cleaned) === key
    return { key: preferred, name: isPlural && !preferred.endsWith(')') ? `${preferred}s` : preferred }
}

/** Usually one product, but "salt & pepper" is two. */
export function toProducts(name: string): Product[] {
    const combined = /^(.*\bsalt) *(?:&|and|\+) *(.*\bpepper)$/i.exec(clean(name))
    return combined ? [toProduct(combined[1]), toProduct(combined[2])] : [toProduct(name)]
}
