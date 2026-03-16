import RecipeContainer from "./RecipeContainer";
import { useRecipes } from "../../hooks/useRecipes";
import type { RecipeResponse } from "../../@types/recipe";

type Props = {
  selectable?: boolean;
  selectedRecipeIds?: number[];
  onToggleSelect?: (recipe: RecipeResponse) => void;
  maxSelected?: number;
};

function RecipesSection({
  selectable = false,
  selectedRecipeIds = [],
  onToggleSelect,
  maxSelected = 7,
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
          const isSelected = selectedRecipeIds.includes(recipe.id);
          const disableSelection =
            selectable &&
            !isSelected &&
            selectedRecipeIds.length >= maxSelected;

          return (
            <RecipeContainer
              key={recipe.id}
              recipe={recipe}
              selectable={selectable}
              isSelected={isSelected}
              onToggleSelect={onToggleSelect}
              disableSelection={disableSelection}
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