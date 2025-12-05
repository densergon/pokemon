import { Pokemon as PokemonInterface } from "@interfaces/pokemon";
import { getPokemon } from "@actions/pokemon";
import PokemonCard from "@components/PokemonCard";

async function Pokemon({ pokemon }: { pokemon: PokemonInterface }) {
    const pokemonData = await getPokemon(pokemon.name);
    return <PokemonCard pokemon={pokemon} pokemonData={pokemonData} />;
}

export default Pokemon;