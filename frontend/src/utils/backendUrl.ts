const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL as string | undefined;

function defaultBackendUrl(): string {
  if (typeof window === 'undefined') return 'http://localhost:9000';
  return `${window.location.protocol}//${window.location.hostname}:9000`;
}

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

export const BACKEND_URL = normalizeUrl(configuredBackendUrl || defaultBackendUrl());
export const WS_URL = BACKEND_URL.replace(/^http/, 'ws');
