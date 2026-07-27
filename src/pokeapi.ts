import { Cache } from "./pokecache.js";

export class PokeAPI {

    // Base URL for the PokeAPI
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    // Initializes the PokeAPI instance with a cache interval
    constructor(cacheInterval: number) {
        this.cache = new Cache(cacheInterval);
    }

    // Fetches a list of location areas from the PokeAPI, optionally using a specific page URL
    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {

      // Determine the URL to fetch from, either the provided page URL or the default location area endpoint
      const url = pageURL || `${PokeAPI.baseURL}/location-area`;

      // Check if the data is already cached
      const cached = this.cache.get<ShallowLocations>(url);
      if (cached) {
          return cached;
      }

      // Fetch the data from the PokeAPI
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error(`Failed to fetch locations: ${response.status}`);
      }

      // Parse the response as JSON and cache the result
      const data: ShallowLocations = await response.json();
      this.cache.add(url, data);
      return data;
    }

    // Fetches detailed information about a specific location area from the PokeAPI
    async fetchLocation(locationName: string): Promise<Location> {

      // Construct the URL for the specific location area
      const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

      // Check if the data is already cached
      const cached = this.cache.get<Location>(url);
      if (cached) {
          return cached;
      }

      // Fetch the data from the PokeAPI
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error(`Failed to fetch location: ${response.status}`);
      }

      // Parse the response as JSON and cache the result
      const data: Location = await response.json();
      this.cache.add(url, data);
      return data;
    }

    // Fetches detailed information about a specific Pokemon from the PokeAPI
    async fetchPokemon(pokemonName: string): Promise<Pokemon> {

      // Construct the URL for the specific Pokemon
      const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

      // Check if the data is already cached
      const cached = this.cache.get<Pokemon>(url);
      if (cached) {
          return cached;
      }

      // Fetch the data from the PokeAPI
      const response = await fetch(url);
      if (!response.ok) {
          throw new Error(`Failed to fetch pokemon: ${response.status}`);
      }

      // Parse the response as JSON and cache the result
      const data: Pokemon = await response.json();
      this.cache.add(url, data);
      return data;
    }

}

// Represents a paginated list of location areas
export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: {
        name: string;
        url: string;
    }[];
};

// Represents detailed data for a specific location area
export type Location = {
    id: number;
    name: string;
    pokemon_encounters: {
        pokemon: {
            name: string;
            url: string;
        };
    }[];
};

// Represents detailed data for a single Pokemon
export type Pokemon = {
    id: number;
    name: string;
    base_experience: number;
    height: number;
    weight: number;
    stats: {
        base_stat: number;
        stat: {
            name: string;
        };
    }[];
    types: {
        type: {
            name: string;
        };
    }[];
};