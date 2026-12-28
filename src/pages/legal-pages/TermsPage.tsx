import { Link } from 'react-router-dom'

import LegalPage from './LegalPage'
import { CONTACT_EMAIL, OWNER } from './owner'

function TermsPage() {
    return (
        <LegalPage title='Terms of service'>
            <p>
                Foodie Planner is a free hobby project by BarnOwl Studio, the name {OWNER} uses for hobby projects. These terms
                apply when you use the website.
            </p>

            <h2 className='heading'>Allergies: always check the ingredients</h2>
            <p>
                <strong>Don't rely on Foodie Planner alone if you have an allergy or follow a medical diet.</strong> We leave out
                recipes that don't fit as well as we can, but the information can be wrong or incomplete. Always check the
                ingredients of the recipe and the label of every product yourself.
            </p>

            <h2 className='heading'>Recipes</h2>
            <p>
                The recipes, photos and nutrition facts come from <a href='https://spoonacular.com/food-api' target='_blank' rel='noopener noreferrer'>Spoonacular</a> and
                belong to their makers. We don't check them, and amounts in your shopping list are rounded. Nutrition facts
                are estimates, not medical advice.
            </p>

            <h2 className='heading'>Your account</h2>
            <ul>
                <li>You have to be 16 or older.</li>
                <li>Use your own email address, and keep your password to yourself.</li>
                <li>Don't try to break the website, get into other accounts or copy the recipes automatically.</li>
                <li>We can close an account that breaks these rules. You can delete your account in your settings at any time.</li>
            </ul>
            <p>Our <Link to='/privacy'>privacy policy</Link> explains what we do with your data.</p>

            <h2 className='heading'>What you can expect from us</h2>
            <p>
                We do our best to keep the website working, but it can be offline, change or stop. We tell you in advance if we
                stop for good. Because the website is free, we are only responsible for damage as far as the law requires.
                These terms never take away rights that the law gives you.
            </p>

            <h2 className='heading'>Changes and questions</h2>
            <p>
                If we change these terms, you find the new version here. Dutch law applies. Questions? Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
        </LegalPage>
    )
}

export default TermsPage
