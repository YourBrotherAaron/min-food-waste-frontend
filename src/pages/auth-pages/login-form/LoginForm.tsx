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
			<h1
				className="form-title heading"
				data-testid="login-title"
			>Welcome back</h1>
			<p className="form-subtitle">
				Log in to see your meal plans, favourites and grocery lists.
			</p>

			{error && (
				<p
					className="form-alert"
					role="alert"
					data-testid="login-error-message"
				>
					{error}
				</p>
			)}

			<form
				className="form-container"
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
							label="Email"
							type="email"
							autoComplete="email"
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
							label="Password"
							type="password"
							autoComplete="current-password"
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
					disabled={isLoading}
					onClick={() => setIsSubmitted(true)}
				>
					{isLoading ? "Logging in…" : "Log in"}
				</button>
			</form>

		</div>
  )
}

export default LoginForm