import { useForm } from '@tanstack/react-form'
import { signupFormSchema } from "./registerFormSchema"
import { useAuthStore } from '../../../stores/authStore'
import { signup } from "../../../api/services/authService"
import { useNavigate } from 'react-router-dom'

import TextField from '../../../components/form/text-field/TextField'
import { useState } from 'react'

function RegisterForm() {
	const setAuth = useAuthStore((state) => state.setAuth)
	const navigate = useNavigate();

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
			const response = await signup(value);
			setAuth(
				{id: response.id, name: response.name, email: response.email},
				response.token
			);
			navigate("/load-recipes");
		},
	})

  return (
    <div className='form'>
			<p className='form-title'>Register now!</p>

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
					Sign up
				</button>
			</form>
		</div>
  )
}

export default RegisterForm