import { FaRegClock, FaInfoCircle, FaRegHeart, FaHeart } from "react-icons/fa";
import { useState } from "react";

import type { RecipeBase } from '../../@types/recipe';
import { useWeekPlanStore } from "../../stores/weekPlanStore";

import ReusableBlur from "../../components/reusable-blur/ReusableBlur";
import RecipeInfo from "./RecipePreview";
import { useAddFavorite, useRemoveFavorite } from "../../@hooks/useFavorites";

type props = {
    recipe: RecipeBase;
    initialLiked?: boolean;
    externalId?: number;
}

function RecipeContainer({
    recipe,
    initialLiked = false,
    externalId,
}: props) {
    const [liked, setLiked] = useState(initialLiked);
    const addFavoritesMutation = useAddFavorite();
    const removeFavoriteMutation = useRemoveFavorite();

    const favoriteId = externalId ?? recipe.id;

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

    const handleClickLike = () => {
        if (liked) {
            removeFavoriteMutation.mutate(favoriteId)
            setLiked(false)
        }
        if (!liked) {
            addFavoritesMutation.mutate(favoriteId)
            setLiked(true)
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
            <span className='recipe-link recipe-title heading'>{recipe.title}</span>

            <div className="recipe-container__info-and-likes">
                <ReusableBlur trigger={<FaInfoCircle className="info-icon" />}>
                    <RecipeInfo recipe={recipe}/>
                </ReusableBlur>
                <button
                    type="button"
                    className={`heart-button ${liked ? "liked" : ""}`}
                    onClick={handleClickLike}
                >
                    {liked ? <FaHeart /> : <FaRegHeart />}
                </button>
            </div>

            <div className='cooking-info'>
                <div className='cooking-info-time'>
                    <FaRegClock/>
                    <p>{recipe.readyInMinutes}</p>
                </div>
                <p>{recipe.servings} servings</p>
            </div>
        </div>

        <button
            type="button"
            className={`recipe-selection-button ${isSelected(recipe.id) ? "remove" : "add"}`}
            onClick={onToggleSelect}
        >
            {isSelected(recipe.id) ? "remove" : "select"}
        </button>
    </div>
  )
}

export default RecipeContainer