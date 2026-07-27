// Represents a single cached item with its creation timestamp and value
export type CacheEntry<T> = {
    createdAt: number;
    val: T;
};

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;

    // Initializes the cache with a cleanup interval in milliseconds
    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    // Adds a value to the cache with the current timestamp
    add<T>(key: string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val,
        });
    }

    // Retrieves an item from the cache if it exists
    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key);
        if (entry === undefined) {
            return undefined;
        }
        return entry.val;
    }

    // Removes entries that are older than the interval duration
    #reap() {
        const cutoff = Date.now() - this.#interval;
        for (const [key, entry] of this.#cache) {
            if (entry.createdAt < cutoff) {
               this.#cache.delete(key);
            }
        }
    }

    // Starts the background cleanup loop
    #startReapLoop() {
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }

    // Stops the background cleanup loop to clean up resources
    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}