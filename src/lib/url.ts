// Every internal link goes through u() so it works under the GitHub Pages base path.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path = '/') => {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
};
