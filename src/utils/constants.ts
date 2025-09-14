export const API = {
  BASE_URL: 'https://reqres.in/api',
  LOGIN_ENDPOINT: '/login',
  API_KEY: '',
  COUNTRY: 'us',
};

export const CACHE_KEYS = {
  JWT_TOKEN: 'jwt_token',
};

export const ERROR_MESSAGES = {
  FETCH_NEWS_FAILED: 'Failed to fetch news',
  LOGIN_FAILED: 'An error occurred during login.',
  LOGOUT_FAILED: 'An error occurred during logout.',
  ERROR: 'Validation Error',
  VALIDATION_EMAIL_REQUIRED: 'Email field is required.', // Added validation error for email
  VALIDATION_PASSWORD_REQUIRED: 'Password field is required.', // Added validation error for password
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login Successful',
  LOGOUT_SUCCESS: 'Logged out successfully',
};

export const PLACEHOLDERS = {
  EMAIL: 'Enter your email',
  PASSWORD: 'Enter your password',
};

export const BUTTON_TITLES = {
  LOGIN: 'Login',
  LOGOUT: 'Logout',
};
