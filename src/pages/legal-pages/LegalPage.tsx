import { type ReactNode, useEffect } from 'react'

import { LAST_CHANGED } from './owner'

import './LegalPage.scss'

function LegalPage({ title, children }: { title: string, children: ReactNode }) {
    // The links to these pages are at the bottom of the page, and the browser would stay there
    useEffect(() => window.scrollTo(0, 0), [title])

    return (
        <main className='legal-page'>
            <h1 className='legal-page__title heading'>{title}</h1>
            <p className='legal-page__date'>Last changed on {LAST_CHANGED}</p>
            {children}
        </main>
    )
}

export default LegalPage
