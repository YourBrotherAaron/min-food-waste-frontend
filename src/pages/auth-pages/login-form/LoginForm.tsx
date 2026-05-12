import { useForm } from "@tanstack/react-form"
import { useAuthStore } from "../../../stores/authStore"
import { loginFormSchema } from "./loginSchema"
import { login } from "../../../api/services/authService"
import { useNavigate } from 'react-router-dom'

import TextField from '../../../components/form/text-field/TextField'
import { useState } from "react"

function LoginForm() {
	const setAuth = useAuthStore((state) => state.setAuth)
	const navigate = useNavigate();

	const [isSubmitted, setIsSubmitted] = useState(false);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			email: "",
			password: ""
		},
		validators: {
			onSubmit: loginFormSchema,
			onBlur: loginFormSchema,
		},
		onSubmit: async ({ value}) => {
			const response = await login(value)
			setAuth(
				{id: response.id, name: response.name, email: response.email},
				response.token
			);
			navigate("/load-recipes");
		},
	})
	
  return (
    <div className="form">
			<p className="form-title">Login now!</p>

			<form
				className="form-container"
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
							type="text"
							placeholder="Jane@email.com"
							isSubmitted={isSubmitted}
						/>
					)}
				</Field>
				<Field name="password">
					{(field) => (
						<TextField
							field={field}
							type="password"
							placeholder="Password"
							isSubmitted={isSubmitted}
						/>
					)}
				</Field>

				<button 
					className='button form-submit' 
					type='submit'
					onClick={() => setIsSubmitted(true)}>
					Login
				</button>
			</form>

		</div>
  )
}

export default LoginForm