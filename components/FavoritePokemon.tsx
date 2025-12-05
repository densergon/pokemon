"use client";

import { useEffect, useState } from "react";
import { Pokemon as PokemonInterface } from "@interfaces/pokemon";
import { getPokemon } from "@actions/pokemon";
import PokemonCard from "@components/PokemonCard";

interface FavoritePokemonProps {
    pokemon: PokemonInterface;
}

export default function FavoritePokemon({ pokemon }: FavoritePokemonProps) {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        getPokemon(pokemon.name)
            .then((res) => {
                if (isMounted) {
                    setData(res);
                    setLoading(false);
                }
            })
            .catch((err) => {
                console.error(err);
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [pokemon.name]);

    if (loading) {
        return (
            <div className="animate-pulse flex flex-col-reverse items-center gap-1 border-white border p-2 rounded-md h-[150px] w-full bg-gray-800/50">
                <div className="h-4 w-20 bg-gray-700 rounded mt-2"></div>
                <div className="h-24 w-24 bg-gray-700 rounded-full"></div>
            </div>
        );
    }

    if (!data) return null;

    return <PokemonCard pokemon={pokemon} pokemonData={data} />;
}
