import React, { useEffect, useState } from 'react'

import RecipeContainer from './RecipeContainer'
import { useQuery } from '@tanstack/react-query';

// Sources:
//https://react.dev/reference/react/useEffect#fetching-data-with-effects

const fetchRecipes = async () => {
    const response = await fetch('host:8080/api/recipes/load-recipes');
    const data = await response.json();
    return data;
}

const RecipesSection = () => {
    const { data, isLoading, isError } = useQuery('recipes', fetchRecipes);

    if (isLoading) {
        return <div>Loading...</div>
    }
    if (isError) {
        return <div>Error: Failed to fetch recipes</div>
    }

  return (
    <>
    </>
  )
}

// const recipe = {
//     id: 1,
//     title: "some recipe title that might be way too long for this container lol",
//     imageUrl: "https://img.spoonacular.com/recipes/715446-556x370.jpg",
//     readyInMinutes: 35,
//     servings: 2,
//     ingredients: ["Pasta", "Eggs", "Parmesan", "Bacon"]
// }

// function RecipesSection() {
//   return (
//     <div className='recipe-section'>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>

//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//         <RecipeContainer recipe={recipe}/>
//     </div>
//   )
// }

export default RecipesSection