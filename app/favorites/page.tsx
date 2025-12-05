import FavoritesView from "@components/FavoritesView";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "My Favorites",
    description: "List of my favorite pokemons",
};

function Favorites() {
    return (
        <div className="space-y-3 p-5">
            <h1 className="text-2xl font-bold">Favorites</h1>
            <FavoritesView />
        </div>
    )
}
export default Favorites;