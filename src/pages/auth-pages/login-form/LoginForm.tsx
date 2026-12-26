import { useState } from "react"
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from "@tanstack/react-form"
import { isAxiosError } from "axios"

import { useAuth } from "../../../@hooks/useAuth"
import { loginFormSchema } from "./loginSchema"

import CheckEmail from '../check-email/CheckEmail'
import TextField from '../../../components/form/text-field/TextField'

function LoginForm() {
	const navigate = useNavigate();
	const { handleLogin, error, isLoading } = useAuth()

	const [isSubmitted, setIsSubmitted] = useState(false);
	const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);

	const { Field, handleSubmit } = useForm({
		defaultValues: {
			email: "",
			password: ""
		},
		validators: {
			onSubmit: loginFormSchema,
			// onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
			onChange: loginFormSchema,
		},
		onSubmit: async ({ value}) => {
			try {
				await handleLogin(value)
				navigate("/make-weekplan");
			} catch (error) {
				// 403: the password is right, but the email address isn't confirmed yet
				if (isAxiosError(error) && error.response?.status === 403) {
					setUnconfirmedEmail(value.email)
				}
			}
		},
	})
	
	if (unconfirmedEmail) {
		return (
			<CheckEmail
				email={unconfirmedEmail}
				message="Confirm your email address once to log in."
				onChangeEmail={() => setUnconfirmedEmail(null)}
			/>
		)
	}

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
				<Link
					className='auth-card__switch-button form-forgot-link'
					data-testid="forgot-password-link"
					to='/forgot-password'
				>
					Forgot password?
				</Link>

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