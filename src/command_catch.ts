import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {

    // Get the Pokemon name from arguments
    const pokemonName = args[0];

    // If no Pokemon name is provided, show usage instructions
    if (!pokemonName) {
        console.log("Usage: catch <pokemon_name>");
        return;
    }

    // Simulate the catching process
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    // Fetch the Pokemon data from the PokeAPI
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

    // Calculate catch success based on base experience
    const catchChance = Math.random() * 400;

    // High base experience makes the Pokemon harder to catch
    if (catchChance > pokemon.base_experience) {
        console.log(`${pokemonName} was caught!`);
        console.log("You may now inspect it with the inspect command.");

        // Save caught Pokémon to the Pokédex
        state.pokedex[pokemon.name] = pokemon;
    } else {
        console.log(`${pokemonName} escaped!`);
    }
}