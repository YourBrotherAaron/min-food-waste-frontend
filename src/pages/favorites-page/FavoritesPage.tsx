import { useState } from "react";
import { Link } from "react-router-dom";
import { MdFavoriteBorder } from "react-icons/md";
import { useFavorites } from "../../@hooks/useFavorites";
import type { DetailedRecipeResponse } from "../../@types/recipe";
import RecipeContainer from "../recipes-page/RecipeContainer";
import SelectedRecipesPanel from "../../components/selected-recipes-panel/SelectedRecipesPanel";

import "../recipes-page/RecipesPage.scss";
import "./FavoritesPage.scss";

function FavoritesPage() {
    const { data: favorites, isLoading, isError, error } = useFavorites();
    const [snapshot, setSnapshot] = useState<DetailedRecipeResponse[] | null>(null);

    if (favorites && snapshot === null) {
        setSnapshot(favorites);
    }

    if (isLoading) return <div className="recipes-page">Loading...</div>;
    if (isError) return <div className="recipes-page">Error: {error.message}</div>;
    if (!snapshot || snapshot.length === 0) return (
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
                    <RecipeContainer
                        key={recipe.id}
                        recipe={recipe}
                        initialLiked={true}
                        externalId={recipe.externalId}
                    />
                ))}
            </div>
        </div>
    );
}

export default FavoritesPage;
