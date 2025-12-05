"use client";
import { getPokemon } from "@actions/pokemon";
import PokemonDetail from "@components/PokemonDetail";
import { useSearchParams } from "next/navigation";

export default async function PokemonPage({ params }: { params: Promise<{ name: string }> }) {
    const searchParams = useSearchParams();
    const name = searchParams.get("name") || "";

    try {
        const pokemonData = await getPokemon(name);
        return <PokemonDetail pokemonData={pokemonData} />;
    } catch (error) {
        return (
            <div className="p-5">
                <h1 className="text-2xl font-bold text-red-500">Pokemon no encontrado</h1>
                <p>El pokemon "{name}" no existe.</p>
            </div>
        );
    }
}
