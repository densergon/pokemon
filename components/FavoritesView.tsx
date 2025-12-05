"use client";

import { useStore } from "@store/useGlobalStore";
import FavoritePokemon from "@components/FavoritePokemon";

export default function FavoritesView() {
    const { favorites } = useStore();

    if (favorites.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh]">
                <p className="text-xl text-gray-400">No favorites yet.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-4 py-5 px-10">
            {favorites.map((pokemon) => (
                <FavoritePokemon key={pokemon.name} pokemon={pokemon} />
            ))}
        </div>
    );
}
