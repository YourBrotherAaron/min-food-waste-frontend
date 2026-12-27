import { useState } from 'react'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { FiCheck, FiPlus } from 'react-icons/fi'
import { MdSchedule } from 'react-icons/md'

import type { RecipeBase } from '../../@types/recipe'
import { useAddFavorite, useRemoveFavorite } from '../../@hooks/useFavorites'
import { useWeekPlanStore } from '../../stores/weekPlanStore'
import Modal from '../../components/modal/Modal'
import RecipeImage from '../../components/recipe-image/RecipeImage'
import { formatMinutes } from '../../utils/formatMinutes'
import RecipeDetails from './RecipeDetails'

import './RecipeCard.scss'

type Props = {
    recipe: RecipeBase
    initialLiked?: boolean
    externalId?: number
}

function RecipeCard({ recipe, initialLiked = false, externalId }: Props) {
    const [liked, setLiked] = useState(initialLiked)
    const [detailsOpen, setDetailsOpen] = useState(false)
    const { mutate: addFavorite } = useAddFavorite()
    const { mutate: removeFavorite } = useRemoveFavorite()

    const { selectedRecipes, maxSelectableRecipes, addRecipe, removeRecipe } = useWeekPlanStore()
    const isSelected = selectedRecipes.some((r) => r.id === recipe.id)
    const isPlanFull = !isSelected && selectedRecipes.length >= maxSelectableRecipes

    function toggleLiked() {
        const favoriteId = externalId ?? recipe.id
        if (liked) removeFavorite(favoriteId)
        else addFavorite(favoriteId)
        setLiked(!liked)
    }

    const addButton = (
        <button
            type='button'
            className={`button button--small add-button ${isSelected ? 'button--outline add-button--added' : ''}`}
            aria-label={isSelected ? `Remove ${recipe.title} from your plan` : `Add ${recipe.title} to your plan`}
            aria-pressed={isSelected}
            disabled={isPlanFull}
            title={isPlanFull ? `Your plan has ${maxSelectableRecipes} recipes, which is the maximum` : undefined}
            onClick={() => isSelected ? removeRecipe(recipe.id) : addRecipe(recipe)}
        >
            {isSelected ? <FiCheck aria-hidden /> : <FiPlus aria-hidden />}
            <span className='add-button__text'>{isSelected ? 'Added' : 'Add'}</span>
        </button>
    )

    return (
        <>
            <article className={`recipe-card ${isSelected ? 'recipe-card--selected' : ''}`}>
                <button
                    type='button'
                    className='recipe-card__photo'
                    aria-label={`More about ${recipe.title}`}
                    onClick={() => setDetailsOpen(true)}
                >
                    <RecipeImage src={recipe.imageUrl} alt='' />
                </button>

                <button
                    type='button'
                    className={`recipe-card__heart ${liked ? 'recipe-card__heart--liked' : ''}`}
                    aria-label='Favourite'
                    aria-pressed={liked}
                    onClick={toggleLiked}
                >
                    {liked ? <FaHeart aria-hidden /> : <FaRegHeart aria-hidden />}
                </button>

                <div className='recipe-card__body'>
                    <h2 className='recipe-card__title heading'>{recipe.title}</h2>
                    <p className='recipe-card__meta'>
                        <span className='recipe-card__time'>
                            <MdSchedule aria-hidden /> {formatMinutes(recipe.readyInMinutes)}
                        </span>
                        <span>{recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}</span>
                        {recipe.sourceUrl && (
                            <a href={recipe.sourceUrl} target='_blank' rel='noopener noreferrer'>
                                {recipe.sourceName || 'Original recipe'}
                            </a>
                        )}
                    </p>
                    <div className='recipe-card__actions'>
                        <button
                            type='button'
                            className='button button--small button--outline recipe-card__details'
                            onClick={() => setDetailsOpen(true)}
                        >
                            Details
                        </button>
                        {addButton}
                    </div>
                </div>
            </article>

            {detailsOpen && (
                <Modal label={recipe.title} onClose={() => setDetailsOpen(false)}>
                    <RecipeDetails recipe={recipe}>
                        {addButton}
                        <button
                            type='button'
                            className='button button--small button--outline'
                            aria-pressed={liked}
                            onClick={toggleLiked}
                        >
                            {liked ? <FaHeart className='recipe-card__heart--liked' aria-hidden /> : <FaRegHeart aria-hidden />}
                            {liked ? 'Saved' : 'Save'}
                        </button>
                    </RecipeDetails>
                </Modal>
            )}
        </>
    )
}

export default RecipeCard
