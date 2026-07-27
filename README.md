# Pokedex CLI

A command-line Pokedex REPL built with TypeScript and Node.js. Explore the Pokemon world, catch Pokemon, and build your own Pokedex — all from your terminal, powered by [PokeAPI](https://pokeapi.co/).

## Features

- Interactive REPL with a custom command registry
- Paginated exploration of location areas (`map` / `mapb`)
- Explore areas to find Pokemon (`explore`)
- Catch Pokemon with difficulty based on their base experience (`catch`)
- Inspect caught Pokemon's stats and types (`inspect`)
- In-memory caching layer with automatic expiration for fast repeated requests
- Unit tested with Vitest

## Commands

| Command | Description |
|---|---|
| `help` | Displays a help message |
| `map` | Displays the next 20 location areas |
| `mapb` | Displays the previous 20 location areas |
| `explore <area>` | Lists all Pokemon in a location area |
| `catch <pokemon>` | Attempts to catch a Pokemon |
| `inspect <pokemon>` | Shows details of a caught Pokemon |
| `pokedex` | Lists all caught Pokemon |
| `exit` | Exit the Pokedex |

## Getting Started

Requires Node.js v22.15.0 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev
```

## Running Tests

```bash
npm run test
```

## Tech Stack

- TypeScript
- Node.js (readline, fetch)
- Vitest