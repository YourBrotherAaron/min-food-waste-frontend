import { useId, useState, type ReactNode } from 'react'

import { useSaveTaste } from '../../@hooks/useTaste'
import { CUISINES, DIETS, INTOLERANCES, type Taste } from '../../@types/taste'

import './TasteForm.scss'

type Props = {
    initialTaste: Taste
    onSaved?: () => void
    // Next to the save button, such as a link to skip this
    secondaryAction?: ReactNode
}

const MAX_DISLIKES = 20
// The same rule as the backend
const INGREDIENT = /^\p{L}[\p{L} '-]{0,39}$/u

const toIngredients = (text: string) =>
    [...new Set(text.split(',').map((name) => name.trim()).filter(Boolean))]

function dislikesError(ingredients: string[]) {
    if (ingredients.length > MAX_DISLIKES) return `Choose at most ${MAX_DISLIKES} ingredients.`
    const invalid = ingredients.find((name) => !INGREDIENT.test(name))
    return invalid ? `"${invalid}" doesn't look like an ingredient. Use only letters, with commas in between.` : null
}

const toggle = (values: string[], value: string) =>
    values.includes(value) ? values.filter((v) => v !== value) : [...values, value]

function TasteForm({ initialTaste, onSaved, secondaryAction }: Props) {
    const id = useId()
    const [taste, setTaste] = useState(initialTaste)
    const [dislikes, setDislikes] = useState(initialTaste.dislikedIngredients.join(', '))
    const [error, setError] = useState<string | null>(null)
    const { mutate: saveTaste, isPending, isSuccess, reset } = useSaveTaste()

    function change(changes: Partial<Taste>) {
        setTaste((current) => ({ ...current, ...changes }))
        // "Saved!" is no longer true
        reset()
    }

    function handleSave() {
        const dislikedIngredients = toIngredients(dislikes)
        const problem = dislikesError(dislikedIngredients)
        setError(problem)
        if (problem) return

        saveTaste({ ...taste, dislikedIngredients }, {
            onSuccess: onSaved,
            onError: () => setError('Something went wrong. Please try again.'),
        })
    }

    return (
        <form
            className='taste-form'
            noValidate
            onSubmit={(e) => {
                e.preventDefault()
                handleSave()
            }}
        >
            <fieldset className='taste-form__group'>
                <legend>Favourite cuisines</legend>
                <div className='taste-form__options'>
                    {CUISINES.map(({ value, label }) => (
                        <label key={value} className='taste-chip'>
                            <input
                                type='checkbox'
                                checked={taste.cuisines.includes(value)}
                                onChange={() => change({ cuisines: toggle(taste.cuisines, value) })}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <fieldset className='taste-form__group'>
                <legend>Diet</legend>
                <div className='taste-form__options'>
                    {DIETS.map(({ value, label }) => (
                        <label key={label} className='taste-chip'>
                            <input
                                type='radio'
                                name={`${id}-diet`}
                                checked={taste.diet === value}
                                onChange={() => change({ diet: value })}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <fieldset className='taste-form__group' aria-describedby={`${id}-allergies`}>
                <legend>Allergies</legend>
                <div className='taste-form__options'>
                    {INTOLERANCES.map(({ value, label }) => (
                        <label key={value} className='taste-chip'>
                            <input
                                type='checkbox'
                                checked={taste.intolerances.includes(value)}
                                onChange={() => change({ intolerances: toggle(taste.intolerances, value) })}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </div>
                <p id={`${id}-allergies`} className='taste-form__hint'>
                    We leave these out as well as we can, but recipes can have mistakes. Always check the ingredients.
                </p>
            </fieldset>

            <div className='taste-form__group'>
                <label className='taste-form__label' htmlFor={`${id}-dislikes`}>Ingredients you don't like</label>
                <input
                    id={`${id}-dislikes`}
                    className={`input-field ${error ? 'input-field--error' : ''}`}
                    type='text'
                    placeholder='mushrooms, olives'
                    value={dislikes}
                    aria-describedby={`${id}-dislikes-hint`}
                    onChange={(e) => {
                        setDislikes(e.target.value)
                        setError(null)
                        reset()
                    }}
                />
                <p id={`${id}-dislikes-hint`} className='taste-form__hint'>In English, with commas in between.</p>
            </div>

            <div className='taste-form__footer'>
                {error && <p className='taste-form__message taste-form__message--error' role='alert'>{error}</p>}
                {isSuccess && <p className='taste-form__message' role='status'>Saved!</p>}
                {secondaryAction}
                <button className='button' type='submit' disabled={isPending}>
                    {isPending ? 'Saving…' : 'Save'}
                </button>
            </div>
        </form>
    )
}

export default TasteForm
