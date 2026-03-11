import SearchBar from '../../components/search-bar/SearchBar'
import RecipesSection from './RecipesSection'

import './RecipesPage.css'

function RecipesPage() {
  return (
    <div className='recipes-page'>
      <SearchBar/>
      <RecipesSection/>
    </div>
  )
}

export default RecipesPage