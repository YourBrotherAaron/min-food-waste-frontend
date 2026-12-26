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
                <li>contact@foodieplanner.net</li>
                <li>+31 6 12345678</li>
                <li>Rachelsmolen 1, 5612 MA, Eindhoven</li>
            </ul>
        </div>

        <div className='footer-section'>
            <p className='footer-title heading'>More</p>
            <ul className='footer-list'>
                <li>Privacy policy</li>
                <li>Terms of service</li>
                <li>FAQ</li>
                <li>Recipes by <a className='footer-link' href='https://spoonacular.com/food-api' target='_blank' rel='noopener noreferrer'>spoonacular</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Footer