import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · The Punjab Reorganisation Act, 1966 (Act No. 31)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Haryana C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42524' },
  haryanaPortal: { label: 'Government of Haryana · State profile and districts', url: 'https://haryana.gov.in/' },
  haryanaTourism: { label: 'Haryana Tourism · Heritage monuments, hills and crafts fair', url: 'https://haryanatourism.gov.in/' },
  sultanpurRamsar: { label: 'Ramsar Sites Information Service · Sultanpur National Park (Site 2457)', url: 'https://rsis.ramsar.org/ris/2457' },
  asiHaryana: { label: 'Archaeological Survey of India · Chandigarh Circle protected monuments and Rakhigarhi', url: 'https://asi.nic.in/' },
  surajkundOfficial: { label: 'Surajkund Crafts Mela · Official Haryana Tourism portal', url: 'https://haryanatourism.gov.in/destination/surajkund/' },
  incredibleHaryana: { label: 'Incredible India · Haryana heritage and cuisine', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const haryana: RegionalEntry = {
  sections: [
    {
      id: 'yamuna-ghaggar-plain-and-statehood',
      title: 'Between Shivalik hills, Yamuna plains and Aravalli ridges',
      claims: [
        claim('haryana-statehood-1966', 'identity', 'Constituted under the Punjab Reorganisation Act, 1966, Haryana became India’s seventeenth state on 1 November 1966, bordering Punjab, Himachal Pradesh, Uttarakhand, Rajasthan, Uttar Pradesh and Delhi.', sources.reorganisation, sources.haryanaPortal),
        claim('haryana-alluvial-and-aravalli-geography', 'geography', 'Stretching from Shivalik foothills around Panchkula across flat Ghaggar-Yamuna alluvial plains to dry northern Aravalli quartzite spurs near Gurugram, Faridabad and Mahendragarh, Haryana bridges northern fertile basins and semi-arid western plains.', sources.haryanaPortal, sources.haryanaTourism),
        claim('haryana-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Haryana, Hindi (which aggregates Haryanvi and Khari Boli regional varieties alongside standard returns) appears alongside Punjabi, Urdu and Mewati-Rajasthani border tongues; rows document 2011 Census returns rather than current spoken dialect nuances.', sources.census),
      ],
    },
    {
      id: 'morni-shivalik-hills-and-tikkar-taal',
      title: 'Shivalik ridges at Morni and Tikkar Taal',
      claims: [
        claim('haryana-morni-hills-terrain', 'geography', 'In Panchkula district along the state’s northeastern rim, the wooded Shivalik ridges around Morni and twin lakes at Tikkar Taal preserve pine-and-broadleaf hill slopes distinct from Haryana’s flat central agricultural belt.', sources.haryanaTourism, sources.haryanaPortal),
      ],
      photograph: {
        imageId: 'haryana-morni-hills-and-tikkar-taal-haryana-india-8-44176267',
        caption: 'Forested Shivalik slopes beside Tikkar Taal in the Morni Hills of Panchkula. Web copy resized and recompressed.',
        width: 2400,
        height: 1779,
      },
    },
    {
      id: 'sultanpur-ramsar-marshes',
      title: 'Seasonal freshwater marshes at Sultanpur',
      claims: [
        claim('sultanpur-ramsar-designation', 'nature', 'Designated a Ramsar Wetland of International Importance on 25 May 2021 (Site No. 2457), Sultanpur National Park in Gurugram district protects seasonal inundation flats, acacia tree islands and reedbeds along the Central Asian Flyway.', sources.sultanpurRamsar, sources.haryanaTourism),
      ],
      photograph: {
        imageId: 'haryana-sultanpur-bird-sanctuary-haryana-24734398',
        caption: 'Shallow floodwater pools and acacia islands at Sultanpur National Park. Web copy resized and recompressed.',
        width: 2400,
        height: 1118,
      },
    },
    {
      id: 'avian-residents-and-winter-flyways',
      title: 'Resident kingfishers and winter migrants',
      claims: [
        claim('sultanpur-bird-species', 'nature', 'Alongside winter migratory flocks of northern pintail, bar-headed goose and painted stork, Sultanpur and Bhindawas wetlands shelter year-round resident sarus crane, purple sunbird and white-throated kingfisher populations.', sources.sultanpurRamsar),
      ],
      photograph: {
        imageId: 'haryana-white-throated-kingfisher-sultanpur-national-park-3-148610161',
        caption: 'White-throated kingfisher perched along woodland margins in Sultanpur National Park. Web copy resized and recompressed.',
        width: 2400,
        height: 2400,
      },
    },
    {
      id: 'rakhigarhi-and-ghaggar-antiquity',
      title: 'Bronze Age settlements on the Ghaggar basin',
      claims: [
        claim('rakhigarhi-harappan-archaeology', 'history', 'Along the dried paleochannel of the Ghaggar-Hakra plain in Hisar district, ASI excavations at Rakhigarhi have uncovered extensive Mature Harappan urban mounds, mud-brick drains, kilns and burials curated between local site collections and the National Museum.', sources.asiHaryana, sources.haryanaPortal),
      ],
      photograph: {
        imageId: 'haryana-skeleton-harappa-30793169',
        caption: 'Excavated Harappan burial remains from Rakhigarhi preserved in a museum display. Web copy resized and recompressed.',
        width: 1681,
        height: 2400,
      },
    },
    {
      id: 'surajkund-stone-hydraulic-basin',
      title: 'Tenth-century quartzite water engineering',
      claims: [
        claim('surajkund-tomar-reservoir-crafts', 'arts', 'Built around a tenth-century semicircular stepped stone reservoir capturing Aravalli monsoon runoff at Faridabad, Surajkund today also hosts India’s annual February Surajkund Crafts Mela gathering textile weavers, woodcarvers and potters from across states alongside Haryana’s own phulkari and woven wool dhurries.', sources.surajkundOfficial, sources.asiHaryana),
      ],
      photograph: {
        imageId: 'haryana-suraj-kund-7745675',
        caption: 'Curved stepped quartzite amphitheatre and tank of Surajkund near Faridabad. Web copy resized and recompressed.',
        width: 1800,
        height: 1149,
      },
    },
    {
      id: 'panipat-kabuli-bagh-heritage',
      title: 'Imperial brick masonry at Panipat',
      claims: [
        claim('panipat-kabuli-bagh-architecture', 'history', 'Located on the strategic highway plain where major 1526, 1556 and 1761 battles reshaped north Indian polities, Panipat preserves the brick-and-stucco Kabuli Bagh Mosque commissioned by Babur following the 1526 battle.', sources.asiHaryana, sources.haryanaTourism),
      ],
      photograph: {
        imageId: 'haryana-babari-maszid-at-panipat-107598084',
        caption: 'Arched prayer hall facade of Kabuli Bagh Mosque at Panipat. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'jal-mahal-narnaul-tanks',
      title: 'Island pavilion architecture in southern Haryana',
      claims: [
        claim('narnaul-jal-mahal-architecture', 'architecture', 'Built in 1591 by Shah Quli Khan in Mahendragarh district, Narnaul’s sandstone Jal Mahal stands at the centre of Khan Sarovar water tank, pairing arched causeway access with four corner chhatris tuned to semi-arid summer cooling.', sources.asiHaryana, sources.haryanaTourism),
      ],
      photograph: {
        imageId: 'haryana-jal-mahal-narnaul-haryana-26-73149933',
        caption: 'Jal Mahal rising from its arched causeway inside Khan Sarovar tank at Narnaul. Web copy resized and recompressed.',
        width: 2400,
        height: 1349,
      },
    },
    {
      id: 'pinjore-terraced-mughal-gardens',
      title: 'Step-terraced channels at Pinjore',
      claims: [
        claim('pinjore-yadavindra-gardens', 'architecture', 'Below Kalka along seven descending Shivalik foothills terraces, seventeenth-century Yadavindra Gardens at Pinjore harness hillside springs down long symmetrical axial water chutes, palaces and mango orchards—hosting seasonal Teej, Baisakhi and summer mango fairs.', sources.haryanaTourism, sources.incredibleHaryana),
        claim('haryana-festivals-teej-surajkund', 'festivals', 'Community calendars pair monsoon Swing Teej gatherings in village courtyards and Pinjore’s annual mango and Baisakhi fairs with Gita Jayanti at Kurukshetra and the February Surajkund Crafts Mela.', sources.haryanaTourism, sources.surajkundOfficial),
      ],
      photograph: {
        imageId: 'haryana-pinjore-garden-panchkula-110948995',
        caption: 'Symmetrical descending fountain terraces at Yadavindra Gardens in Pinjore. Web copy resized and recompressed.',
        width: 2146,
        height: 2400,
      },
    },
    {
      id: 'agrarian-plains-cotton-dairy-kitchens',
      title: 'Alluvial farms, dairy herds and pearl-millet kitchens',
      claims: [
        claim('haryana-cotton-dairy-livelihoods', 'livelihoods', 'Across fertile alluvial belts and western Hisar-Fatehabad canal plains, Haryana’s rural economy pairs winter wheat, mustard and cotton farming with Murrah buffalo dairy cooperatives alongside Panipat’s industrial handloom and tufted textile mills.', sources.haryanaPortal, sources.incredibleHaryana),
        claim('haryana-cuisine-bajra-churma', 'cuisine', 'Rural hearths centre on fresh ghee, buttermilk (chaach), pearl-millet bajra khichdi, kachri chutney and coarse crushed-roti churma sweetened with jaggery—a hearty agricultural cuisine reflected across regional village fairs.', sources.haryanaTourism, sources.incredibleHaryana),
        claim('haryana-culture-folk-stewardship', 'culture', 'Village chaupals, swang-ragini folk theatre ballads and rural wrestling akhadas sustain community storytelling across central and southern Haryana districts.', sources.haryanaTourism, sources.incredibleHaryana),
        claim('haryana-destinations-and-practical', 'destinations', 'While DZÖNGA’s Kurukshetra destination entry remains in draft review, state circuits link Sultanpur’s winter flyway marshes, Faridabad’s Surajkund stone basin, Narnaul’s Jal Mahal, Hisar’s Rakhigarhi excavations and Pinjore’s terraced gardens.', sources.haryanaTourism, sources.sultanpurRamsar),
        claim('haryana-experiences-and-access', 'experiences', 'Walking early-morning trails at Sultanpur between November and February, timing visits to February’s Surajkund Crafts Mela and tracing stone tanks across Narnaul offer grounded encounters outside Delhi–Chandigarh expressway transit.', sources.sultanpurRamsar, sources.surajkundOfficial),
        claim('haryana-practical-advisories', 'practical', 'Verify winter sanctuary gate timings at Sultanpur and Bhindawas, follow ASI monument conservation signage at Panipat and Rakhigarhi mounds, and plan outdoor walking outside peak May–June afternoon heat.', sources.sultanpurRamsar, sources.asiHaryana),
      ],
      photograph: {
        imageId: 'haryana-cotton-farmer-from-haryana-54804734',
        caption: 'Growers inspecting young cotton foliage in Fatehabad district, Haryana. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
  ],
};
