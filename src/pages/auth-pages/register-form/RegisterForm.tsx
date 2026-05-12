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
			<p className='form-title'>Register now!</p>
			{error && (
				<p className="error-message">
					{error}
				</p>
			)}

			<form
				className='form-container'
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
							type='text' 
							placeholder='Jane'
							isSubmitted={isSubmitted}
						/>
					)} 
				</Field>
				<Field name="email">
					{(field) => (
						<TextField 
							field={field} 
							type='email' 
							placeholder='Jane@email.com'
							isSubmitted={isSubmitted}
						/>
					)} 
				</Field>
				<Field name="password">
					{(field) => (
						<TextField 
							field={field} 
							type='password' 
							placeholder='Password'
							isSubmitted={isSubmitted}
						/>
					)} 
				</Field>
				<Field name="confirmPassword">
					{(field) => (
						<TextField 
							field={field} 
							type='password' 
							placeholder='Confirm password'
							isSubmitted={isSubmitted}
						/>
					)} 
				</Field>

				<button 
					className='button form-submit' 
					type='submit'
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Loading..." : "Signup"}
				</button>
			</form>
		</div>
  )
}

export default RegisterForm