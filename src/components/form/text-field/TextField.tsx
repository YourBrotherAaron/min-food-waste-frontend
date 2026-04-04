
import './TextField.css'

type FieldProps = {
    state: {
        value: string
        meta: {
            errors: any[]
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
}: {
    field: FieldProps
    type?: string
    placeholder?: string
}) {
    const { errors, isTouched, isBlurred } = field.state.meta;
    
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
            {errors.length > 0 && isTouched && isBlurred && (
                <span className='error-message'>{errors[0]?.message}</span>
            )}
        </div>
    )
}

export default TextField;