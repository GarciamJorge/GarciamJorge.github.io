// Turns "images/photo.webp" into a path that works on GitHub Pages,
// whether the site lives at the domain root or under /repo-name/.
export function asset(path) {
  if (!path || /^https?:\/\//.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
