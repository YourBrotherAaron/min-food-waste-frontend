import { FaRegClock } from "react-icons/fa";
import { Link } from 'react-router-dom'
import type { RecipeResponse } from '../../@types/recipe';
import ReusableBlur from "../../components/reusable-blur/ReusableBlur";
import RecipeInfo from "./RecipePreview";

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
            <ReusableBlur
                trigger={<Link to="#" className='link recipe-link recipe-title'>{recipe.title}</Link>}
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
    </div>
  )
}

export default RecipeContainer