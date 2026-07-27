import type { State } from "./state.js";

export async function commandPokedex(state: State) {
    
    // Get the names of all Pokemon in the user's Pokedex
    const names = Object.keys(state.pokedex);

    // If the Pokedex is empty, inform the user and return early
    if (names.length === 0) {
        console.log("Your Pokedex is empty. Go catch some Pokemon!");
        return;
    }

    // Display the names of all Pokemon in the user's Pokedex
    console.log("Your Pokedex:");
    for (const name of names) {
        console.log(` - ${name}`);
    }
}