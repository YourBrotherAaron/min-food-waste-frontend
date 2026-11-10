import { useId, useState } from 'react'

import './TextField.css'

type FieldProps = {
    state: {
        value: string
        meta: {
            errors: unknown[]
            isTouched: boolean
            isBlurred: boolean
        }
    }
    handleChange: (value: string) => void
    handleBlur: () => void
}

function TextField({
    field,
    label,
    type,
    placeholder,
    autoComplete,
    hint,
    isSubmitted,
    testId
}: {
    field: FieldProps
    label?: string
    type?: string
    placeholder?: string
    autoComplete?: string
    hint?: string
    isSubmitted?: boolean
    testId?: string
}) {
    const id = useId();
    const [revealed, setRevealed] = useState(false);

    const { errors, isTouched, isBlurred } = field.state.meta;

    const shouldShowError = errors.length > 0 && ((isTouched && isBlurred) || isSubmitted)
    const inputType = type ?? "text"
    const isPassword = inputType === "password"

    const errorId = `${id}-error`
    const hintId = `${id}-hint`

    const inputClassName = [
        "input-field",
        isPassword ? "input-field--with-toggle" : "",
        shouldShowError ? "input-field--error" : "",
    ].filter(Boolean).join(" ")

    return(
        <div className='text-field'>
            {label && (
                <label htmlFor={id} className='text-field__label'>{label}</label>
            )}

            <div className='text-field__control'>
                <input
                    id={id}
                    type={isPassword && revealed ? "text" : inputType}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    aria-invalid={shouldShowError || undefined}
                    aria-describedby={shouldShowError ? errorId : hint ? hintId : undefined}
                    className={inputClassName}
                    data-testid={testId}
                />
                {isPassword && (
                    <button
                        type='button'
                        className='text-field__reveal'
                        onClick={() => setRevealed((prev) => !prev)}
                        aria-pressed={revealed}
                        aria-label={revealed ? 'Hide password' : 'Show password'}
                    >
                        {revealed ? 'Hide' : 'Show'}
                    </button>
                )}
            </div>

            {hint && !shouldShowError && (
                <span id={hintId} className='text-field__hint'>{hint}</span>
            )}
            {shouldShowError && (
                <span
                    id={errorId}
                    className='error-message'
                    data-testid={`${testId}-error`}
                >{(errors[0] as { message?: string } | undefined)?.message}</span>
            )}
        </div>
    )
}

export default TextField;
