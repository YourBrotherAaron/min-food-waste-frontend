import { Link } from 'react-router-dom'
import './ErrorPage.css'

type ErrorPageProps = {
    code: number
    title: string
    description: string
    showHomeButton?: boolean
}

function ErrorPage({ code, title, description, showHomeButton = true }: ErrorPageProps) {
    return (
        <div className='error-page'>
            <div className='error-page__content'>
                <p className='error-page__code'>{code}</p>
                <h1 className='error-page__title'>{title}</h1>
                <p className='error-page__description'>{description}</p>
                {showHomeButton && (
                    <Link to='/' className='error-page__button'>
                        Go back home
                    </Link>
                )}
            </div>
        </div>
    )
}

export default ErrorPage
