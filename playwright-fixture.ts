import { test as base, expect } from "@playwright/test";

// Re-export Playwright's test/expect so tests can import from a single place.
// You can extend `base` here in the future if you need custom fixtures.
export const test = base;
export { expect };
