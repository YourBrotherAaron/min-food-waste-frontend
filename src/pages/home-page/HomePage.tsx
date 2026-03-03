import React from 'react'

import { Link } from 'react-router-dom'

import './HomePage.css'

type Props = {}

function HomePage({}: Props): React.ReactNode {
  return (
    <>
      <div className='Home-Banner'>
      </div>

      <div>
        <Link className='generate-recipes-button button link' to="/load-recipes">Generate recipes</Link>
        <div className='sign-up-link'>
          <p>Or</p>
          <Link className='emphasis-text link' to="/signup">sign up</Link>
          <p>now!</p>
        </div>
      </div>
    </>
  )
}

export default HomePage