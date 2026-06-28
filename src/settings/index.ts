const apiTimeoutMs = parseInt(import.meta.env.VITE_API_TIMEOUT_MS ?? '');

const manageStringUrl = (s: string | undefined) => {
  if (s == null) {
    return s;
  }
  if (!s.endsWith('/')) {
    return s + '/';
  }
  return s;
};

export default {
  env: import.meta.env.NODE_ENV,
  apiBaseUrl: manageStringUrl(import.meta.env.VITE_BASE_URL_API),
  appBaseUrl: manageStringUrl(import.meta.env.VITE_BASE_URL),
  apiTimeoutMs: apiTimeoutMs > 0 ? apiTimeoutMs : undefined,
  loginUsername: import.meta.env.VITE_USERNAME,
  loginPassword: import.meta.env.VITE_PASSWORD,
};
