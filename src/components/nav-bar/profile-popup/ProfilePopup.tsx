import { NavLink } from "react-router-dom"

function ProfilePopup() {
  return (
    <div>
      <p>profile-popup</p>
      
      <NavLink className='nav-link link' to='/settings'>Settings</NavLink>
    </div>
  )
}

export default ProfilePopup