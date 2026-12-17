import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  // Path to the Next.js app, to load next.config.ts and .env files in the test environment
  dir: "./",
});

// Custom Jest config, merged with what next/jest sets up
const config: Config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    // Matches the "@/*" path alias in tsconfig.json
    "^@/(.*)$": "<rootDir>/$1",
  },
};

// Exported this way so next/jest can load the Next.js config, which is async
export default createJestConfig(config);
