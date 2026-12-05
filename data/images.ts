export const imageLicenses = ['unsplash', 'pexels', 'pixabay', 'cc0', 'public-domain', 'cc-by', 'cc-by-sa', 'own', 'permission', 'ai-generated'] as const;
export type ImageLicense = typeof imageLicenses[number];

export type ImageRecord = {
  file: string;
  destinationId?: string;
  alt: string;
  creator: string;
  license: ImageLicense;
  licenseUrl: string;
  sourceUrl: string;
  status: 'placeholder' | 'cleared';
  legacyLicence?: string;
  prompt?: string;
  illustrative?: boolean;
  generator?: string;
};
export const imageOverrides: Record<string, Partial<ImageRecord>> = {};

export const localFiles = [
  "kerala/alleppey-backwaters.jpg",
  "ladakh/pangong-tso-ladakh.jpg",
  "meghalaya/cherrapunji-waterfall.jpg",
] as const;

const slug = (file: string) => file.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();

imageOverrides["kerala-alleppey-backwaters"] = { destinationId: "alleppey", creator: "Mohsin Bin Latheef", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Alleppey_Backwaters.jpg", alt: "backwaters at Alleppey, Kerala", status: "cleared" };
imageOverrides["ladakh-pangong-tso-ladakh"] = { destinationId: "ladakh", creator: "Puroja", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Pangong_tso,_Ladakh.jpg", alt: "Pangong Tso lake in Ladakh", status: "cleared" };
imageOverrides["meghalaya-cherrapunji-waterfall"] = { destinationId: "cherrapunji", creator: "Sai Avinash", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Waterfall_at_Cherrapunjee.jpg", alt: "waterfall near Cherrapunji, Meghalaya", status: "cleared" };

export const images: Record<string, ImageRecord> = Object.fromEntries(localFiles.map((file) => [slug(file), {
  file: `/destination/${file}`,
  alt: `Unverified destination image: ${file.split('/')[0].replace(/-/g, ' ')}`,
  creator: '', license: 'permission', licenseUrl: '', sourceUrl: '', status: 'placeholder', ...imageOverrides[slug(file)],
}])) as Record<string, ImageRecord>;

export type ImageId = keyof typeof images;
export function getImage(id: ImageId): ImageRecord { return images[id]; }

export function formatLicense(license: ImageLicense | string, licenseUrl?: string): string {
  const versionMatch = licenseUrl?.match(/\/(\d+\.\d+)\/?(?:\?.*)?$/);
  const version = versionMatch?.[1];
  if (license === 'cc-by') return `CC BY ${version ?? '4.0'}`;
  if (license === 'cc-by-sa') return `CC BY-SA ${version ?? '4.0'}`;
  if (license === 'cc0') return `CC0 ${version ?? '1.0'}`;
  if (license === 'unsplash') return 'Unsplash';
  if (license === 'public-domain') return 'Public Domain';
  if (license === 'ai-generated') return 'AI-generated (illustrative)';
  if (licenseUrl && version) {
    return `${license.toUpperCase().replace(/-/g, ' ')} ${version}`;
  }
  return license.toUpperCase().replace(/-/g, ' ');
}
