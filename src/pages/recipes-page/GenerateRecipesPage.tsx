import { useState } from 'react'

import { useRecipes, useFetchSearchRecipes } from "../../@hooks/useRecipes";

import RecipeContainer from './RecipeContainer';
import SearchBar from '../../components/search-bar/SearchBar';
import SelectedRecipesPanel from '../../components/selected-recipes-panel/SelectedRecipesPanel';

import './RecipesPage.scss'

function GenerateRecipesPage() {
  const [searchParam, setSearchParam] = useState("");

  const regularQuery = useRecipes();
  const searchQuery = useFetchSearchRecipes(searchParam);

  const {
    data: recipeResponse,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = searchParam !== "" ? searchQuery : regularQuery;

  const allRecipes = recipeResponse?.pages.flatMap((page) => page.recipes) ?? [];

  return (
    <div className="recipes-page">
      <SearchBar
        onSearch={setSearchParam}
      />

      <SelectedRecipesPanel />

      {isLoading && <div>Loading...</div>}
      {isError && <div>Error: {error.message}</div>}
      {!isLoading && !isError && allRecipes.length === 0 && <div>No recipes found.</div>}

      {!isLoading && !isError && (
        <>
          <div className="recipe-section">
            {allRecipes.map((recipe) => (
              <RecipeContainer
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>

          <button
            className="button load-more-button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage || !hasNextPage}
          >
            {isFetchingNextPage ? "Loading..." : "Load more"}
          </button>
        </>
      )}
    </div>
  );
}

export default GenerateRecipesPage