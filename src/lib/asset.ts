// Image paths are stored as site-absolute strings in the data files, but the app
// is not always served from the domain root — GitHub Pages serves a project repo
// from /<repo>/. Vite exposes that prefix as BASE_URL (always trailing-slashed),
// so paths are rewritten here at render time rather than hardcoded per host.
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
