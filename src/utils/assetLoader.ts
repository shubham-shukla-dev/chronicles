import type { ImageMetadata } from 'astro';

// Eagerly load all supported image formats at build time
const allProjectImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const allHobbyImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/{hobbies,sports}/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const allAchievementImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/achievements/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const allEducationImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/education/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const allProfileImages = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/profile/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

export interface LoadedImage {
  src: ImageMetadata;
  filename: string;
  alt: string;
}

function formatAltFromFilename(filename: string): string {
  const cleaned = filename
    .replace(/\.[^/.]+$/, '') // remove extension
    .replace(/^\d+[-_]?/, '') // remove leading sort prefix like "01-"
    .replace(/[-_]+/g, ' ') // dashes/underscores to spaces
    .trim();

  return cleaned || 'Chronicle visual';
}

export function getImagesByFolder(
  globMap: Record<string, { default: ImageMetadata }>,
  folderSegment: string
): LoadedImage[] {
  const prefix = `/${folderSegment}/`;
  return Object.entries(globMap)
    .filter(([path]) => path.includes(prefix))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const filename = path.split('/').pop() ?? '';
      return {
        src: mod.default,
        filename,
        alt: formatAltFromFilename(filename),
      };
    });
}

export function getProjectGallery(slug: string): LoadedImage[] {
  return getImagesByFolder(allProjectImages, `projects/${slug}`);
}

export function getProjectCover(slug: string): LoadedImage | undefined {
  const images = getProjectGallery(slug);
  return (
    images.find((img) => img.filename.toLowerCase().includes('cover')) ??
    images[0]
  );
}

export function getHobbyGallery(slug: string): LoadedImage[] {
  const hobbyImgs = getImagesByFolder(allHobbyImages, `hobbies/${slug}`);
  if (hobbyImgs.length > 0) return hobbyImgs;
  return getImagesByFolder(allHobbyImages, `sports/${slug}`);
}

export function getHobbyCover(slug: string): LoadedImage | undefined {
  const images = getHobbyGallery(slug);
  return (
    images.find((img) => img.filename.toLowerCase().includes('cover')) ??
    images[0]
  );
}

function findImageBySlugOrName(
  globMap: Record<string, { default: ImageMetadata }>,
  slug: string,
  imageName?: string
): LoadedImage | undefined {
  const entries = Object.entries(globMap);

  const matchByName = imageName
    ? entries.find(([path]) => {
        const filename = (path.split('/').pop() ?? '').toLowerCase();
        const target = imageName.toLowerCase();
        return filename === target || filename.startsWith(`${target}.`);
      })
    : undefined;

  const matchBySlug = entries.find(([path]) =>
    path.toLowerCase().includes(`/${slug.toLowerCase()}.`)
  );

  const match = matchByName ?? matchBySlug;
  if (!match) return undefined;

  const filename = match[0].split('/').pop() ?? '';
  return {
    src: match[1].default,
    filename,
    alt: formatAltFromFilename(filename),
  };
}

export function getAchievementImage(
  slug: string,
  imageName?: string
): LoadedImage | undefined {
  return findImageBySlugOrName(allAchievementImages, slug, imageName);
}

export function getEducationImage(
  slug: string,
  imageName?: string
): LoadedImage | undefined {
  return findImageBySlugOrName(allEducationImages, slug, imageName);
}

export function getHeroPortrait(): LoadedImage | undefined {
  const first = Object.entries(allProfileImages).sort(([a], [b]) =>
    a.localeCompare(b)
  )[0];
  if (!first) return undefined;
  const filename = first[0].split('/').pop() ?? '';
  return {
    src: first[1].default,
    filename,
    alt: 'Creator & Artist Portrait',
  };
}
