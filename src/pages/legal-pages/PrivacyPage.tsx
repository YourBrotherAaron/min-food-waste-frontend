import LegalPage from './LegalPage'
import { CONTACT_EMAIL, OWNER } from './owner'

function PrivacyPage() {
    const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>

    return (
        <LegalPage title='Privacy policy'>
            <p>
                Foodie Planner is a project by BarnOwl Studio, the name {OWNER} uses for hobby projects. {OWNER} is
                responsible for your personal data. Questions? Email {email}.
            </p>
            <p>In short: we only store what the website needs. We show no ads, don't follow you and don't sell your data.</p>

            <h2 className='heading'>What we store and why</h2>
            <table>
                <thead>
                    <tr>
                        <th scope='col'>Data</th>
                        <th scope='col'>What we use it for</th>
                        <th scope='col'>Legal reason</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope='row'>Name, email address and password</th>
                        <td>Your account. We can't read your password: we only store a scrambled version (a hash).</td>
                        <td>Needed for the service you ask for</td>
                    </tr>
                    <tr>
                        <th scope='row'>Login sessions</th>
                        <td>To keep you signed in, and to notice if someone else uses your login</td>
                        <td>Needed for the service you ask for</td>
                    </tr>
                    <tr>
                        <th scope='row'>Week plans, favourites and units</th>
                        <td>To show them again on your next visit</td>
                        <td>Needed for the service you ask for</td>
                    </tr>
                    <tr>
                        <th scope='row'>Cuisines, diet and ingredients you don't like</th>
                        <td>To pick recipes for you. You choose if you fill these in.</td>
                        <td>Needed for the service you ask for</td>
                    </tr>
                    <tr>
                        <th scope='row'>Allergies</th>
                        <td>To leave out recipes you can't eat. This says something about your health, so only fill it in if you want to.</td>
                        <td>Your permission</td>
                    </tr>
                    <tr>
                        <th scope='row'>IP address</th>
                        <td>To stop people who try many passwords, and to solve errors</td>
                        <td>Our interest in a safe website</td>
                    </tr>
                </tbody>
            </table>

            <h2 className='heading'>How long we keep it</h2>
            <ul>
                <li>Your account and everything in it: until you delete it in your settings.</li>
                <li>An email address that is never confirmed: about 7 days after our last email to it.</li>
                <li>Your login sessions (when you signed in and when that ends, not your location or device): at most 90 days after signing in, plus 14 days.</li>
                <li>Your IP address for limiting sign-in attempts: about an hour. In an error report: until the next update of the website.</li>
            </ul>

            <h2 className='heading'>Who else receives data</h2>
            <ul>
                <li><strong>Cloudflare</strong> protects the website. All traffic goes through it, including your IP address.</li>
                <li><strong>Resend</strong> sends our emails and receives your email address for that.</li>
                <li>
                    <strong>Spoonacular</strong> provides the recipes. It receives what you search for and what you like, including
                    your diet and allergies, but not your name or email address. The photos come straight from Spoonacular,
                    so it also sees your IP address.
                </li>
            </ul>
            <p>
                These companies can use data outside the European Union, for example in the United States. Cloudflare and
                Resend have to protect it under the standard rules of the European Commission.
            </p>

            <h2 className='heading' id='cookies'>Cookies</h2>
            <p>
                We only use what the website can't do without, so we don't ask for permission. There are no cookies for ads or
                statistics.
            </p>
            <ul>
                <li><strong>access_token</strong> and <strong>refresh_token</strong> keep you signed in, for 15 minutes and at most 14 days at a time.</li>
                <li><strong>auth-storage</strong> remembers your name, email address and units in your browser until you sign out.</li>
                <li><strong>week-plan-storage</strong> remembers which recipes you chose for a new week plan, until you make the plan.</li>
            </ul>

            <h2 className='heading'>Your rights</h2>
            <p>
                You can see and change most of your data in your settings, and delete your account there. You can also ask us for a copy of your data, to
                correct or delete it, or to stop using it. You can take back your permission for allergies at any time by
                    removing them in your settings. We then delete them right away.
            </p>
            <p>
                Email {email} and we answer within a month. Not happy with the answer? You can complain to the Dutch data
                protection authority, the <a href='https://www.autoriteitpersoonsgegevens.nl' target='_blank' rel='noopener noreferrer'>Autoriteit Persoonsgegevens</a>.
            </p>

            <h2 className='heading'>Changes</h2>
            <p>If we change this policy, you find the new version here. We tell you about important changes by email or on the website.</p>
        </LegalPage>
    )
}

export default PrivacyPage
