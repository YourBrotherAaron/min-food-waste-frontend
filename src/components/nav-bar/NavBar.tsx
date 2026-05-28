import './NavBar.scss'

import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountCircle, MdMenu, MdClose } from 'react-icons/md'
import ReusableDropdown from '../reusable-dropdown/ReusableDropdown'
import ProfilePopup from './profile-popup/ProfilePopup'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className='header'>
      <div className='header-container'>
        <div className='header-logo'>
          <p><NavLink className='header-logo-text heading' to='/' onClick={closeMenu}>Foodie planner</NavLink></p>
        </div>

        {/* Desktop nav */}
        <div className='header-nav-icon'>
          <div className='header-nav'>
            <p><NavLink className='nav-link link' to='/'>Home</NavLink></p>
            <p><NavLink className='nav-link link' to='/make-weekplan'>Make mealplan</NavLink></p>
            <p><NavLink className='nav-link link' to='/favorites'>My favorites</NavLink></p>
            <p><NavLink className='nav-link link' to='/my-weeks'>My weeks</NavLink></p>
          </div>
          <div className='user-icon'>
            <ReusableDropdown trigger={<div className="user-icon-trigger"><MdAccountCircle size={32} /></div>}>
              <ProfilePopup />
            </ReusableDropdown>
          </div>
        </div>

        {/* Mobile: user icon + hamburger */}
        <div className='header-mobile-controls'>
          <ReusableDropdown trigger={<div className="user-icon-trigger"><MdAccountCircle size={28} /></div>}>
            <ProfilePopup />
          </ReusableDropdown>
          <button
            className='hamburger-button icon-button'
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label='Toggle navigation menu'
          >
            {menuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <nav className='mobile-nav'>
          <NavLink className='mobile-nav-link link' to='/' onClick={closeMenu}>Home</NavLink>
          <NavLink className='mobile-nav-link link' to='/make-weekplan' onClick={closeMenu}>Make mealplan</NavLink>
          <NavLink className='mobile-nav-link link' to='/favorites' onClick={closeMenu}>My favorites</NavLink>
          <NavLink className='mobile-nav-link link' to='/my-weeks' onClick={closeMenu}>My weeks</NavLink>
        </nav>
      )}
    </div>
  )
}

export default Header
