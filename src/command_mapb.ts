import type { State } from "./state.js";

export async function commandMapb(state: State) {

    // Check if there is a previous page available
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }

    // Fetch the previous set of locations from the PokeAPI
    const locations = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    // Update the state with the new next and previous locations URLs
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    // Display the list of locations to the user
    for (const loc of locations.results) {
        console.log(loc.name);
    }
}