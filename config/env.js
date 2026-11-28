// Central configuration. Override with environment variables (Jenkins / Docker / local shell).
module.exports = {
  // Build 2 = defects fixed (tests should pass). Build 1 = "https://adactinhotelapp.com/" (has known defects).
  // Keep the trailing slash: page objects use relative paths like 'index.php'.
  baseUrl: process.env.BASE_URL || 'https://adactinhotelapp.com/HotelAppBuild2/',
  apiBaseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  headless: process.env.HEADED === 'true' ? false : true,
  maxApiResponseMs: Number(process.env.MAX_API_RESPONSE_MS || 5000),
  // Register a free account on the site, then provide it via env vars (never commit real credentials).
  credentials: {
    username: process.env.ADACTIN_USER || '',
    password: process.env.ADACTIN_PASS || '',
  },
};
