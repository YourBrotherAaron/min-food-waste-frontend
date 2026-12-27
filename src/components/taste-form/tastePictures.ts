// Every picture is named after its option: ITALIAN uses cuisines/italian.svg and flags/italian.svg
const pictures = import.meta.glob<string>('../../assets/taste/*/*.svg', {
    eager: true,
    import: 'default',
    query: '?url',
})

const find = (folder: string, value: string): string | undefined =>
    pictures[`../../assets/taste/${folder}/${value.toLowerCase()}.svg`]

export const cuisinePicture = (value: string) => find('cuisines', value)
// Only for cuisines of one country
export const cuisineFlag = (value: string) => find('flags', value)
export const allergyPicture = (value: string) => find('allergies', value)
