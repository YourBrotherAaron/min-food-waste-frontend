import React, { useEffect, useState } from 'react'

import RecipeContainer from './RecipeContainer'

// Sources:
//https://react.dev/reference/react/useEffect#fetching-data-with-effects

const recipe = {
    id: 1,
    title: "some recipe title that might be way too long for this container lol",
    imageUrl: "https://img.spoonacular.com/recipes/715446-556x370.jpg",
    readyInMinutes: 35,
    servings: 2,
    ingredients: ["Pasta", "Eggs", "Parmesan", "Bacon"]
}

function RecipesSection() {
  return (
    <div className='recipe-section'>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>

        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
        <RecipeContainer recipe={recipe}/>
    </div>
  )
}

export default RecipesSection