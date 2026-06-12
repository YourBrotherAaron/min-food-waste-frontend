import { useState } from "react"
import { useNavigate } from 'react-router-dom'
import { useForm } from "@tanstack/react-form"

import { useAuth } from "../../../@hooks/useAuth"
import { loginFormSchema } from "./loginSchema"

import TextField from '../../../components/form/text-field/TextField'

function LoginForm() {
	const navigate = useNavigate();
	const { handleLogin, error, isLoading } = useAuth()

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
			await handleLogin(value)
			navigate("/make-weekplan");
		},
	})
	
  return (
    <div className="form">
			<p 
				className="form-title"
				data-testid="login-title"
			>Login now!</p>

			{error && (
				<p 
					className="error-message"
					data-testid="login-error-message"
				>
					{error}
				</p>
			)}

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
							testId="login-email"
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
							testId="login-password"
						/>
					)}
				</Field>

				<button 
					className='button form-submit'
					data-testid="login-button"
					type='submit'
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Loading..." : "Login"}
				</button>
			</form>

		</div>
  )
}

export default LoginForm