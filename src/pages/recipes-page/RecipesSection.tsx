import RecipeContainer from './RecipeContainer'
import { useRecipes } from '../../hooks/useRecipes';

const RecipesSection = () => {
  const {
    data: recipeResponse,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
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
      
      <button
        className='button load-more-button'
        onClick={() => fetchNextPage()}
        disabled={isFetchingNextPage || !hasNextPage}
      >
        {isFetchingNextPage ? 'Loading...' : 'Load more'}
      </button>
    </>
  );
};

export default RecipesSection;