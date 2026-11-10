import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from '@tanstack/react-form'

import { useAuth } from '../../../@hooks/useAuth'
import { signupFormSchema } from "./registerFormSchema"

import TextField from '../../../components/form/text-field/TextField'

function RegisterForm() {
	const navigate = useNavigate();
	const { handleSignup, error, isLoading } = useAuth();

	const [isSubmitted, setIsSubmitted] = useState(false);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			name: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
		validators: {
			onSubmit: signupFormSchema,
			onBlur: signupFormSchema
		},
		onSubmit: async ({ value }) => {
			await handleSignup(value)
			navigate("/make-weekplan")
		},
	})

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
				<Field name="name">
					{(field) => (
						<TextField
							field={field}
							label='Name'
							type='text'
							autoComplete='given-name'
							placeholder='Jane'
							isSubmitted={isSubmitted}
							testId="register-name"
						/>
					)} 
				</Field>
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
							testId="register-password"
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
							testId="register-confirm-password"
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
					{isLoading ? "Creating account…" : "Create account"}
				</button>
			</form>
		</div>
  )
}

export default RegisterForm