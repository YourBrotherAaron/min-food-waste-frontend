import { Link } from 'react-router-dom'

import { CONTACT_EMAIL } from '../../pages/legal-pages/owner'

import './Footer.scss'

function Footer() {
  return (
    <div className='footer'>
        <div className='footer-section'>
            <p className='footer-title heading'>Foodie planner</p>
            <p>Helping households discover recipes, plan meals, and reduce food waste in a simple and practical way.</p>
        </div>

        <div className='footer-section'>
            <p className='footer-title heading'>Contact</p>
            <ul className='footer-list'>
                <li>BarnOwl Studio</li>
                <li><a className='footer-link' href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
            </ul>
        </div>

        <div className='footer-section'>
            <p className='footer-title heading'>More</p>
            <ul className='footer-list'>
                <li><Link className='footer-link' to='/privacy'>Privacy policy</Link></li>
                <li><Link className='footer-link' to='/terms'>Terms of service</Link></li>
                <li>Recipes by <a className='footer-link' href='https://spoonacular.com/food-api' target='_blank' rel='noopener noreferrer'>spoonacular</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer