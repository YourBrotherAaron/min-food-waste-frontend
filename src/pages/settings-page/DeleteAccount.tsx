import { useState } from 'react'
import { isAxiosError } from 'axios'

import { useDeleteAccount } from '../../@hooks/useAccount'
import Modal from '../../components/modal/Modal'

import './DeleteAccount.scss'

function errorMessage(error: Error) {
    switch (isAxiosError(error) ? error.response?.status : undefined) {
        case 422:
            return 'Incorrect password. Please try again.'
        case 429:
            return 'Too many attempts. Please try again later.'
        default:
            return 'Something went wrong. Your account is not deleted.'
    }
}

function DeleteAccount() {
    const [isOpen, setIsOpen] = useState(false)
    const [password, setPassword] = useState('')
    const { mutate: deleteAccount, isPending, error, reset } = useDeleteAccount()

    function close() {
        setIsOpen(false)
        setPassword('')
        reset()
    }

    return (
        <div className='profile-card'>
            <div className='profile-card__header'>
                <p>Delete Account</p>
            </div>

            <div className='delete-account'>
                <p>This deletes your account, week plans, favourites and preferences. You can't undo it.</p>
                <button type='button' className='button button--small delete-account__open' onClick={() => setIsOpen(true)}>
                    Delete my account
                </button>
            </div>

            {isOpen && (
                <Modal label='Delete your account' className='delete-account-modal' onClose={close}>
                    <form
                        className='delete-account-form'
                        onSubmit={(e) => {
                            e.preventDefault()
                            deleteAccount(password)
                        }}
                    >
                        <h2>Delete your account?</h2>
                        <p>Everything in it is gone right away, and we can't bring it back.</p>

                        <label htmlFor='delete-account-password'>Your password</label>
                        <input
                            id='delete-account-password'
                            className='input-field'
                            type='password'
                            autoComplete='current-password'
                            required
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value)
                                reset()
                            }}
                        />
                        {error && <p className='delete-account-form__error' role='alert'>{errorMessage(error)}</p>}

                        <div className='delete-account-form__buttons'>
                            <button type='button' className='button button--small button--outline' onClick={close}>
                                Keep my account
                            </button>
                            <button type='submit' className='button button--small delete-account__confirm' disabled={isPending}>
                                {isPending ? 'Deleting…' : 'Delete for good'}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    )
}

export default DeleteAccount
