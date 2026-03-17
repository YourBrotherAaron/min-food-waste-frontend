import { Link } from 'react-router-dom'

function SignUpForm() {
  return (
    <div className='form'>
        <p className='signup-form-title'>Register now!</p>

        <form className='form-container'>
            <input type='username' placeholder='Choose username' className='input-field'/>
            <input type='email' placeholder='Email' className='input-field'/>
            <input type='password' placeholder='Choose password' className='input-field'/>
            <input type='confirm-password' placeholder='Confirm password' className='input-field'/>

            <Link className="button login-button" to="/#">Sign up</Link>
        </form>
    </div>
  )
}

export default SignUpForm