import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { isAxiosError } from 'axios'
import { MdAccountCircle } from 'react-icons/md'

import { useAuthStore } from '../../stores/authStore'
import { useUpdateProfile, useChangePassword } from '../../@hooks/useAccount'
import { updateProfileSchema } from './updateProfileSchema'
import { changePasswordSchema } from './changePasswordSchema'
import TextField from '../../components/form/text-field/TextField'

import './UserProfile.css'

type Feedback = { type: 'success' | 'error'; message: string } | null

function UserProfile() {
    const { user } = useAuthStore()
    const { mutateAsync: updateProfile, isPending: isUpdatingProfile } = useUpdateProfile()
    const { mutateAsync: changePassword, isPending: isChangingPassword } = useChangePassword()

    const [profileSubmitted, setProfileSubmitted] = useState(false)
    const [passwordSubmitted, setPasswordSubmitted] = useState(false)
    const [profileFeedback, setProfileFeedback] = useState<Feedback>(null)
    const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null)

    const profileForm = useForm({
        defaultValues: {
            name: user?.name ?? '',
            email: user?.email ?? '',
        },
        validators: {
            onSubmit: updateProfileSchema,
            // onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
            onChange: updateProfileSchema,
        },
        onSubmit: async ({ value }) => {
            setProfileFeedback(null)
            try {
                const { email: currentEmail } = await updateProfile(value)
                const emailChanges = value.email.trim().toLowerCase() !== currentEmail.toLowerCase()

                // The backend keeps the current address until the link in the new inbox is opened
                profileForm.setFieldValue('email', currentEmail)
                setProfileFeedback({
                    type: 'success',
                    message: emailChanges
                        ? `Almost done: open the link we sent to ${value.email} to change your email address.`
                        : 'Changes saved!',
                })
            } catch (error) {
                const tooMany = isAxiosError(error) && error.response?.status === 429
                setProfileFeedback({
                    type: 'error',
                    message: tooMany
                        ? 'Too many changes. Please try again later.'
                        : 'Something went wrong. Please try again.',
                })
            }
        },
    })

    const passwordForm = useForm({
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmNewPassword: '',
        },
        validators: {
            onSubmit: changePasswordSchema,
            // onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
            onChange: changePasswordSchema,
        },
        onSubmit: async ({ value }) => {
            setPasswordFeedback(null)
            try {
                await changePassword(value)
                setPasswordFeedback({ type: 'success', message: 'Password updated!' })
                passwordForm.reset()
                setPasswordSubmitted(false)
            } catch {
                setPasswordFeedback({ type: 'error', message: 'Incorrect current password. Please try again.' })
            }
        },
    })

    return (
        <div className='user-profile-page'>
            <p className='page-title'>My Account</p>

            {/* ── Profile card ── */}
            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>Profile Information</p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        profileForm.handleSubmit()
                    }}
                >
                    <div className='profile-card__body'>
                        <div className='profile-avatar-row'>
                            <div className='profile-avatar'>
                                <MdAccountCircle size={44} />
                            </div>
                            <div className='profile-avatar-info'>
                                <p>{user?.name}</p>
                                <span>{user?.email}</span>
                            </div>
                        </div>

                        <div className='profile-form-group'>
                            <label>Name</label>
                            <profileForm.Field name='name'>
                                {(field) => (
                                    <TextField
                                        field={field}
                                        type='text'
                                        placeholder='Your name'
                                        isSubmitted={profileSubmitted}
                                    />
                                )}
                            </profileForm.Field>
                        </div>

                        <div className='profile-form-group'>
                            <label>Email</label>
                            <profileForm.Field name='email'>
                                {(field) => (
                                    <TextField
                                        field={field}
                                        type='email'
                                        placeholder='Your email'
                                        isSubmitted={profileSubmitted}
                                    />
                                )}
                            </profileForm.Field>
                        </div>
                    </div>

                    <div className='profile-card__footer'>
                        {profileFeedback && (
                            <span className={`profile-feedback profile-feedback--${profileFeedback.type}`}>
                                {profileFeedback.message}
                            </span>
                        )}
                        <button
                            className='button profile-btn'
                            type='submit'
                            disabled={isUpdatingProfile}
                            onClick={() => setProfileSubmitted(true)}
                        >
                            {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>

            {/* ── Change password card ── */}
            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>Change Password</p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        passwordForm.handleSubmit()
                    }}
                >
                    <div className='profile-card__body'>
                        <div className='profile-form-group'>
                            <label>Current Password</label>
                            <passwordForm.Field name='currentPassword'>
                                {(field) => (
                                    <TextField
                                        field={field}
                                        type='password'
                                        placeholder='Enter your current password'
                                        isSubmitted={passwordSubmitted}
                                    />
                                )}
                            </passwordForm.Field>
                        </div>

                        <div className='profile-form-group'>
                            <label>New Password</label>
                            <passwordForm.Field name='newPassword'>
                                {(field) => (
                                    <TextField
                                        field={field}
                                        type='password'
                                        placeholder='Enter a new password'
                                        isSubmitted={passwordSubmitted}
                                    />
                                )}
                            </passwordForm.Field>
                        </div>

                        <div className='profile-form-group'>
                            <label>Confirm New Password</label>
                            <passwordForm.Field name='confirmNewPassword'>
                                {(field) => (
                                    <TextField
                                        field={field}
                                        type='password'
                                        placeholder='Repeat your new password'
                                        isSubmitted={passwordSubmitted}
                                    />
                                )}
                            </passwordForm.Field>
                        </div>
                    </div>

                    <div className='profile-card__footer'>
                        {passwordFeedback && (
                            <span className={`profile-feedback profile-feedback--${passwordFeedback.type}`}>
                                {passwordFeedback.message}
                            </span>
                        )}
                        <button
                            className='button profile-btn'
                            type='submit'
                            disabled={isChangingPassword}
                            onClick={() => setPasswordSubmitted(true)}
                        >
                            {isChangingPassword ? 'Updating...' : 'Update Password'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UserProfile
