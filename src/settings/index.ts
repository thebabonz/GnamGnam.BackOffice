const apiTimeoutMs = parseInt(process.env.REACT_APP_API_TIMEOUT_MS ?? '');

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
  env: process.env.NODE_ENV,
  baseUrl: manageStringUrl(process.env.REACT_APP_BASE_URL_API),
  appBaseUrl: manageStringUrl(process.env.REACT_APP_BASE_URL),
  apiTimeoutMs: apiTimeoutMs > 0 ? apiTimeoutMs : undefined,
  loginUsername: process.env.REACT_APP_USERNAME,
  loginPassword: process.env.REACT_APP_PASSWORD,
};
