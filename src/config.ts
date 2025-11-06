// Centralized env config supporting Vite and CRA prefixes
// Vite exposes variables via import.meta.env; envPrefix is configured to allow VITE_ and REACT_APP_
const env = (typeof import.meta !== 'undefined' ? (import.meta as any)?.env ?? {} : {});

export const BASE_URL: string =
  env?.VITE_BASE_URL ||
  env?.REACT_APP_BASE_URL ||
  'http://localhost:3000';

export const API_BASE: string = `${BASE_URL}/api`;

