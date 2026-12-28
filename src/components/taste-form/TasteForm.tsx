import { useId, useRef, useState, type ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { Link } from 'react-router-dom'
import { LuFish, LuLeaf, LuSprout, LuUtensils } from 'react-icons/lu'

import { useSaveTaste } from '../../@hooks/useTaste'
import { CUISINES, DIETS, INTOLERANCES, type Taste } from '../../@types/taste'

import DislikesInput from './DislikesInput'
import TasteCard from './TasteCard'
import { allergyPicture, cuisineFlag, cuisinePicture } from './tastePictures'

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

const DIET_ICONS: Record<string, IconType> = {
    VEGETARIAN: LuLeaf,
    VEGAN: LuSprout,
    PESCETARIAN: LuFish,
}

// Adds what was typed, which can be several ingredients with commas in between
function withTyped(ingredients: string[], text: string) {
    const result = [...ingredients]
    for (const name of text.split(',').map((part) => part.trim()).filter(Boolean)) {
        if (!result.some((other) => other.toLowerCase() === name.toLowerCase())) result.push(name)
    }
    return result
}

function dislikesError(ingredients: string[]) {
    if (ingredients.length > MAX_DISLIKES) return `Choose at most ${MAX_DISLIKES} ingredients.`
    const invalid = ingredients.find((name) => !INGREDIENT.test(name))
    return invalid ? `"${invalid}" doesn't look like an ingredient. Use only letters.` : null
}

const toggle = (values: string[], value: string) =>
    values.includes(value) ? values.filter((v) => v !== value) : [...values, value]

function TasteForm({ initialTaste, onSaved, secondaryAction }: Props) {
    const id = useId()
    const [taste, setTaste] = useState(initialTaste)
    const [typed, setTyped] = useState('')
    const [ingredientError, setIngredientError] = useState<string | null>(null)
    const [saveError, setSaveError] = useState<string | null>(null)
    const [consentMissing, setConsentMissing] = useState(false)
    const consentBox = useRef<HTMLInputElement>(null)
    const { mutate: saveTaste, isPending, isSuccess, reset } = useSaveTaste()

    function change(changes: Partial<Taste>) {
        setTaste((current) => {
            const next = { ...current, ...changes }
            // Without allergies there is nothing to allow, so choosing one later asks again
            return next.intolerances.length > 0 ? next : { ...next, allergyConsent: false }
        })
        // "Saved!" is no longer true
        reset()
        setSaveError(null)
        setConsentMissing(false)
    }

    // Returns the ingredients with what was typed, or null when that is not possible
    function addTyped() {
        const dislikedIngredients = withTyped(taste.dislikedIngredients, typed)
        const problem = dislikesError(dislikedIngredients)
        setIngredientError(problem)
        if (problem) return null

        change({ dislikedIngredients })
        setTyped('')
        return dislikedIngredients
    }

    function handleSave() {
        // Someone can forget to press Enter after the last ingredient
        const dislikedIngredients = addTyped()
        if (!dislikedIngredients) return

        if (taste.intolerances.length > 0 && !taste.allergyConsent) {
            setConsentMissing(true)
            consentBox.current?.focus()
            return
        }

        saveTaste({ ...taste, dislikedIngredients }, {
            onSuccess: onSaved,
            onError: () => setSaveError('Something went wrong. Please try again.'),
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
                <legend>
                    Favourite cuisines
                    <span className='taste-form__count'>
                        {taste.cuisines.length > 0 ? `${taste.cuisines.length} chosen` : 'choose as many as you like'}
                    </span>
                </legend>
                <div className='taste-form__options taste-form__options--cuisines'>
                    {CUISINES.map(({ value, label }) => (
                        <TasteCard
                            key={value}
                            type='checkbox'
                            label={label}
                            picture={<img src={cuisinePicture(value)} alt='' width={44} height={44} />}
                            flag={cuisineFlag(value)}
                            checked={taste.cuisines.includes(value)}
                            onChange={() => change({ cuisines: toggle(taste.cuisines, value) })}
                        />
                    ))}
                </div>
            </fieldset>

            <fieldset className='taste-form__group'>
                <legend>Diet</legend>
                <div className='taste-form__options taste-form__options--diets'>
                    {DIETS.map(({ value, label }) => {
                        const Icon = value ? DIET_ICONS[value] : LuUtensils
                        return (
                            <TasteCard
                                key={label}
                                type='radio'
                                name={`${id}-diet`}
                                label={label}
                                picture={<Icon className='taste-card__icon' size={28} aria-hidden />}
                                checked={taste.diet === value}
                                onChange={() => change({ diet: value })}
                            />
                        )
                    })}
                </div>
            </fieldset>

            <fieldset className='taste-form__group' aria-describedby={`${id}-allergies`}>
                <legend>Allergies</legend>
                <div className='taste-form__options taste-form__options--allergies'>
                    {INTOLERANCES.map(({ value, label }) => (
                        <TasteCard
                            key={value}
                            type='checkbox'
                            label={label}
                            picture={<img src={allergyPicture(value)} alt='' width={30} height={30} />}
                            checked={taste.intolerances.includes(value)}
                            onChange={() => change({ intolerances: toggle(taste.intolerances, value) })}
                        />
                    ))}
                </div>
                <p id={`${id}-allergies`} className='taste-form__hint'>
                    We leave these out as well as we can, but recipes can have mistakes. Always check the ingredients.
                </p>
                {taste.intolerances.length > 0 && (
                    <div className='taste-form__consent'>
                        <label>
                            <input
                                ref={consentBox}
                                type='checkbox'
                                checked={taste.allergyConsent}
                                aria-invalid={consentMissing || undefined}
                                aria-describedby={consentMissing ? `${id}-consent` : undefined}
                                onChange={(e) => change({ allergyConsent: e.target.checked })}
                            />
                            <span>
                                Foodie Planner may save my allergies and send them to Spoonacular, without my name, to find
                                recipes for me. <Link to='/privacy' target='_blank'>Read more</Link>
                            </span>
                        </label>
                        {consentMissing && (
                            <p id={`${id}-consent`} className='taste-form__message taste-form__message--error' role='alert'>
                                We need your permission to save allergies. Tick the box, or{' '}
                                <button type='button' onClick={() => change({ intolerances: [] })}>remove your allergies</button>.
                            </p>
                        )}
                    </div>
                )}
            </fieldset>

            <DislikesInput
                ingredients={taste.dislikedIngredients}
                draft={typed}
                error={ingredientError}
                onDraftChange={(text) => {
                    setTyped(text)
                    setIngredientError(null)
                    reset()
                }}
                onAdd={addTyped}
                onRemove={(ingredient) => {
                    change({ dislikedIngredients: taste.dislikedIngredients.filter((name) => name !== ingredient) })
                    setIngredientError(null)
                }}
            />

            <div className='taste-form__footer'>
                {saveError && <p className='taste-form__message taste-form__message--error' role='alert'>{saveError}</p>}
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
