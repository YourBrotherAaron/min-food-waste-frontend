import RegisterForm from './register-form/RegisterForm'
import LoginForm from './login-form/LoginForm';

import { useSearchParams } from 'react-router-dom';

import './AuthPage.scss'

function AuthPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    
    const mode = searchParams.get('mode')
    const isRegister = mode !== 'login'
    


    const toggleForm = () => {
        setSearchParams({
            mode: isRegister ? 'login' : 'register'
        })
    }
    return (
        <div className='auth-page'>
            <div className='auth-page-form'>
                {isRegister ? <RegisterForm /> : <LoginForm />}

                <>
                    {isRegister ? 
                        <span>
                            <span>Already have an account?</span>
                            <span className='emphasis-text link' onClick={toggleForm}>
                                {' '}
                                Login
                            </span>
                        </span>
                        : 
                        <span>
                            <span>No account yet?</span>
                            <span className='emphasis-text link' onClick={toggleForm}>
                                {' '}
                                Register
                            </span>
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