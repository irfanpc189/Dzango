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
  "gujarat/kutch-maldhari-with-cattle-kutch-gujarat-148294956.jpg",
  "gujarat/kutch-rann-utsav-01-146641330.jpg",
  "gujarat/kutch-view-of-ran-of-kachchh-from-kala-dungar-kachchh-panoramio-54415824.jpg",
  "himachal-pradesh/spiti-valley-dhankar-gompa-14-gje-66655426.jpg",
  "himachal-pradesh/spiti-valley-key-monastery-spiti-valley-may-2016-49377169.jpg",
  "himachal-pradesh/spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827.jpg",
  "karnataka/hampi-hampi-hemakuta-hill-virupaksha-temple-130632953.jpg",
  "karnataka/hampi-hampi-india-lotus-mahal-95960667.jpg",
  "karnataka/hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690.jpg",
  "kerala/alleppey-backwaters.jpg",
  "ladakh/pangong-tso-ladakh.jpg",
  "meghalaya/cherrapunji-waterfall.jpg",
  "punjab/amritsar-golden-temple-amritsar-india-123532267.jpg",
  "punjab/amritsar-panorama-of-jallianwala-bagh-img-6348-50663447.jpg",
  "punjab/amritsar-photograph-of-the-golden-temple-at-night-amritsar-punjab-india-april-202-170975730.jpg",
  "rajasthan/jaipur-20191219-fort-amber-amer-jaipur-0955-9481-87589351.jpg",
  "rajasthan/jaipur-hawa-mahal-in-jaipur-india-140798068.jpg",
  "rajasthan/jaipur-water-palace-jaipur-62587209.jpg",
  "uttar-pradesh/varanasi-morning-aarti-at-assi-ghat-varanasi-1-146311170.jpg",
  "uttar-pradesh/varanasi-varanasi-2010-ghats3-14647377.jpg",
  "uttar-pradesh/varanasi-varanasi-munshi-ghat3-14647396.jpg",
] as const;

const slug = (file: string) => file.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();

imageOverrides["assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561"] = { destinationId: "kaziranga", creator: "Donvikro", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Indian_one-horned_rhinoceros_in_Kaziranga_National_Park.jpg", alt: "Greater Indian one-horned rhinoceros grazing in lush green grasslands and wetlands at Kaziranga National Park", status: "cleared" };
imageOverrides["assam-kaziranga-kaziranga-national-park-swamp-deer-169240229"] = { destinationId: "kaziranga", creator: "Donvikro", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kaziranga_National_Park_Swamp_Deer.jpg", alt: "Velvet-antlered barasingha swamp deer stag emerging through blooming water hyacinth in Kaziranga", status: "cleared" };
imageOverrides["assam-kaziranga-wild-water-buffalo-in-kaziranga-national-park-march-2025-by-tisha-mukher-163669565"] = { destinationId: "kaziranga", creator: "Tisha Mukherjee", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wild_water_buffalo_in_Kaziranga_National_Park_March_2025_by_Tisha_Mukherjee_07.jpg", alt: "Wild Asiatic water buffalo swimming through a Kaziranga wetland channel with wide swept-back horns", status: "cleared" };
imageOverrides["gujarat-kutch-maldhari-with-cattle-kutch-gujarat-148294956"] = { destinationId: "kutch", creator: "Drashokk", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Maldhari_with_cattle,_Kutch,_Gujarat.jpg", alt: "Maldhari pastoralist herding long-horned white Kankrej cattle through golden dust in the Kutch countryside", status: "cleared" };
imageOverrides["gujarat-kutch-rann-utsav-01-146641330"] = { destinationId: "kutch", creator: "Mekshaa", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rann_utsav_01.jpg", alt: "Evening visitors silhouetted across the pale salt flats of the White Rann of Kutch beneath a warm twilight sky", status: "cleared" };
imageOverrides["gujarat-kutch-view-of-ran-of-kachchh-from-kala-dungar-kachchh-panoramio-54415824"] = { destinationId: "kutch", creator: "Raman Patel", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:View_of_ran_of_Kachchh_from_Kala_Dungar,_Kachchh_-_panoramio.jpg", alt: "Panoramic view across desert scrub and expansive pale salt flats of the Great Rann of Kutch from Kala Dungar hills", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-dhankar-gompa-14-gje-66655426"] = { destinationId: "spiti-valley", creator: "Gerd Eichmann", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Dhankar_Gompa-14-gje.jpg", alt: "Dhankar Monastery perched on eroded cliff spires overlooking terraced fields and autumn trees in Spiti", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169"] = { destinationId: "spiti-valley", creator: "Rohit Sharma", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Key_Monastery,_Spiti_Valley_May_2016.jpg", alt: "Whitewashed tiers of Key Monastery clinging to a steep rocky spur above Spiti Valley under clear sky", status: "cleared" };
imageOverrides["himachal-pradesh-spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827"] = { destinationId: "spiti-valley", creator: "Timothy Gonsalves", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:NH505_Spiti_Kaza_Losar_Jun18_D72_7800.jpg", alt: "Braided Spiti River winding through barren Himalayan gorge and snow-capped ridges above Kaza", status: "cleared" };
imageOverrides["karnataka-hampi-hampi-hemakuta-hill-virupaksha-temple-130632953"] = { destinationId: "hampi", creator: "Ingo Mehling", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampi_-_Hemakuta_Hill,_Virupaksha_Temple.jpg", alt: "Carved stone pavilion on Hemakuta Hill framing Virupaksha Temple gopuram and boulder hills in Hampi, Karnataka", status: "cleared" };
imageOverrides["karnataka-hampi-hampi-india-lotus-mahal-95960667"] = { destinationId: "hampi", creator: "Vyacheslav Argenberg", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hampi,_India,_Lotus_Mahal.jpg", alt: "Two-storey Lotus Mahal pavilion inside the Zenana Enclosure framed by garden lawns and trees in Hampi", status: "cleared" };
imageOverrides["karnataka-hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690"] = { destinationId: "hampi", creator: "Rupeshsarkar", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Vittala_Temple_-_Garuda_Stone_Chariot_-_Rupesh_Sarkar_-_24.jpg", alt: "Carved granite Garuda Stone Chariot inside the Vittala Temple complex backed by Hampi boulders", status: "cleared" };
imageOverrides["kerala-alleppey-backwaters"] = { destinationId: "alleppey", creator: "Mohsin Bin Latheef", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Alleppey_Backwaters.jpg", alt: "backwaters at Alleppey, Kerala", status: "cleared" };
imageOverrides["ladakh-pangong-tso-ladakh"] = { destinationId: "ladakh", creator: "Puroja", license: "cc-by", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Pangong_tso,_Ladakh.jpg", alt: "Pangong Tso lake in Ladakh", status: "cleared" };
imageOverrides["meghalaya-cherrapunji-waterfall"] = { destinationId: "cherrapunji", creator: "Sai Avinash", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Waterfall_at_Cherrapunjee.jpg", alt: "waterfall near Cherrapunji, Meghalaya", status: "cleared" };
imageOverrides["punjab-amritsar-golden-temple-amritsar-india-123532267"] = { destinationId: "amritsar", creator: "Wingedtree", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Golden_Temple_-_Amritsar_India.jpg", alt: "Gilded sanctum of Harmandir Sahib and the Ramgarhia Bunga watchtowers in warm morning light across the Amrit Sarovar in Amritsar", status: "cleared" };
imageOverrides["punjab-amritsar-panorama-of-jallianwala-bagh-img-6348-50663447"] = { destinationId: "amritsar", creator: "Bijay chaurasia", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Panorama_of_Jallianwala_Bagh-IMG_6348.jpg", alt: "Flame-shaped red sandstone monument rising inside the historic memorial garden of Jallianwala Bagh in Amritsar", status: "cleared" };
imageOverrides["punjab-amritsar-photograph-of-the-golden-temple-at-night-amritsar-punjab-india-april-202-170975730"] = { destinationId: "amritsar", creator: "MaplesyrupSushi", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Photograph_of_the_Golden_Temple_at-night,_Amritsar,_Punjab,_India,_April_2023.jpg", alt: "Illuminated Golden Temple reflected in the tranquil waters of the Amrit Sarovar pool at night in Amritsar", status: "cleared" };
imageOverrides["rajasthan-jaipur-20191219-fort-amber-amer-jaipur-0955-9481-87589351"] = { destinationId: "jaipur", creator: "Jakub Hałun", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:20191219_Fort_Amber,_Amer,_Jaipur_0955_9481.jpg", alt: "Amber Fort ramparts and hillside palaces mirrored in Maotha Lake beneath Jaigarh Fort on the ridge in Jaipur", status: "cleared" };
imageOverrides["rajasthan-jaipur-hawa-mahal-in-jaipur-india-140798068"] = { destinationId: "jaipur", creator: "Wander-earth", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Hawa_Mahal_in_Jaipur_India.jpg", alt: "Honeycombed five-storey red sandstone facade and jharokha lattice windows of Hawa Mahal rising into clear sky in Jaipur", status: "cleared" };
imageOverrides["rajasthan-jaipur-water-palace-jaipur-62587209"] = { destinationId: "jaipur", creator: "Dey.sandip", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Water_Palace,_Jaipur.jpg", alt: "Silhouetted flock of birds flying above Jal Mahal and flanking pavilions across calm golden waters of Man Sagar Lake in Jaipur", status: "cleared" };
imageOverrides["uttar-pradesh-varanasi-morning-aarti-at-assi-ghat-varanasi-1-146311170"] = { destinationId: "varanasi", creator: "Rangan Datta Wiki", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Morning_Aarti_at_Assi_Ghat,_Varanasi_1.jpg", alt: "Priests raising smoking brass oil lamps in synchronized morning aarti ritual at Assi Ghat in Varanasi", status: "cleared" };
imageOverrides["uttar-pradesh-varanasi-varanasi-2010-ghats3-14647377"] = { destinationId: "varanasi", creator: "Marcin Białek", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Varanasi_2010_ghats3.jpg", alt: "Morning mist over sandstone ghats and wooden rowboats along the Ganges at Prabhu Ghat in Varanasi", status: "cleared" };
imageOverrides["uttar-pradesh-varanasi-varanasi-munshi-ghat3-14647396"] = { destinationId: "varanasi", creator: "Marcin Białek", license: "cc-by-sa", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Varanasi_Munshi_Ghat3.jpg", alt: "Darbhanga Palace towers and stepped sandstone waterfront at Munshi Ghat seen from the Ganges in Varanasi", status: "cleared" };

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
