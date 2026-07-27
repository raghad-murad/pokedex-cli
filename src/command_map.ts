import type { State } from "./state.js";

export async function commandMap(state: State) {

    // Fetch the next set of locations from the PokeAPI
    const locations = await state.pokeapi.fetchLocations(
        state.nextLocationsURL ?? undefined,
    );

    // Update the state with the new next and previous locations URLs
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;

    // Display the list of locations to the user
    for (const loc of locations.results) {
        console.log(loc.name);
    }
}