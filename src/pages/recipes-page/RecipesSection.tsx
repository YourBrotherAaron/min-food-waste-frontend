import RecipeContainer from "./RecipeContainer";
import { useRecipes } from "../../@hooks/useRecipes";

type Props = {
  selectable?: boolean;
};

// TODO: Read up on how to use the provided data from Tanstack, because hasNexPage doesnt work currently
function RecipesSection({
  selectable = false,
}: Props) {
  const {
    data: recipeResponse,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useRecipes();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;
  if (!recipeResponse) return <div>No recipes found.</div>;

  const allRecipes = recipeResponse.pages.flatMap((page) => page.recipes);

  return (
    <>
      <div className="recipe-section">
        {allRecipes.map((recipe) => {
          return (
            <RecipeContainer
              key={recipe.id}
              recipe={recipe}
              selectable={selectable}
            />
          );
        })}
      </div>

      <button
        className="button load-more-button"
        onClick={() => fetchNextPage()}
        disabled={isFetchingNextPage || !hasNextPage}
      >
        {isFetchingNextPage ? "Loading..." : "Load more"}
      </button>
    </>
  );
}

export default RecipesSection;