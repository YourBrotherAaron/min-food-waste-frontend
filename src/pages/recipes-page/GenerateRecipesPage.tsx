import { useState } from 'react'
import { Link } from 'react-router-dom'
import { isAxiosError } from 'axios'

import { useRecipes, useFetchSearchRecipes } from "../../@hooks/useRecipes";
import { useTaste } from '../../@hooks/useTaste';
import { isTasteEmpty } from '../../@types/taste';

import RecipeCard from './RecipeCard';
import SearchBar from '../../components/search-bar/SearchBar';
import SelectedRecipesPanel from '../../components/selected-recipes-panel/SelectedRecipesPanel';

import './RecipesPage.scss'

// Fills whole rows of 4, 3 and 2: the columns in RecipesPage.scss
const PAGE_SIZE = 12;

const errorMessage = (error: Error) =>
  isAxiosError(error) && error.response?.status === 429
    ? "You've asked for a lot of recipes. Please try again in a few minutes."
    : "We couldn't load the recipes. Please try again later.";

function GenerateRecipesPage() {
  const [searchParam, setSearchParam] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const { data: taste } = useTaste();
  const regularQuery = useRecipes();
  const searchQuery = useFetchSearchRecipes(searchParam);

  const { data: recipes = [], isLoading, isError, error } = searchParam !== "" ? searchQuery : regularQuery;

  function handleSearch(name: string) {
    setSearchParam(name.trim());
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="recipes-page">
      <SearchBar
        onSearch={handleSearch}
      />

      {taste && isTasteEmpty(taste) && (
        <p className="recipes-notice">
          These are popular recipes. <Link to="/taste">Tell us what you like</Link> to get your own list.
        </p>
      )}
      {taste && taste.intolerances.length > 0 && (
        <p className="recipes-notice">
          Allergies: recipes can have mistakes. Always check the ingredients.
        </p>
      )}

      <SelectedRecipesPanel />

      {isLoading && <div>Loading...</div>}
      {isError && <div role="alert">{errorMessage(error)}</div>}
      {!isLoading && !isError && recipes.length === 0 && <div>No recipes found.</div>}

      {!isLoading && !isError && (
        <>
          <div className="recipe-section">
            {recipes.slice(0, visibleCount).map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>

          {visibleCount < recipes.length && (
            <button
              className="button load-more-button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Load more
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default GenerateRecipesPage
