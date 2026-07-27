import type { State } from "./state.js";

export async function commandExit(state: State) {
    console.log("Closing the Pokedex... Goodbye!");

    // Close the input stream
    state.readline.close();

    // Exit the program successfully
    process.exit(0);
}