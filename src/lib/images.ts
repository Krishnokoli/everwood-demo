import type { ImageMetadata } from 'astro';

/** All project photos, keyed by file name (e.g. "wide-pine-bedroom.jpg"). */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.{jpg,jpeg,png,gif}', {
  eager: true,
});

const byName: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(files)) {
  byName[path.split('/').pop()!] = mod.default;
}

export function img(name: string): ImageMetadata {
  const found = byName[name];
  if (!found) throw new Error(`Image not found in src/assets/images: ${name}`);
  return found;
}
