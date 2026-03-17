import './Footer.css'

function footer() {
  return (
    <div className='footer'>
        <div className='footer-section'>
            <p className='footer-title heading'>Foodie planner</p>
            <p>Helping households discover recipes, plan meals, and reduce food waste in a simple and practical way.</p>
        </div>

        <div className='footer-section'>
            <p className='footer-title heading'>Contact</p>
            <ul>
                <li>contact@foodieplanner.net</li>
                <li>+31 6 12345678</li>
                <li>Rachelsmolen 1, 5612 MA, Eindhoven</li>
            </ul>
        </div>

        <div className='footer-section'>
            <p className='footer-title heading'>More</p>
            <ul>
                <li>Privacy policy</li>
                <li>Terms of service</li>
                <li>FAQ</li>
            </ul>
        </div>
    </div>
  )
}

export default footer