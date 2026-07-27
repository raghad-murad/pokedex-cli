import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {

    // Get the location area name from arguments
    const locationName = args[0];

    // If no location name is provided, show usage instructions
    if (!locationName) {
        console.log("Usage: explore <location_area_name>");
        return;
    }

    console.log(`Exploring ${locationName}...`);
    
    // Fetch area location details from PokeAPI
    const location = await state.pokeapi.fetchLocation(locationName);

    // Print all Pokemon found in this area
    console.log("Found Pokemon:");
    for (const encounter of location.pokemon_encounters) {
        console.log(` - ${encounter.pokemon.name}`);
    }
}