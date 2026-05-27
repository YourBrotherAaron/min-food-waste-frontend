import { useEffect, useRef, useState } from "react";
import { useFavorites } from "../../@hooks/useFavorites";
import type { DetailedRecipeResponse } from "../../@types/recipe";
import RecipeContainer from "../recipes-page/RecipeContainer";
import SelectedRecipesPanel from "../../components/selected-recipes-panel/SelectedRecipesPanel";

import "../recipes-page/RecipesPage.scss";

function FavoritesPage() {
    const { data: favorites, isLoading, isError, error } = useFavorites();
    const [snapshot, setSnapshot] = useState<DetailedRecipeResponse[] | null>(null);
    const snapshotTaken = useRef(false);

    useEffect(() => {
        if (favorites && !snapshotTaken.current) {
            setSnapshot(favorites);
            snapshotTaken.current = true;
        }
    }, [favorites]);

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;
    if (!snapshot || snapshot.length === 0) return <div>No favorites yet.</div>;

    return (
        <div className="recipes-page">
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
