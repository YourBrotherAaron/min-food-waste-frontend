import ErrorPage from './ErrorPage'

function ServiceUnavailablePage() {
    return (
        <ErrorPage
            code={503}
            title="Service unavailable"
            description="Our recipe service has reached its daily limit. Please try again tomorrow."
            showHomeButton={true}
        />
    )
}

export default ServiceUnavailablePage
