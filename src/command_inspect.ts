import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {

    // Get the Pokemon name from arguments
    const pokemonName = args[0];

    // If no Pokemon name is provided, show usage instructions
    if (!pokemonName) {
        console.log("Usage: inspect <pokemon_name>");
        return;
    }

    // Check if the Pokemon exists in the user's Pokedex
    const pokemon = state.pokedex[pokemonName];
    if (!pokemon) {
        console.log("you have not caught that pokemon");
        return;
    }

    // Display basic Pokemon info
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    // Print all stats
    console.log("Stats:");
    for (const s of pokemon.stats) {
        console.log(`  -${s.stat.name}: ${s.base_stat}`);
    }

    // Print all types
    console.log("Types:");
    for (const t of pokemon.types) {
        console.log(`  - ${t.type.name}`);
    }
}