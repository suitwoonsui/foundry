export const getApiUrl = (path: string): string => {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  if (typeof window !== 'undefined') {
    return `${window.location.origin}/${cleanPath}`;
  }

  const base =
    process.env.NEXT_PUBLIC_FOUNDRY_BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'http://localhost:3002';

  return `${base.replace(/\/$/, '')}/${cleanPath}`;
};

