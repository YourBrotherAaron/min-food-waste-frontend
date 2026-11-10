import RegisterForm from './register-form/RegisterForm'
import LoginForm from './login-form/LoginForm';

import { useSearchParams } from 'react-router-dom';
import { MdOutlineMenuBook, MdOutlineCalendarMonth, MdOutlineShoppingCart } from 'react-icons/md'

import './AuthPage.scss'

const BENEFITS = [
    { icon: <MdOutlineMenuBook />, title: 'Browse recipes', text: 'Search thousands and save your favourites' },
    { icon: <MdOutlineCalendarMonth />, title: 'Build your week', text: 'Pick meals and keep every plan in one place' },
    { icon: <MdOutlineShoppingCart />, title: 'Shop for exactly what you need', text: 'One grocery list, duplicates merged' },
]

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
            <div className='auth-page__inner'>
                <aside className='auth-page__intro'>
                    <p className='auth-page__eyebrow'>Foodie planner</p>
                    <h2 className='auth-page__headline heading'>Plan smarter.<br />Waste less.</h2>
                    <p className='auth-page__lead'>
                        Pick your meals for the week and get one grocery list with every ingredient merged.
                    </p>
                    <ul className='auth-page__benefits'>
                        {BENEFITS.map((benefit) => (
                            <li key={benefit.title}>
                                {benefit.icon}
                                <div>
                                    <strong>{benefit.title}</strong>
                                    <span>{benefit.text}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </aside>

                <div className='auth-card'>
                    {isRegister ? <RegisterForm /> : <LoginForm />}

                    <p className='auth-card__switch'>
                        {isRegister ? 'Already have an account?' : 'No account yet?'}{' '}
                        <button type='button' className='auth-card__switch-button' onClick={toggleForm}>
                            {isRegister ? 'Log in' : 'Create one'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AuthPage
