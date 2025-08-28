// Basic Jest config. We run tests in a single process (--runInBand) via package.json
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js']
};
