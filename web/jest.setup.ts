import "@testing-library/jest-dom";

// Tests never talk to Sanity, but modules that build image URLs read these at
// import (sanity/env.ts). The Next test environment skips .env.local on
// purpose, so set fixed placeholders: tests don't depend on local or CI config.
process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ??= "test-project";
process.env.NEXT_PUBLIC_SANITY_DATASET ??= "test";
