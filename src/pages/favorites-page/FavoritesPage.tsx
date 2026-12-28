import { useState } from "react";
import { Link } from "react-router-dom";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorites } from "../../@hooks/useFavorites";
import type { DetailedRecipeResponse } from "../../@types/recipe";
import RecipeCard from "../recipes-page/RecipeCard";
import SelectedRecipesPanel from "../../components/selected-recipes-panel/SelectedRecipesPanel";

import "../recipes-page/RecipesPage.scss";
import "./FavoritesPage.scss";

function FavoritesPage() {
    const { data: favorites, isFetching, isError, error } = useFavorites();
    const [snapshot, setSnapshot] = useState<DetailedRecipeResponse[] | null>(null);

    // Removed favourites stay on the page until you leave it, so a mistake is easy to undo.
    // Not while loading: the list from an earlier visit can miss new favourites.
    if (favorites && !isFetching && snapshot === null) {
        setSnapshot(favorites);
    }

    if (!snapshot && isError) return <div className="recipes-page">Error: {error.message}</div>;
    if (!snapshot) return <div className="recipes-page">Loading...</div>;
    if (snapshot.length === 0) return (
        <div className="favorites-empty">
            <MdFavoriteBorder className="favorites-empty__icon" />
            <p className="favorites-empty__title">No favourites yet</p>
            <p className="favorites-empty__subtitle">Browse recipes and tap the heart to save the ones you love</p>
            <Link className="button" to="/make-weekplan">Browse recipes</Link>
        </div>
    );

    return (
        <div className="recipes-page favorites-page">
            <SelectedRecipesPanel />

            <div className="recipe-section">
                {snapshot.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    );
}

export default FavoritesPage;
