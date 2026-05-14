import './NavBar.css'

import { NavLink } from 'react-router-dom'
import { MdAccountCircle } from "react-icons/md";
import ReusableDropdown from '../reusable-dropdown/ReusableDropdown';
import ProfilePopup from './profile-popup/ProfilePopup';

function Header() {
  return (
    <div className='header'>
      <div className='header-container'>
        <div className='header-logo'>
          <p><NavLink className='header-logo-text heading' to='/'>Foodie planner</NavLink></p>
        </div>

        <div className='header-nav-icon'>
          <div className='header-nav'>
            <p><NavLink className='nav-link link' to='/'>Home</NavLink></p>
            <p><NavLink className='nav-link link' to='/make-weekplan'>Make mealplan</NavLink></p>
            <p><NavLink className='nav-link link' to='/favorites'>My favorites</NavLink></p>
            <p><NavLink className='nav-link link' to='/my-weeks'>My weeks</NavLink></p>
            <p><NavLink className='nav-link link' to='/settings'>Settings</NavLink></p>
          </div>

          <div className='user-icon'>
            <ReusableDropdown
              trigger={
                <div className="user-icon-trigger">
                  <MdAccountCircle size={32} />
                </div>
              }
            >
              <ProfilePopup />
            </ReusableDropdown>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header