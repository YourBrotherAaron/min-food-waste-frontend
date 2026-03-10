import RecipeContainer from './RecipeContainer'
import { useRecipes } from '../../hooks/useRecipes';
import { data } from 'react-router-dom';
import { useState } from 'react';

const RecipesSection = () => {
  const {
    data: recipeResponse,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useRecipes();

  if (isLoading) { return <div>Loading...</div>; }
  if (isError) { return <div>Error: {error.message}</div>; }
  if (!recipeResponse){ return <div>No recipes found.</div> }

  const allRecipes = recipeResponse.pages.flatMap((page) => page.recipes);

  return (
    <>
      <div className='recipe-section'>
        {allRecipes.map((recipe) => (
          <RecipeContainer key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {hasNextPage && (
        <button
          className='button load-more-button'
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading...' : 'Load more'}
        </button>
      )}
    </>
  );
};

export default RecipesSection;