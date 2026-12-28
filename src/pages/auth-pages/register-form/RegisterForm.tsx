import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { Link } from 'react-router-dom'

import { useAuth } from '../../../@hooks/useAuth'
import { signupFormSchema } from "./registerFormSchema"

import CheckEmail from '../check-email/CheckEmail'
import TextField from '../../../components/form/text-field/TextField'

function RegisterForm() {
	const { handleSignup, error, isLoading } = useAuth();

	const [isSubmitted, setIsSubmitted] = useState(false);
	const [sentTo, setSentTo] = useState<string | null>(null);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			email: "",
		},
		validators: {
			onSubmit: signupFormSchema,
			// onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
			onChange: signupFormSchema
		},
		onSubmit: async ({ value }) => {
			try {
				await handleSignup(value.email)
				setSentTo(value.email)
			} catch {
				// useAuth already set the error message
			}
		},
	})

	if (sentTo) {
		return (
			<CheckEmail
				email={sentTo}
				message="Almost done!"
				onChangeEmail={() => setSentTo(null)}
			/>
		)
	}

  return (
    <div className='form'>
			<h1
				className='form-title heading'
				data-testid="register-title"
			>Create your account</h1>
			<p className='form-subtitle'>
				Save meal plans, favourite recipes and grocery lists. It's free.
			</p>

			{error && (
				<p
					className="form-alert"
					role="alert"
					data-testid="register-error-message"
				>
					{error}
				</p>
			)}

			<form
				className='form-container'
				noValidate
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					handleSubmit()
				}}
			>
				<Field name="email">
					{(field) => (
						<TextField
							field={field}
							label='Email'
							type='email'
							autoComplete='email'
							placeholder='Jane@email.com'
							isSubmitted={isSubmitted}
							testId="register-email"
						/>
					)} 
				</Field>

				<button
					className='button form-submit'
					data-testid="register-button"
					type='submit'
					disabled={isLoading}
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Sending email…" : "Continue with email"}
				</button>

				<p className='form-note'>
					By continuing you agree to our <Link to='/terms'>terms</Link> and confirm that you are 16 or older. Our <Link to='/privacy'>privacy policy</Link> explains
					what we do with your data.
				</p>
			</form>
		</div>
  )
}

export default RegisterForm
