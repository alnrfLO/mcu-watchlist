const modules = import.meta.glob("../assets/posters/*.jpg", {
  eager: true,
  import: "default",
});

const localPosterMap = new Map();
for (const [path, url] of Object.entries(modules)) {
  const filename = path.slice(path.lastIndexOf("/") + 1);
  const id = filename.slice(0, -4); // retire l'extension ".jpg"
  localPosterMap.set(id, url);
}

export function getLocalPosterUrl(id) {
  return localPosterMap.get(id);
}
