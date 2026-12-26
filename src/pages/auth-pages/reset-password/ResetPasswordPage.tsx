import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from '@tanstack/react-form'

import { useAuth } from '../../../@hooks/useAuth'
import { tokenFromHash } from '../tokenFromHash'
import { resetPasswordSchema } from './resetPasswordSchema'

import AuthLayout from '../AuthLayout'
import TextField from '../../../components/form/text-field/TextField'

function ResetPasswordPage() {
	const navigate = useNavigate();
	const token = tokenFromHash(useLocation().hash);
	const { handleResetPassword, error, isLoading } = useAuth();

	const [isSubmitted, setIsSubmitted] = useState(false);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
		validators: {
			onSubmit: resetPasswordSchema,
			// onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
			onChange: resetPasswordSchema
		},
		onSubmit: async ({ value }) => {
			try {
				await handleResetPassword({ token, ...value })
				// Replace: going back would show a link that is already used
				void navigate("/make-weekplan", { replace: true })
			} catch {
				// useAuth already set the error message
			}
		},
	})

	return (
		<AuthLayout>
			<h1 className='form-title heading' data-testid="reset-title">Choose a new password</h1>
			<p className='form-subtitle'>
				This logs you in here and logs you out on all other devices.
			</p>

			{error && (
				<p className="form-alert" role="alert" data-testid="reset-error-message">{error}</p>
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
				<Field name="password">
					{(field) => (
						<TextField
							field={field}
							label='New password'
							type='password'
							autoComplete='new-password'
							hint='At least 6 characters'
							placeholder='New password'
							isSubmitted={isSubmitted}
							testId="reset-password"
						/>
					)}
				</Field>
				<Field name="confirmPassword">
					{(field) => (
						<TextField
							field={field}
							label='Confirm new password'
							type='password'
							autoComplete='new-password'
							placeholder='Confirm new password'
							isSubmitted={isSubmitted}
							testId="reset-confirm-password"
						/>
					)}
				</Field>

				<button
					className='button form-submit'
					data-testid="reset-button"
					type='submit'
					disabled={isLoading}
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Saving…" : "Save and log in"}
				</button>
			</form>

			<p className='auth-card__switch'>
				Link doesn't work?{' '}
				<Link className='auth-card__switch-button' to='/forgot-password'>Get a new one</Link>
			</p>
		</AuthLayout>
	)
}

export default ResetPasswordPage
