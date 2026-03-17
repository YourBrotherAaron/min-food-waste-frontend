import './Footer.css'

function footer() {
  return (
    <div className='footer'>
        <div className='footer-section'>
            <p className='footer-title'>Minimize food waste</p>
            <p>Helping households discover recipes, plan meals, and reduce food waste in a simple and practical way.</p>
        </div>

        <div className='footer-section'>
            <p className='footer-title'>Contact</p>
            <ul>
                <li>info@email.com</li>
                <li>+31 6 12 34 56 78</li>
                <li>Your mother's house</li>
            </ul>
        </div>

        <div className='footer-section'>
            <p className='footer-title'>More</p>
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