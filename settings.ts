// Environment settings. Override with environment variables in CI or locally.
export const settings = {
  uiUrl: process.env.UI_URL ?? 'https://practicesoftwaretesting.com',
  apiUrl: process.env.API_URL ?? 'https://api.practicesoftwaretesting.com',
};
