import { MdOutlineManageAccounts, MdOutlineRestaurantMenu } from 'react-icons/md'
import { Navigate, NavLink, useParams } from 'react-router-dom'

import AccountSettings from './AccountSettings'
import PreferenceSettings from './PreferenceSettings'

import './SettingsPage.css'

function SettingsPage() {
    const { tab } = useParams()
    if (tab && tab !== 'account') return <Navigate to='/settings' replace />

    return (
        <div className='settings-page'>
            <h1 className='page-title'>Settings</h1>

            <nav className='settings-tabs' aria-label='Settings'>
                <NavLink className='settings-tabs__tab' to='/settings' end>
                    <MdOutlineRestaurantMenu size={20} aria-hidden />
                    Preferences
                </NavLink>
                <NavLink className='settings-tabs__tab' to='/settings/account'>
                    <MdOutlineManageAccounts size={20} aria-hidden />
                    Account
                </NavLink>
            </nav>

            {/* Both stay on the page, so switching tabs doesn't throw away changes that aren't saved yet */}
            <div className='settings-page__panel' hidden={tab === 'account'}>
                <PreferenceSettings />
            </div>
            <div className='settings-page__panel' hidden={tab !== 'account'}>
                <AccountSettings />
            </div>
        </div>
    )
}

export default SettingsPage
