import { useFavorites } from "../../@hooks/useFavorites";

function FavoritesPage() {
    const { data: favorites, isLoading, isError, error } = useFavorites();

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error: {error.message}</div>;
    if (!favorites || favorites.length === 0) return <div>No favorites yet.</div>;

    return (
        <div style={{ padding: "40px" }}>
            <h1>My Favorites</h1>
            <ul>
                {favorites.map((recipe) => (
                    <li key={recipe.id}>{recipe.title}</li>
                ))}
            </ul>
        </div>
    );
}

export default FavoritesPage;
