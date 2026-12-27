import { useNavigate } from "react-router-dom"
import { MdAccountCircle, MdLogin, MdLogout, MdPersonAdd, MdSettings } from "react-icons/md"

import { useAuthStore } from "../../../stores/authStore"
import { useAuth } from "../../../@hooks/useAuth"

import './ProfilePopup.css'

function ProfilePopup() {
    const navigate = useNavigate()
    const { user } = useAuthStore()
    const { handleLogout } = useAuth()

    function onSignOut() {
        handleLogout()
        navigate('/')
    }

    if (!user) {
        return (
            <div className="profile-popup">
                <div className="profile-popup__actions">
                    <button
                        className="profile-popup__action"
                        onClick={() => navigate('/auth?mode=login')}
                    >
                        <MdLogin size={18} />
                        Log in
                    </button>

                    <button
                        className="profile-popup__action"
                        onClick={() => navigate('/auth?mode=register')}
                    >
                        <MdPersonAdd size={18} />
                        Create account
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="profile-popup">
            <div className="profile-popup__info">
                <MdAccountCircle className="profile-popup__avatar" size={48} />
                <p className="profile-popup__name">{user.name}</p>
                <p className="profile-popup__email">{user.email}</p>
            </div>

            <hr className="profile-popup__divider" />

            <div className="profile-popup__actions">
                <button
                    className="profile-popup__action"
                    onClick={() => navigate('/settings')}
                >
                    <MdSettings size={18} />
                    Settings
                </button>

                <button
                    className="profile-popup__action profile-popup__action--signout"
                    onClick={onSignOut}
                >
                    <MdLogout size={18} />
                    Sign out
                </button>
            </div>
        </div>
    )
}

export default ProfilePopup
