import { getPokemon } from "@actions/pokemon";
import PokemonDetail from "@components/PokemonDetail";

export default async function PokemonPage({ params }: { params: Promise<{ name: string }> | { name: string } }) {
    const resolvedParams = await Promise.resolve(params);

    try {
        const pokemonData = await getPokemon(resolvedParams.name);
        return <PokemonDetail pokemonData={pokemonData} />;
    } catch (error) {
        return (
            <div className="p-5">
                <h1 className="text-2xl font-bold text-red-500">Pokemon no encontrado</h1>
                <p>El pokemon "{resolvedParams.name}" no existe.</p>
            </div>
        );
    }
}
