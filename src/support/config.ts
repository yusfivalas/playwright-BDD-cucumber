export const config = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  defaultPassword: process.env.DEFAULT_PASSWORD ?? 'secret_sauce',
  headless: process.env.HEADLESS !== 'false',
  defaultTimeoutMs: 30_000,
  slowTimeoutMs: 60_000,
};
