import './NavBar.scss'

import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiPlus } from 'react-icons/fi'
import {
  MdClose,
  MdFavoriteBorder,
  MdMenu,
  MdOutlineAccountCircle,
  MdOutlineCalendarMonth,
  MdOutlineHome,
} from 'react-icons/md'
import ReusableDropdown from '../reusable-dropdown/ReusableDropdown'
import ProfilePopup from './profile-popup/ProfilePopup'

// "alsoFor" are the pages you open from this one, so the menu still shows where you are
const PAGES = [
  { to: '/', label: 'Home', Icon: MdOutlineHome, alsoFor: [] },
  { to: '/favorites', label: 'Favourites', Icon: MdFavoriteBorder, alsoFor: [] },
  { to: '/my-weeks', label: 'My weeks', Icon: MdOutlineCalendarMonth, alsoFor: ['/meal-plan', '/grocery-overview'] },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const closeMenu = () => setMenuOpen(false)

  const links = PAGES.map(({ to, label, Icon, alsoFor }) => (
    <NavLink
      key={to}
      className={({ isActive }) => `nav-link ${isActive || alsoFor.includes(pathname) ? 'nav-link--active' : ''}`}
      to={to}
      end
      onClick={closeMenu}
    >
      <Icon className='nav-link__icon' aria-hidden />
      {label}
    </NavLink>
  ))

  const newMealPlan = (
    <Link className='button header-cta' to='/make-weekplan' onClick={closeMenu}>
      <FiPlus aria-hidden />
      New meal plan
    </Link>
  )

  return (
    <header className='header'>
      <div className='header-container'>
        <Link className='header-logo heading' to='/' onClick={closeMenu}>
          <img src='/avocado_icon.png' alt='' width={30} height={30} />
          Foodie planner
        </Link>

        <nav className='header-nav' aria-label='Main menu'>{links}</nav>

        <div className='header-actions'>
          <span className='header-actions__cta'>{newMealPlan}</span>
          <ReusableDropdown label='Account' trigger={<MdOutlineAccountCircle size={30} />}>
            <ProfilePopup />
          </ReusableDropdown>
          <button
            type='button'
            className='hamburger-button icon-button'
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label='Toggle navigation menu'
            aria-expanded={menuOpen}
          >
            {menuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className='mobile-nav' aria-label='Main menu'>
          {links}
          {newMealPlan}
        </nav>
      )}
    </header>
  )
}

export default Header
