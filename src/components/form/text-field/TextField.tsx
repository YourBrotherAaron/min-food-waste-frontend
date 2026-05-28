
import './TextField.css'

type FieldProps = {
    state: {
        value: string
        meta: {
            errors: { message: string }[]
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
}: {
    field: FieldProps
    type?: string
    placeholder?: string
    isSubmitted?: boolean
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
            />
            {shouldShowError && (
                <span className='error-message'>{errors[0]?.message}</span>
            )}
        </div>
    )
}

export default TextField;