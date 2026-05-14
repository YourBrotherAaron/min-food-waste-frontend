import ErrorPage from './ErrorPage'

function NotFoundPage() {
    return (
        <ErrorPage
            code={404}
            title="Page not found"
            description="The page you're looking for doesn't exist or has been moved."
            showHomeButton={true}
        />
    )
}

export default NotFoundPage
