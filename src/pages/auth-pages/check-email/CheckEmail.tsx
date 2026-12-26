import { useEffect, useState } from 'react'

import { useAuth } from '../../../@hooks/useAuth'

// The backend sends an address at most one email per minute
const RESEND_WAIT_SECONDS = 60

function CheckEmail({ email, message, isPasswordReset, onChangeEmail }: {
	email: string
	message?: string
	isPasswordReset?: boolean
	onChangeEmail: () => void
}) {
	const { handleSignup, handleForgotPassword, error, isLoading } = useAuth()
	const [secondsLeft, setSecondsLeft] = useState(RESEND_WAIT_SECONDS)

	const isWaiting = secondsLeft > 0

	useEffect(() => {
		if (!isWaiting) {
			return
		}
		const timer = setInterval(() => setSecondsLeft((seconds) => Math.max(0, seconds - 1)), 1000)
		return () => clearInterval(timer)
	}, [isWaiting])

	const resend = async () => {
		try {
			await (isPasswordReset ? handleForgotPassword(email) : handleSignup(email))
			setSecondsLeft(RESEND_WAIT_SECONDS)
		} catch {
			// useAuth already set the error message
		}
	}

	return (
		<div className='form' data-testid="check-email">
			<h1 className='form-title heading'>Check your email</h1>
			{isPasswordReset ? (
				<p className='form-subtitle'>
					If <strong>{email}</strong> has an account, we sent it an email with a link to choose a new password. The
					link works for 1 hour.
				</p>
			) : (
				<p className='form-subtitle'>
					{message} We sent an email to <strong>{email}</strong>. The link in it works for 24 hours.
				</p>
			)}

			{error && (
				<p className="form-alert" role="alert">{error}</p>
			)}

			<p className='form-subtitle'>Nothing there? Look in your spam folder, or send it again.</p>

			<button
				className='button form-submit'
				data-testid="resend-button"
				type='button'
				disabled={isLoading || isWaiting}
				onClick={resend}
			>
				{isWaiting ? `Send again in ${secondsLeft}s` : "Send again"}
			</button>

			<p className='auth-card__switch'>
				<button type='button' className='auth-card__switch-button' onClick={onChangeEmail}>
					Use a different email address
				</button>
			</p>
		</div>
	)
}

export default CheckEmail
