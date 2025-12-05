export interface Pokemon {
    name: string;
    url: string;
}

export interface PokemonType {
    type: {
        name: string;
    };
}

export interface Favoritos {
    favorites: Pokemon[];
}
