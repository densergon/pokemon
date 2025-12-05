import { Pokemon as PokemonInterface } from "@interfaces/pokemon";
import Image from "next/image";
import Link from "next/link";
import { capitalize } from "@utils/stringUtil";
import FavoriteButton from "@components/FavoriteButton";

interface PokemonCardProps {
    pokemon: PokemonInterface;
    pokemonData: {
        sprites: {
            front_default: string;
        };
    };
}

function PokemonCard({ pokemon, pokemonData }: PokemonCardProps) {
    return (
        <Link href={`/pokemon/${pokemon.name}`}>
            <div className="relative flex flex-col-reverse items-center gap-1 border-white border p-2 hover:shadow-md cursor-pointer hover:outline-white hover:translate-y-1 hover:outline rounded-md transition-all duration-300">
                <div className="absolute top-2 right-2 z-10">
                    <FavoriteButton pokemon={pokemon} size={24} />
                </div>
                <h1>{capitalize(pokemon.name)}</h1>
                <Image
                    src={pokemonData.sprites.front_default}
                    alt={pokemon.name}
                    width={100}
                    height={100}
                    loading="eager"
                />
            </div>
        </Link>
    );
}

export default PokemonCard;
