import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

// Run concurrent tests with different cache intervals
test.concurrent.each([
    {
        key: "https://example.com",
        val: "testdata",
        interval: 500,
    },
    {
        key: "https://example.com/path",
        val: "moretestdata",
        interval: 1000,
    },
  ])("Test Caching $interval ms", async ({ key, val, interval }) => {
    // Initialize the cache with the given interval
    const cache = new Cache(interval);

    // Add item to cache and immediately verify it exists
    cache.add(key, val);
    const cached = cache.get(key);
    expect(cached).toBe(val);

    // Wait for the cache item to expire (double the interval time)
    await new Promise((resolve) => setTimeout(resolve, interval * 2));
        
    // Verify the item has been reaped/removed
    const reaped = cache.get(key);
    expect(reaped).toBe(undefined);

    // Stop the background cleanup interval to clean up test resources
    cache.stopReapLoop();
});