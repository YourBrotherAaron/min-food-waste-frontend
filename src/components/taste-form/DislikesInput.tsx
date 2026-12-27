import { useId, useRef } from 'react'
import { MdClose } from 'react-icons/md'

type Props = {
    ingredients: string[]
    // What is typed but not added yet
    draft: string
    error: string | null
    onDraftChange: (draft: string) => void
    onAdd: () => void
    onRemove: (ingredient: string) => void
}

function DislikesInput({ ingredients, draft, error, onDraftChange, onAdd, onRemove }: Props) {
    const id = useId()
    const listRef = useRef<HTMLUListElement>(null)

    function handleRemove(ingredient: string) {
        onRemove(ingredient)
        // The button disappears, so keep the keyboard focus close by
        listRef.current?.focus()
    }

    return (
        <div className='taste-form__group'>
            <label className='taste-form__label' htmlFor={id}>Ingredients you don't like</label>
            <ul ref={listRef} className='taste-tags' tabIndex={-1} aria-label='Added ingredients' aria-live='polite'>
                {ingredients.map((ingredient) => (
                    <li key={ingredient} className='taste-tag'>
                        {ingredient}
                        <button type='button' aria-label={`Remove ${ingredient}`} onClick={() => handleRemove(ingredient)}>
                            <MdClose size={16} aria-hidden />
                        </button>
                    </li>
                ))}
            </ul>
            <div className='taste-form__add'>
                <input
                    id={id}
                    className={`input-field ${error ? 'input-field--error' : ''}`}
                    type='text'
                    placeholder='mushrooms'
                    value={draft}
                    aria-invalid={error !== null}
                    aria-describedby={`${id}-hint`}
                    onChange={(e) => onDraftChange(e.target.value)}
                    onKeyDown={(e) => {
                        // With nothing typed, Enter saves the form
                        if (e.key !== 'Enter' || e.nativeEvent.isComposing || !draft.trim()) return
                        e.preventDefault()
                        onAdd()
                    }}
                />
                <button className='taste-form__add-button' type='button' onClick={onAdd}>Add</button>
            </div>
            {error && <p className='taste-form__message taste-form__message--error' role='alert'>{error}</p>}
            <p id={`${id}-hint`} className='taste-form__hint'>In English. Press Enter to add an ingredient.</p>
        </div>
    )
}

export default DislikesInput
