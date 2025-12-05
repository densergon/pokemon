import { create } from 'zustand'
import { Pokemon } from '../interfaces/pokemon';
import { persist } from 'zustand/middleware'

type Store = {
    favorites: Pokemon[]
    setFavorites: (pokemon: Pokemon[]) => void,
    addFavorite: (pokemon: Pokemon) => void,
    removeFavorite: (pokemon: Pokemon) => void,
    isFavorite: (pokemon: Pokemon) => boolean
}

export const useStore = create<Store>()(
    persist(
        (set, get) => ({
            favorites: [],
            setFavorites: (pokemon: Pokemon[]) => set({ favorites: pokemon }),
            addFavorite: (pokemon: Pokemon) => set((state) => ({ favorites: [...state.favorites, pokemon] })),
            removeFavorite: (pokemon: Pokemon) => set((state) => ({ favorites: state.favorites.filter((p) => p.name !== pokemon.name) })),
            isFavorite: (pokemon: Pokemon) => get().favorites.some((p) => p.name === pokemon.name),
        }),
        {
            name: 'pokemon-favorites-storage',
        }
    )
)