import React from 'react'

import { FaRegClock } from "react-icons/fa";
import { Link } from 'react-router-dom'
import type { RecipeResponse } from '../../@types/recipe';

type props = {
    recipe: RecipeResponse
}

function RecipeContainer({ recipe }: props) {
  return (
    <div className='recipe-container'>
        <img
            src={recipe.imageUrl}
            alt={`Picture of ${recipe.title}`}
            className='recipe-image'
        />

        <div className='recipe-info'>
            <Link to="#" className='link recipe-link recipe-title'>{recipe.title}</Link>
            <div className='cooking-info'>
                <div className='cooking-info-time'>
                    <FaRegClock/>
                    <p>{recipe.readyInMinutes}</p>
                </div>
                <p>{recipe.servings} servings</p>
            </div>
        </div>
    </div>
  )
}

export default RecipeContainer