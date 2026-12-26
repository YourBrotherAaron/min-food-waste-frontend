import type { ReactNode } from 'react'
import { MdOutlineMenuBook, MdOutlineCalendarMonth, MdOutlineShoppingCart } from 'react-icons/md'

import './AuthPage.scss'

const BENEFITS = [
    { icon: <MdOutlineMenuBook />, title: 'Browse recipes', text: 'Search thousands and save your favourites' },
    { icon: <MdOutlineCalendarMonth />, title: 'Build your week', text: 'Pick meals and keep every plan in one place' },
    { icon: <MdOutlineShoppingCart />, title: 'Shop for exactly what you need', text: 'One grocery list, duplicates merged' },
]

function AuthLayout({ children }: { children: ReactNode }) {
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
                    {children}
                </div>
            </div>
        </div>
    )
}

export default AuthLayout
