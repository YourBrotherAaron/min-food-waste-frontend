import React from 'react'
import { Link } from 'react-router-dom'

type Props = {}

function SignUpForm({}: Props) {
  return (
    <div className='form'>
        <p className='title'>Register now!</p>

        <form className='form-container'>
            <input type='username' placeholder='Choose username' className='input-field'/>
            <input type='email' placeholder='Email' className='input-field'/>
            <input type='password' placeholder='Choose password' className='input-field'/>
            <input type='confirm-password' placeholder='Confirm password' className='input-field'/>

            <Link className="button login-button link" to="/#">Sign up</Link>
        </form>
    </div>
  )
}

export default SignUpForm