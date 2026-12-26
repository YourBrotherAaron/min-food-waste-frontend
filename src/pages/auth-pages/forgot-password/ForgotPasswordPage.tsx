import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@tanstack/react-form'

import { useAuth } from '../../../@hooks/useAuth'
import { signupFormSchema } from '../register-form/registerFormSchema'

import AuthLayout from '../AuthLayout'
import CheckEmail from '../check-email/CheckEmail'
import TextField from '../../../components/form/text-field/TextField'

function ForgotPasswordPage() {
	const { handleForgotPassword, error, isLoading } = useAuth();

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
				await handleForgotPassword(value.email)
				setSentTo(value.email)
			} catch {
				// useAuth already set the error message
			}
		},
	})

	if (sentTo) {
		return (
			<AuthLayout>
				<CheckEmail email={sentTo} isPasswordReset onChangeEmail={() => setSentTo(null)} />
			</AuthLayout>
		)
	}

	return (
		<AuthLayout>
			<h1 className='form-title heading' data-testid="forgot-title">Forgot your password?</h1>
			<p className='form-subtitle'>
				Enter your email address and we'll send you a link to choose a new one.
			</p>

			{error && (
				<p className="form-alert" role="alert" data-testid="forgot-error-message">{error}</p>
			)}

			<form
				className='form-container'
				noValidate
				onSubmit={(e) => {
					e.preventDefault()
					e.stopPropagation()
					void handleSubmit()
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
							testId="forgot-email"
						/>
					)}
				</Field>

				<button
					className='button form-submit'
					data-testid="forgot-button"
					type='submit'
					disabled={isLoading}
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Sending email…" : "Send link"}
				</button>
			</form>

			<p className='auth-card__switch'>
				<Link className='auth-card__switch-button' to='/auth?mode=login'>Back to log in</Link>
			</p>
		</AuthLayout>
	)
}

export default ForgotPasswordPage
