import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from '@tanstack/react-form'

import { useAuth } from '../../../@hooks/useAuth'
import { tokenFromHash } from '../tokenFromHash'
import { verifyEmailSchema } from './verifyEmailSchema'

import AuthLayout from '../AuthLayout'
import TextField from '../../../components/form/text-field/TextField'

function VerifyEmailPage() {
	const navigate = useNavigate();
	const token = tokenFromHash(useLocation().hash);
	const { handleVerifyEmail, error, isLoading } = useAuth();

	const [isSubmitted, setIsSubmitted] = useState(false);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			name: "",
			password: "",
			confirmPassword: "",
		},
		validators: {
			onSubmit: verifyEmailSchema,
			// onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
			onChange: verifyEmailSchema
		},
		onSubmit: async ({ value }) => {
			try {
				await handleVerifyEmail({ token, ...value })
				// Replace: going back would show a link that is already used
				void navigate("/make-weekplan", { replace: true })
			} catch {
				// useAuth already set the error message
			}
		},
	})

	return (
		<AuthLayout>
			<h1 className='form-title heading' data-testid="verify-title">Finish your account</h1>
			<p className='form-subtitle'>
				Choose your name and password to confirm your email address.
			</p>

			{error && (
				<p className="form-alert" role="alert" data-testid="verify-error-message">{error}</p>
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
				<Field name="name">
					{(field) => (
						<TextField
							field={field}
							label='Name'
							type='text'
							autoComplete='given-name'
							placeholder='Jane'
							isSubmitted={isSubmitted}
							testId="verify-name"
						/>
					)} 
				</Field>
				<Field name="password">
					{(field) => (
						<TextField
							field={field}
							label='Password'
							type='password'
							autoComplete='new-password'
							hint='At least 6 characters'
							placeholder='Password'
							isSubmitted={isSubmitted}
							testId="verify-password"
						/>
					)} 
				</Field>
				<Field name="confirmPassword">
					{(field) => (
						<TextField
							field={field}
							label='Confirm password'
							type='password'
							autoComplete='new-password'
							placeholder='Confirm password'
							isSubmitted={isSubmitted}
							testId="verify-confirm-password"
						/>
					)} 
				</Field>

				<button
					className='button form-submit'
					data-testid="verify-button"
					type='submit'
					disabled={isLoading}
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Saving…" : "Save and log in"}
				</button>
			</form>

			<p className='auth-card__switch'>
				Link doesn't work?{' '}
				<Link className='auth-card__switch-button' to='/auth?mode=register'>Get a new one</Link>
			</p>
		</AuthLayout>
	)
}

export default VerifyEmailPage
