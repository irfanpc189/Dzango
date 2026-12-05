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
  "assam/kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561.jpg",
  "assam/kaziranga-kaziranga-national-park-swamp-deer-169240229.jpg",
  "assam/kaziranga-wild-water-buffalo-in-kaziranga-national-park-march-2025-by-tisha-mukher-163669565.jpg",
  "himachal-pradesh/spiti-valley-dhankar-gompa-14-gje-66655426.jpg",
  "himachal-pradesh/spiti-valley-key-monastery-spiti-valley-may-2016-49377169.jpg",
  "himachal-pradesh/spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827.jpg",
  "karnataka/hampi-hampi-hemakuta-hill-virupaksha-temple-130632953.jpg",
  "karnataka/hampi-hampi-india-lotus-mahal-95960667.jpg",
  "karnataka/hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690.jpg",
  "kerala/alleppey-backwaters.jpg",
  "ladakh/pangong-tso-ladakh.jpg",
  "meghalaya/cherrapunji-waterfall.jpg",
] as const;

const slug = (file: string) => file.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();

imageOverrides["assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561"] = { destinationId: "kaziranga", creator: "Donvikro", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_one-horned_rhinoceros_in_Kaziranga_National_Park.jpg", alt: "Greater Indian one-horned rhinoceros grazing in lush green grasslands and wetlands at Kaziranga National Park", status: "cleared" };
imageOverrides["assam-kaziranga-kaziranga-national-park-swamp-deer-169240229"] = { destinationId: "kaziranga", creator: "Donvikro", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kaziranga_National_Park_Swamp_Deer.jpg", alt: "Velvet-antlered barasingha swamp deer stag emerging through blooming water hyacinth in Kaziranga", status: "cleared" };
imageOverrides["assam-kaziranga-wild-water-buffalo-in-kaziranga-national-park-march-2025-by-tisha-mukher-163669565"] = { destinationId: "kaziranga", creator: "Tisha Mukherjee", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wild_water_buffalo_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_07.jpg", alt: "Wild Asiatic water buffalo swimming through a Kaziranga wetland channel with wide swept-back horns", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-dhankar-gompa-14-gje-66655426"] = { destinationId: "spiti-valley", creator: "Gerd Eichmann", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dhankar_Gompa-14-gje.jpg", alt: "Dhankar Monastery perched on eroded cliff spires overlooking terraced fields and autumn trees in Spiti", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169"] = { destinationId: "spiti-valley", creator: "Rohit Sharma", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Key_Monastery,_Spiti_Valley_May_2016.jpg", alt: "Whitewashed tiers of Key Monastery clinging to a steep rocky spur above Spiti Valley under clear sky", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827"] = { destinationId: "spiti-valley", creator: "Timothy Gonsalves", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:NH505_Spiti_Kaza_Losar_Jun18_D72_7800.jpg", alt: "Braided Spiti River winding through barren Himalayan gorge and snow-capped ridges above Kaza", status: "cleared" };
imageOverrides["karnataka-hampi-hampi-hemakuta-hill-virupaksha-temple-130632953"] = { destinationId: "hampi", creator: "Ingo Mehling", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampi_-_Hemakuta_Hill,_Virupaksha_Temple.jpg", alt: "Carved stone pavilion on Hemakuta Hill framing Virupaksha Temple gopuram and boulder hills in Hampi, Karnataka", status: "cleared" };
imageOverrides["karnataka-hampi-hampi-india-lotus-mahal-95960667"] = { destinationId: "hampi", creator: "Vyacheslav Argenberg", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampi,_India,_Lotus_Mahal.jpg", alt: "Two-storey Lotus Mahal pavilion inside the Zenana Enclosure framed by garden lawns and trees in Hampi", status: "cleared" };
imageOverrides["karnataka-hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690"] = { destinationId: "hampi", creator: "Rupeshsarkar", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vittala_Temple_-_Garuda_Stone_Chariot_-_Rupesh_Sarkar_-_24.jpg", alt: "Carved granite Garuda Stone Chariot inside the Vittala Temple complex backed by Hampi boulders", status: "cleared" };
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
