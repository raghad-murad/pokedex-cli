import { createInterface, type Interface } from "node:readline";
import { getCommands } from "./commands.js";
import { PokeAPI, type Pokemon } from "./pokeapi.js";

// Represents a CLI command structure
export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

// Represents the global application state
export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeapi: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
};

// Initializes and returns the initial state object
export function initState(): State {
  
    // Create readline interface for CLI user input
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    return {
        readline: rl,
        commands: getCommands(),
        pokeapi: new PokeAPI(1000 * 60 * 5), // Cache for 5 minutes
        nextLocationsURL: null,
        prevLocationsURL: null,
        pokedex: {},  
    };
}