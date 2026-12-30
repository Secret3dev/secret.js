/** @type {import('ts-jest/dist/types').InitialOptionsTsJest} */

module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testTimeout: 30_000,
  verbose: true,
  modulePathIgnorePatterns: ["dist", "scripts"],
  testMatch: [
    "<rootDir>/test/v2_modules.test.ts",
    "<rootDir>/test/compat_v1.test.ts",
    "<rootDir>/test/security_crypto.test.ts",
    "<rootDir>/test/trinity_a.compat.test.ts",
    "<rootDir>/packages/zone-sdk/test/**/*.test.ts",
  ],
};
