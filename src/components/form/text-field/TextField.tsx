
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
    type,
    placeholder,
    isSubmitted,
    testId
}: {
    field: FieldProps
    type?: string
    placeholder?: string
    isSubmitted?: boolean
    testId?: string
}) {
    const { errors, isTouched, isBlurred } = field.state.meta;

    const shouldShowError = errors.length > 0 && ((isTouched && isBlurred) || isSubmitted)
    
    return(
        <div className='text-field'>
            <input
                type={type ?? "text"}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                placeholder={placeholder}
                className="input-field"
                data-testid={testId}
            />
            {shouldShowError && (
                <span 
                    className='error-message'
                    data-testid={`${testId}-error`}
                >{(errors[0] as { message?: string } | undefined)?.message}</span>
            )}
        </div>
    )
}

export default TextField;