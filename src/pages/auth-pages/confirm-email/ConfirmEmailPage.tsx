import { Link, useLocation } from 'react-router-dom'
import { isAxiosError } from 'axios'

import { useConfirmEmailChange } from '../../../@hooks/useAccount'
import { tokenFromHash } from '../tokenFromHash'

import AuthLayout from '../AuthLayout'

const errorMessage = (error: Error) => {
	switch (isAxiosError(error) ? error.response?.status : undefined) {
		case 400:
			return "This link is invalid or has expired. Change your email address again to get a new one."
		case 409:
			return "This email address already belongs to another account."
		default:
			return "Something went wrong. Please try again later."
	}
}

function ConfirmEmailPage() {
	const token = tokenFromHash(useLocation().hash);
	const { mutate: confirmEmail, isPending, isSuccess, error } = useConfirmEmailChange();

	if (isSuccess) {
		return (
			<AuthLayout>
				<h1 className='form-title heading' data-testid="confirm-email-done">Email address changed</h1>
				<p className='form-subtitle'>From now on you log in with your new email address.</p>
				<Link className='button form-submit' to='/settings/account'>Go to my account</Link>
			</AuthLayout>
		)
	}

	// A button instead of confirming at once: some mail programs open every link to scan it
	return (
		<AuthLayout>
			<h1 className='form-title heading'>Confirm your new email address</h1>
			<p className='form-subtitle'>
				Only do this if you asked to change the email address of your Foodie Planner account.
			</p>

			{error && (
				<p className="form-alert" role="alert" data-testid="confirm-email-error">{errorMessage(error)}</p>
			)}

			<button
				className='button form-submit'
				data-testid="confirm-email-button"
				type='button'
				disabled={isPending}
				onClick={() => confirmEmail(token)}
			>
				{isPending ? "Confirming…" : "Confirm email address"}
			</button>
		</AuthLayout>
	)
}

export default ConfirmEmailPage
