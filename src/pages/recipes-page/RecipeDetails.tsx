import type { ReactNode } from 'react'
import { MdOpenInNew, MdOutlinePeopleAlt, MdSchedule } from 'react-icons/md'

import type { RecipeBase } from '../../@types/recipe'
import RecipeImage from '../../components/recipe-image/RecipeImage'
import { formatMinutes } from '../../utils/formatMinutes'
import { dietLabels, recipeFacts } from '../../utils/recipeFacts'

import './RecipeDetails.scss'

type Props = {
    recipe: RecipeBase
    // The buttons to add and to save the recipe
    children: ReactNode
}

function RecipeDetails({ recipe, children }: Props) {
    const diets = dietLabels(recipe.diets)
    const facts = recipeFacts(recipe)
    // Favourites have ingredients with amounts, recipes from the search only names
    const names = (recipe.ingredients ?? []).map((ingredient) => typeof ingredient === 'string' ? ingredient : ingredient.name)
    const ingredients = [...new Set(names)]

    return (
        <div className='recipe-details'>
            <RecipeImage src={recipe.imageUrl} alt='' className='recipe-details__photo' />

            <div className='recipe-details__body'>
                <h2 className='recipe-details__title heading'>{recipe.title}</h2>

                <div className='recipe-details__meta'>
                    <span><MdSchedule aria-hidden /> {formatMinutes(recipe.readyInMinutes)}</span>
                    <span><MdOutlinePeopleAlt aria-hidden /> {recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}</span>
                </div>

                {diets.length > 0 && (
                    <ul className='recipe-details__diets' aria-label='Diets'>
                        {diets.map((diet) => <li key={diet}>{diet}</li>)}
                    </ul>
                )}

                {facts.length > 0 && (
                    <dl className='recipe-details__facts'>
                        {facts.map(({ label, value }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {ingredients.length > 0 && (
                    <div>
                        <h3 className='recipe-details__subtitle'>Ingredients</h3>
                        <ul className='recipe-details__ingredients'>
                            {ingredients.map((name) => <li key={name}>{name}</li>)}
                        </ul>
                    </div>
                )}

                <div className='recipe-details__actions'>
                    {children}
                    {recipe.sourceUrl && (
                        <a
                            className='button button--small button--outline'
                            href={recipe.sourceUrl}
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <MdOpenInNew aria-hidden />
                            {recipe.sourceName || 'Original recipe'}
                        </a>
                    )}
                </div>
            </div>
        </div>
    )
}

export default RecipeDetails
