import AuthLayout from './AuthLayout'
import RegisterForm from './register-form/RegisterForm'
import LoginForm from './login-form/LoginForm';

import { useSearchParams } from 'react-router-dom';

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
        <AuthLayout>
            {isRegister ? <RegisterForm /> : <LoginForm />}

            <p className='auth-card__switch'>
                {isRegister ? 'Already have an account?' : 'No account yet?'}{' '}
                <button type='button' className='auth-card__switch-button' onClick={toggleForm}>
                    {isRegister ? 'Log in' : 'Create one'}
                </button>
            </p>
        </AuthLayout>
    )
}

export default AuthPage
