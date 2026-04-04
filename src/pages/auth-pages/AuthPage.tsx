import RegisterForm from './register-form/RegisterForm'
import LoginForm from './login-form/LoginForm';

import './AuthPage.css'
import { useState } from 'react';

function AuthPage() {
    const [isRegister, setIsRegister] = useState(true);

    const toggleForm = () => {
        setIsRegister(!isRegister);
    }
    return (
        <div className='auth-page'>
            <div className='auth-page-form'>
                {isRegister ? <RegisterForm /> : <LoginForm />}

                <>
                    {isRegister ? 
                        <span>
                            <span>Already have an account?</span>
                            <span className='emphasis-text link' onClick={toggleForm}> Login</span>
                        </span>
                        : 
                        <span>
                            <span>No account yet?</span>
                            <span className='emphasis-text link' onClick={toggleForm}> Register</span>
                        </span>
                    }
                </>
            </div>

            <div className='auth-page-banner'>
                <span>add a pic here idk</span>
            </div>
        </div>
    )
}

export default AuthPage