import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

// Run tests for cleanInput with various input cases
describe.each([
    {
        input: "  hello  world  ",
        expected: ["hello", "world"],
    },
    {
        input: "Charmander Bulbasaur PIKACHU",
        expected: ["charmander", "bulbasaur", "pikachu"],
    },
    {
        input: "",
        expected: [],
    },
    {
        input: "   ",
        expected: [],
    },
    {
        input: "one",
        expected: ["one"],
    },
  ])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        // Process the input text
        const actual = cleanInput(input);

        // Verify the output length matches expected array
        expect(actual).toHaveLength(expected.length);
        
        // Check that each cleaned word matches the expected value
        for (const i in expected) {
          expect(actual[i]).toBe(expected[i]);
        }
    });
});