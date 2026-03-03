import React from 'react'

import SearchBar from '../../components/search-bar/SearchBar'

import './RecipesPage.css'

type Props = {}

function RecipesPage({}: Props) {
  return (
    <div className='recipes-page'>
      <SearchBar/>
    </div>
  )
}

export default RecipesPage