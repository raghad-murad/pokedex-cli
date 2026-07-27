import type { State } from "./state.js";

// Trims, lowercases, and splits the user input into words
export function cleanInput(input: string): string[] {
    return input
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word !== "");
}

// Starts the REPL (Read-Eval-Print Loop) interactive prompt
export function startREPL(state: State) {
    const rl = state.readline;

    rl.prompt();

    // Listen for user input line by line
    rl.on("line", async (line) => {
        // Parse the input string into command and arguments
        const words = cleanInput(line);

        // If the input was empty, prompt again
        if (words.length === 0) {
            rl.prompt();
            return;
        }

        const commandName = words[0];
        const args = words.slice(1);
        const command = state.commands[commandName];

        // Check if the command exists
        if (!command) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }

        // Execute the command callback and catch any errors
        try {
            await command.callback(state, ...args);
        } catch (err) {
            console.log((err as Error).message);
        }
        
        // Display the prompt for the next command
        rl.prompt();
    });
}