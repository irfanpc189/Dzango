import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · Uttar Pradesh Reorganisation Act, 2000 (Act No. 29)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Uttarakhand C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42566' },
  ukTourism: { label: 'Uttarakhand Tourism · Heritage, cuisine and Garhwal-Kumaon culture', url: 'https://uttarakhandtourism.gov.in/' },
  nandaDeviUnesco: { label: 'UNESCO World Heritage Centre · Nanda Devi and Valley of Flowers National Parks', url: 'https://whc.unesco.org/en/list/335/' },
  asanRamsar: { label: 'Ramsar Sites Information Service · Asan Conservation Reserve (Site 2437)', url: 'https://rsis.ramsar.org/ris/2437' },
  asiDehradun: { label: 'Archaeological Survey of India · Dehradun Circle, Katarmal & Jageshwar', url: 'https://asi.nic.in/' },
  aipanGi: { label: 'Intellectual Property India · Uttarakhand Aipan GI (App. No. 648)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/648' },
  vanPanchayatFao: { label: 'FAO / Community Forestry · Van Panchayats of Uttarakhand', url: 'https://www.fao.org/' },
  gbPant: { label: 'G.B. Pant National Institute of Himalayan Environment · Himalayan livelihoods', url: 'https://gbpihed.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const uttarakhand: RegionalEntry = {
  sections: [
    {
      id: 'garhwal-kumaon-and-headwaters',
      title: 'Two Himalayan divisions and the Ganga headwaters',
      claims: [
        claim('uttarakhand-statehood-2000', 'identity', 'Formed on 9 November 2000 under the Uttar Pradesh Reorganisation Act, 2000 (initially as Uttaranchal and renamed Uttarakhand in 2007), the state pairs the western Garhwal and eastern Kumaon mountain divisions with the Terai-Bhabar foothill belt.', sources.reorganisation, sources.ukTourism),
        claim('uttarakhand-watershed-geography', 'geography', 'Containing India’s second-highest summit (Nanda Devi) and major Himalayan headwaters of the Bhagirathi, Alaknanda, Yamuna and Kali river systems, altitude rises sharply from sub-tropical Shivalik Sal forests to glaciated cirques.', sources.nandaDeviUnesco, sources.ukTourism),
        claim('uttarakhand-languages-census', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Uttarakhand, Garhwali and Kumaoni returns appear in large numbers alongside Hindi, Jaunsari, Bhotia and Urdu. Those rows reflect 2011 reported mother tongues rather than current bilingual fluency.', sources.census),
      ],
    },
    {
      id: 'devprayag-panch-prayag-confluence',
      title: 'Devprayag and the Panch Prayag confluences',
      claims: [
        claim('devprayag-ganga-confluence', 'geography', 'At Devprayag in Garhwal, the emerald Bhagirathi descending from Gangotri and the glacial Alaknanda converge—marking the final Panch Prayag junction from which the combined stream takes the name Ganga.', sources.ukTourism),
      ],
      photograph: {
        imageId: 'uttarakhand-a-confluence-of-alaknanda-and-bhagirathi-rivers-devprayag-uttarakhand-142996689',
        caption: 'Terraced settlement and footbridge above the Alaknanda–Bhagirathi confluence at Devprayag. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'nanda-devi-massif-and-biosphere',
      title: 'High-altitude sanctuaries and bird wetlands',
      claims: [
        claim('nanda-devi-biosphere-unesco', 'nature', 'Jointly inscribed under UNESCO’s World Heritage List (Site No. 335; Nanda Devi in 1988, expanded with Valley of Flowers in 2005), these adjacent Garhwal sanctuaries bridge glaciated wilderness around Nanda Devi massif with summer endemic flora in Chamoli.', sources.nandaDeviUnesco),
        claim('asan-conservation-ramsar', 'nature', 'Where the Asan River meets the Yamuna near Dehradun, the 444-hectare Asan Conservation Reserve (Ramsar Site No. 2437, designated July 2020) shelters migratory waterfowl and critically threatened vulture species.', sources.asanRamsar),
      ],
      photograph: {
        imageId: 'uttarakhand-nanda-devi-4548055',
        caption: 'Evening sunlight across the western ridges of Nanda Devi. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'valley-of-flowers-and-community-forests',
      title: 'Alpine meadows and Van Panchayat forests',
      claims: [
        claim('valley-of-flowers-flora', 'experiences', 'Accessible on foot above Govindghat and Ghangaria during monsoon bloom between July and September, the glacial Pushpawati valley reveals hundreds of high-altitude wildflowers framing snow-melt streams.', sources.nandaDeviUnesco, sources.ukTourism),
        claim('van-panchayat-forest-governance', 'culture', 'Since the Van Panchayat Rules of 1931, thousands of village-elected forest councils across Uttarakhand’s hills have managed local oak and pine commons for fodder, leaf litter and fuelwood—a grass-roots stewardship history also echoed in the 1970s Chipko movement.', sources.vanPanchayatFao, sources.gbPant),
      ],
      photograph: {
        imageId: 'uttarakhand-valley-of-flowers-national-park-uttarakhand-india-01-171055851',
        caption: 'Sub-alpine green floor of Valley of Flowers National Park, Chamoli. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'corbett-terai-sal-grasslands',
      title: 'Bhabar–Terai grasslands in Corbett',
      claims: [
        claim('corbett-sal-and-ramganga-ecosystem', 'nature', 'Created in 1936 as India’s first national park along the Ramganga valley foothills, Jim Corbett National Park pairs moist sal woodlands with open chaor alluvial grasslands sustaining tiger, Asian elephant and riverine fish-eating gharials.', sources.ukTourism, sources.gbPant),
      ],
      photograph: {
        imageId: 'uttarakhand-jim-corbett-national-park-india-49619459',
        caption: 'Early sunlight cutting through misty sal forest inside Jim Corbett National Park. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'nainital-kumaon-lakes',
      title: 'Lake basins of the Kumaon hills',
      claims: [
        claim('nainital-kumaon-tal-watersheds', 'geography', 'In Kumaon’s outer Himalayan belt, crescent-shaped Naini Lake and neighbouring Bhimtal, Naukuchiatal and Sattal occupy structurally formed mountain basins fed by seasonal springs and monsoon recharge zones.', sources.ukTourism, sources.gbPant),
      ],
      photograph: {
        imageId: 'uttarakhand-naini-lake-nainital-uttarakhand-india-162798771',
        caption: 'Wooden rowboats moored along the misty shoreline of Naini Lake in Nainital. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'katyuri-shrines-and-deodar-groves',
      title: 'Katyuri sun stonework at Katarmal',
      claims: [
        claim('katarmal-and-jageshwar-history', 'history', 'Protected by the Archaeological Survey of India, Kumaon’s ninth-century Katarmal Sun Temple near Almora preserves multi-shrine Katyuri nagara stonework terraces facing across the Kosi valley.', sources.asiDehradun, sources.ukTourism),
      ],
      photograph: {
        imageId: 'uttarakhand-sun-temple-katarmal-51950555',
        caption: 'Carved stone shrines at the Katyuri-era Katarmal Sun Temple, Almora. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'jageshwar-cluster-and-deodar-groves',
      title: 'Stone shrines sheltered by deodar cedars',
      claims: [
        claim('jageshwar-temple-grove-architecture', 'architecture', 'Set in a narrow valley shaded by tall Himalayan deodar groves along the Jataganga stream near Almora, the ASI-protected Jageshwar complex gathers over a hundred medieval stone nagara shrines built between the Katyuri and Chand eras.', sources.asiDehradun, sources.ukTourism),
      ],
      photograph: {
        imageId: 'uttarakhand-jageshwar-dham-temple-almora-56-174692651',
        caption: 'Stone nagara shrines framed by tall deodar cedars at Jageshwar near Almora. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'tungnath-alpine-granite-shrine',
      title: 'Dry-fitted granite in the Panch Kedar',
      claims: [
        claim('uttarakhand-stone-and-wood-architecture', 'architecture', 'Traditional hill homes in Garhwal and Kumaon combine dry-laid slate roofing and carved wooden chowkhat doorframes, while high Panch Kedar shrines such as Kedarnath and Tungnath use massive dry-fitted stone blocks anchored against snow loads.', sources.ukTourism, sources.asiDehradun),
      ],
      photograph: {
        imageId: 'uttarakhand-tungnath-temple-6853724',
        caption: 'High-altitude stone shrine of Tungnath on an alpine ridge in Rudraprayag district. Web copy resized and recompressed.',
        width: 2048,
        height: 1536,
      },
    },
    {
      id: 'terraced-millets-aipan-and-hill-festivals',
      title: 'Terraced hillsides, millet hearths and Aipan',
      claims: [
        claim('kumaon-terraced-farming-livelihoods', 'livelihoods', 'Contoured hillside terraces in Kumaon and Garhwal sustain rainfed baranaja mixed cropping of finger millet (mandua), barnyard millet (jhangora), black soybeans (bhatt), paddy and seasonal orchard crops.', sources.gbPant, sources.ukTourism),
        claim('uttarakhand-pahari-cuisine', 'cuisine', 'Mountain hearths slow-simmer iron-kadhai dishes like kafuli (spinach and fenugreek greens), bhatt ki churkani (charred black soybean gravy) and mandua roti, followed by Almora’s roasted condensed-milk bal mithai.', sources.ukTourism),
        claim('aipan-folk-art-and-ringal-craft', 'arts', 'Women across Kumaon draw Uttarakhand Aipan (GI App. No. 648) with white rice paste over wet brick-red geru clay thresholds, alongside high-altitude ringal bamboo basketry woven across hill villages.', sources.aipanGi, sources.ukTourism),
        claim('harela-and-nanda-devi-festivals', 'festivals', 'Monsoon Harela festivals mark sown seven-grain sprouts and tree-planting across Kumaon, while twelve-yearly Nanda Devi Raj Jat pilgrimages and local fair seasons link distant Garhwal and Kumaon valleys.', sources.ukTourism),
      ],
      photograph: {
        imageId: 'uttarakhand-terraced-farming-paddy-cultivation-in-kumaon-uttarakhand-2-49103655',
        caption: 'Stepped rainfed agricultural terraces cut across Kumaon slopes. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'river-gorges-pilgrimages-and-safety',
      title: 'Reading hill towns and monsoon weather',
      claims: [
        claim('uttarakhand-destinations-context', 'destinations', 'While DZÖNGA’s Rishikesh destination profile remains in draft review, Uttarakhand’s geographies encompass Nainital and Almora lakes and ridgelines, Corbett’s Terai grasslands, high Chamoli meadows and the Yamuna-Ganga valleys.', sources.ukTourism),
        claim('uttarakhand-practical-and-responsible-travel', 'practical', 'Check official Uttarakhand disaster-management and national-park opening windows before planning high-altitude treks or Char Dham road travel—especially during July–August cloudbursts and winter snowfall—stay on marked trails inside Valley of Flowers, and support community homestays.', sources.nandaDeviUnesco, sources.ukTourism),
      ],
    },
  ],
};
