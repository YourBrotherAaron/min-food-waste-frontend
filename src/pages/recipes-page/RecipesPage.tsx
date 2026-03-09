import React from 'react'

import SearchBar from '../../components/search-bar/SearchBar'
import RecipesSection from './RecipesSection'

import './RecipesPage.css'

type Props = {}

function RecipesPage({}: Props) {
  return (
    <div className='recipes-page'>
      <SearchBar/>
      <RecipesSection/>
    </div>
  )
}

export default RecipesPage