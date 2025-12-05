"use client";

import { Star1 } from "iconsax-reactjs";
import { useStore } from "@store/useGlobalStore";
import { Pokemon } from "@interfaces/pokemon";
import { useEffect, useState } from "react";

interface FavoriteButtonProps {
    pokemon: Pokemon;
    className?: string;
    size?: number;
}

export default function FavoriteButton({ pokemon, className = "", size = 24 }: FavoriteButtonProps) {
    const [isFav, setIsFav] = useState(false);
    const store = useStore();

    useEffect(() => {
        setIsFav(store.isFavorite(pokemon));

        const unsubscribe = useStore.subscribe((state) => {
            setIsFav(state.isFavorite(pokemon));
        });

        return unsubscribe;
    }, [pokemon, store]);

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isFav) {
            store.removeFavorite(pokemon);
            setIsFav(false);
        } else {
            store.addFavorite(pokemon);
            setIsFav(true);
        }
    };

    return (
        <button
            onClick={handleToggleFavorite}
            className={`hover:scale-110 transition-transform ${className}`}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        >
            <Star1
                size={size}
                color="currentColor"
                variant={isFav ? "Bold" : "Outline"}
            />
        </button>
    );
}
