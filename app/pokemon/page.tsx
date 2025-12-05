import { Pokemon as PokemonInterface } from "@interfaces/pokemon";
import Pokemon from "@components/Pokemon";
import { getPokemons } from "@actions/pokemon";
import Link from "next/link";
export default async function PokemonsPage() {
    const pokemons = await getPokemons();
    return (
        <div className="space-y-3 p-5">
            <div className="flex justify-between items-center px-10">
                <h1 className="text-2xl font-bold">Pokemons</h1>
                <Link href="/favorites" className="inline-block">
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors">
                        My Favorites
                    </button>
                </Link>
            </div>
            {
                pokemons.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-4 py-5 px-10">
                        {pokemons.map((pokemon: PokemonInterface) => (
                            <Pokemon key={pokemon.name} pokemon={pokemon} />
                        ))}
                    </div>
                )
            }
        </div>
    );
}
