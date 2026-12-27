import { useState } from 'react'
import { useForm } from '@tanstack/react-form'
import { isAxiosError } from 'axios'
import { MdAccountCircle } from 'react-icons/md'

import { useAuthStore } from '../../stores/authStore'
import { useUpdateProfile, useChangePassword } from '../../@hooks/useAccount'
import { isDifferentEmail, updateProfileSchema } from './updateProfileSchema'
import { changePasswordSchema } from './changePasswordSchema'
import { useTaste } from '../../@hooks/useTaste'
import TasteForm from '../../components/taste-form/TasteForm'
import UnitsSetting from './UnitsSetting'
import TextField from '../../components/form/text-field/TextField'

import './UserProfile.css'

type Feedback = { type: 'success' | 'error'; message: string } | null

function UserProfile() {
    const { user } = useAuthStore()
    const { data: taste, isError: isTasteError } = useTaste()
    const { mutateAsync: updateProfile, isPending: isUpdatingProfile } = useUpdateProfile()
    const { mutateAsync: changePassword, isPending: isChangingPassword } = useChangePassword()

    const [profileSubmitted, setProfileSubmitted] = useState(false)
    const [passwordSubmitted, setPasswordSubmitted] = useState(false)
    const [profileFeedback, setProfileFeedback] = useState<Feedback>(null)
    const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null)

    const currentEmail = user?.email ?? ''
    const profileSchema = updateProfileSchema(currentEmail)

    const profileForm = useForm({
        defaultValues: {
            name: user?.name ?? '',
            email: currentEmail,
            currentPassword: '',
        },
        validators: {
            onSubmit: profileSchema,
            // onChange, not onBlur: Enter submits without leaving the field, so an old error would block the form
            onChange: profileSchema,
        },
        onSubmit: async ({ value }) => {
            setProfileFeedback(null)
            try {
                const { name, email, currentPassword } = value
                const emailChanges = isDifferentEmail(email, currentEmail)
                const saved = await updateProfile(emailChanges ? { name, email, currentPassword } : { name })

                // The backend keeps the current address until the link in the new inbox is opened
                profileForm.reset({ name: saved.name, email: saved.email, currentPassword: '' })
                setProfileSubmitted(false)
                setProfileFeedback({
                    type: 'success',
                    message: emailChanges
                        ? `Almost done: open the link we sent to ${value.email} to change your email address.`
                        : 'Changes saved!',
                })
            } catch (error) {
                const status = isAxiosError(error) ? error.response?.status : undefined
                let message = 'Something went wrong. Please try again.'
                if (status === 422) {
                    message = 'Incorrect current password. Please try again.'
                } else if (status === 429) {
                    message = 'Too many changes. Please try again later.'
                }
                setProfileFeedback({ type: 'error', message })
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

                        <profileForm.Subscribe selector={(state) => isDifferentEmail(state.values.email, currentEmail)}>
                            {(emailChanges) => emailChanges && (
                                <div className='profile-form-group'>
                                    <profileForm.Field name='currentPassword'>
                                        {(field) => (
                                            <TextField
                                                field={field}
                                                label='Current Password'
                                                type='password'
                                                autoComplete='current-password'
                                                placeholder='Your password'
                                                hint='Needed to change your email address'
                                                isSubmitted={profileSubmitted}
                                                testId='profile-current-password'
                                            />
                                        )}
                                    </profileForm.Field>
                                </div>
                            )}
                        </profileForm.Subscribe>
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

            {/* ── Units card ── */}
            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>Units</p>
                </div>

                <div className='profile-card__body'>
                    <UnitsSetting />
                </div>
            </div>

            {/* ── Taste card ── */}
            <div className='profile-card'>
                <div className='profile-card__header'>
                    <p>What You Like</p>
                </div>

                <div className='profile-card__body profile-card__body--taste'>
                    {taste && <TasteForm initialTaste={taste} />}
                    {!taste && <p>{isTasteError ? "We couldn't load this. Please try again later." : 'Loading...'}</p>}
                </div>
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
