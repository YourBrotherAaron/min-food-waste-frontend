import RecipeContainer from './RecipeContainer'
import { useRecipes } from '../../hooks/useRecipes';
import { data } from 'react-router-dom';
import { useState } from 'react';

const RecipesSection = () => {
  const [offset, setOffset] = useState(0);

  const {data: recipeResponse, isLoading, isError, error, isPending, isPlaceholderData  } = useRecipes(offset);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  if (!recipeResponse){
    return <div>No recipes found.</div>
  }

  return (
    <>
      <div className='recipe-section'>
        {recipeResponse.recipes.map((recipe) => (
        <RecipeContainer key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {recipeResponse.hasMore &&(
        <button 
          className='button load-more-button'
          onClick={() => setOffset((old) => Math.max(old + recipeResponse.pageSize, 0))}
          disabled={isPlaceholderData || !recipeResponse?.hasMore}
        >Load more</button>
      )}
    </>
  );
};

export default RecipesSection;