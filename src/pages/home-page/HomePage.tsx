import React from 'react'
import { Link } from 'react-router-dom'

import { useAuthStore } from '../../stores/authStore'

import './HomePage.css'

function HomePage(): React.ReactNode {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn())

  return (
    <>
      <div className='Home-Banner'>
      </div>

      <div className='home-page__button-warpper'>
        <Link className='generate-recipes-button button' to="/make-weekplan">Make mealplan</Link> 
        {!isLoggedIn && (
        <div className='sign-up-link'>
          <Link className='emphasis-text link' to="/auth?mode=login">Log in</Link>
          <p>or</p>
          <Link className='emphasis-text link' to="/auth?mode=register">sign up</Link>
          <p>now!</p>
        </div>
        )}
      </div>
    </>
  )
}

export default HomePage