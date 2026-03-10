import RecipeContainer from './RecipeContainer'
import { useRecipes } from '../../hooks/useRecipes';

const RecipesSection = () => {
  const {data: recipeResponse, isLoading, isError, error } = useRecipes();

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
    </>
  );
};

export default RecipesSection;