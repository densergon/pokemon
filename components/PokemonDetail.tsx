import Image from "next/image";
import { capitalize } from "@utils/stringUtil";
import { PokemonType } from "@interfaces/pokemon";
import { Pokemon } from "@interfaces/pokemon";
import FavoriteButton from "./FavoriteButton";

interface PokemonDetailProps {
    pokemonData: {
        id: number;
        name: string;
        weight: number;
        types: PokemonType[];
        sprites: {
            front_default: string;
        };
    };
}

export default function PokemonDetail({ pokemonData }: PokemonDetailProps) {
    const pokemon: Pokemon = {
        name: pokemonData.name,
        url: `https://pokeapi.co/api/v2/pokemon/${pokemonData.name}`
    };

    return (
        <div className="p-5 space-y-4 w-full flex justify-center pt-[20vh]">
            <div className="border-white border-2 p-5 rounded-md">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold">{capitalize(pokemonData.name)}</h1>
                    <FavoriteButton
                        pokemon={pokemon}
                        size={24}
                        className="text-white"
                    />
                </div>
                <p># {pokemonData.id}</p>
                <p>Weight: {pokemonData.weight}</p>
                <p>Types: {pokemonData.types.map((type: PokemonType) => capitalize(type.type.name)).join(", ")}</p>
                <Image
                    src={pokemonData.sprites.front_default}
                    alt={pokemonData.name}
                    width={200}
                    height={200}
                    loading="eager"
                />
            </div>
        </div>
    );
}
