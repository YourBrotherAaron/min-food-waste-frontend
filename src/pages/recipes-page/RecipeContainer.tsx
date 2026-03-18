import { FaRegClock } from "react-icons/fa";

import { Link } from 'react-router-dom'

import type { RecipeResponse } from '../../@types/recipe';
import { useWeekPlanStore } from "../../stores/weekPlanStore";

import ReusableBlur from "../../components/reusable-blur/ReusableBlur";
import RecipeInfo from "./RecipePreview";

type props = {
    recipe: RecipeResponse;
    selectable?: boolean;
}

function RecipeContainer({ 
    recipe,
    selectable = false,
}: props) {
    const isSelected = useWeekPlanStore((state) => state.isSelected)
    const addRecipe = useWeekPlanStore((state) => state.addRecipe)
    const removeRecipe = useWeekPlanStore((state) => state.removeRecipe)

    function onToggleSelect() {
        if (isSelected(recipe.id)){
            removeRecipe(recipe.id);
        }
        else {
            addRecipe(recipe);
        }
    }

  return (
    <div className='recipe-container'>
        <img
            src={recipe.imageUrl}
            alt={`Picture of ${recipe.title}`}
            className='recipe-image'
        />

        <div className='recipe-info'>
            <ReusableBlur
                trigger={<Link to="#" className='link recipe-link recipe-title heading'>{recipe.title}</Link>}
                >
                    <RecipeInfo recipe={recipe}/>
            </ReusableBlur>
            
            <div className='cooking-info'>
                <div className='cooking-info-time'>
                    <FaRegClock/>
                    <p>{recipe.readyInMinutes}</p>
                </div>
                <p>{recipe.servings} servings</p>
            </div>
        </div>

        {selectable && (
            <button
                type="button"
                className={`recipe-selection-button ${isSelected(recipe.id) ? "remove" : "add"}`}
                onClick={onToggleSelect}
            >
                {isSelected(recipe.id) ? "remove" : "select"}
            </button>
        )}
    </div>
  )
}

export default RecipeContainer