import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · The Punjab Reorganisation Act, 1966 (Act No. 31)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Punjab C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42529' },
  punjabPortal: { label: 'Government of Punjab · State profile and agriculture', url: 'https://punjab.gov.in/' },
  punjabTourism: { label: 'Punjab Tourism · Heritage, festivals and cuisine', url: 'https://punjabtourism.punjab.gov.in/' },
  roparRamsar: { label: 'Ramsar Sites Information Service · Ropar Wetland (Site 1161)', url: 'https://rsis.ramsar.org/ris/1161' },
  harikeRamsar: { label: 'Ramsar Sites Information Service · Harike Lake (Site 462)', url: 'https://rsis.ramsar.org/ris/462' },
  phulkariGi: { label: 'Intellectual Property India · Phulkari GI Registry (App. No. 34)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/34' },
  asiPunjab: { label: 'Archaeological Survey of India · Chandigarh Circle protected sites in Punjab', url: 'https://asi.nic.in/' },
  incrediblePunjab: { label: 'Incredible India · Cultural circuits of Punjab', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const punjab: RegionalEntry = {
  sections: [
    {
      id: 'five-rivers-and-modern-borders',
      title: 'Alluvial plains across the Sutlej and Beas',
      claims: [
        claim('punjab-1966-reorganisation', 'identity', 'Under the Punjab Reorganisation Act, 1966 (effective 1 November 1966), post-Independence Indian Punjab was reorganised on linguistic boundaries, creating the Hindi-speaking state of Haryana and transferring hill districts to Himachal Pradesh while making Chandigarh a shared capital territory.', sources.reorganisation, sources.punjabPortal),
        claim('punjab-doab-geography', 'geography', 'Shaped by the Sutlej, Beas and Ravi river corridors draining out of the Shivalik and Himalayan foothills, Punjab is organised historically into the Majha, Doaba and Malwa plains across flat Quaternary alluvium.', sources.punjabPortal, sources.punjabTourism),
        claim('punjab-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Punjab, Punjabi accounts for the overwhelming majority alongside Hindi, Urdu and regional Dogri/Pahari entries near the northern districts; census rows report primary mother tongues rather than multilingual spoken fluency.', sources.census),
      ],
    },
    {
      id: 'ropar-harike-and-beas-wetlands',
      title: 'Barrage wetlands along the Sutlej corridor',
      claims: [
        claim('ropar-and-harike-ramsar', 'nature', 'Fed by headworks on the Sutlej and its confluence with the Beas, Ropar Wetland (Ramsar Site No. 1161) and Harike Lake (Ramsar Site No. 462) sustain floodplain reedbeds, winter migratory waterfowl, turtles and freshwater fish.', sources.roparRamsar, sources.harikeRamsar),
      ],
      photograph: {
        imageId: 'punjab-ropar-wetland-side-outlet-punjab-49062183',
        caption: 'Wooded shoreline along Ropar Wetland on the Sutlej River. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'fertile-doabs-and-canal-irrigation',
      title: 'Canal agriculture across the alluvial doabs',
      claims: [
        claim('punjab-wheat-rice-fodder-livelihoods', 'livelihoods', 'Supported by extensive canal headworks and groundwater irrigation across alluvial loam soils, rural Punjab alternates winter wheat and mustard cycles with kharif paddy, cotton and green fodder crops.', sources.punjabPortal),
      ],
      photograph: {
        imageId: 'punjab-chhotta-makruana-punjab-140102-india-panoramio-1-56734266',
        caption: 'Harvested green fodder beside agricultural plots at Chhotta Makruana in Punjab. Web copy resized and recompressed.',
        width: 2400,
        height: 1348,
      },
    },
    {
      id: 'qila-mubarak-and-patiala-courts',
      title: 'Phulkian ramparts and Patiala gateways',
      claims: [
        claim('qila-mubarak-patiala-heritage', 'architecture', 'Founded in the late eighteenth century under Baba Ala Singh and expanded by subsequent Phulkian rulers, Qila Mubarak in Patiala pairs fortified brick ramparts and painted darbar halls with sandstone gateways and jharokha balconies.', sources.punjabTourism, sources.asiPunjab),
      ],
      photograph: {
        imageId: 'punjab-qila-mubarak-patiala-41223924',
        caption: 'Arched portal and carved jharokha balconies of Qila Mubarak in Patiala. Web copy resized and recompressed.',
        width: 2400,
        height: 1607,
      },
    },
    {
      id: 'kapurthala-syncretic-heritage',
      title: 'Princely patronage in the Doaba plain',
      claims: [
        claim('kapurthala-moorish-mosque', 'architecture', 'Built in the 1920s under Maharaja Jagatjit Singh of Kapurthala, the Moorish Mosque reflects cosmopolitan Indo-Islamic and North African architectural vocabulary embedded inside Doaba town planning.', sources.punjabTourism, sources.incrediblePunjab),
      ],
      photograph: {
        imageId: 'punjab-moorish-mosque-36696322',
        caption: 'Ochre domes and courtyard facade of the Moorish Mosque in Kapurthala. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'gobindgarh-bhangi-and-sikh-history',
      title: 'Citadels of the misl and Khalsa eras',
      claims: [
        claim('gobindgarh-misl-fortifications', 'history', 'Originating in the eighteenth-century Bhangi misl fortifications in Amritsar and strengthened under Maharaja Ranjit Singh in the early nineteenth century, Gobindgarh Fort anchored Sikh confederacy defence beside caravan and granary roads.', sources.punjabTourism, sources.asiPunjab),
      ],
      photograph: {
        imageId: 'punjab-gobindgarh-fort-amritsar-punjab-india-51393857',
        caption: 'Brick bastions and earthen glacis of Gobindgarh Fort in Amritsar. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'anandpur-sahib-and-damdama-traditions',
      title: 'Takhts, museums and living commemorations',
      claims: [
        claim('anandpur-virasat-e-khalsa', 'culture', 'At Anandpur Sahib near the Shivalik foothills, the Virasat-e-Khalsa museum documents Sikh heritage, Guru Nanak’s travel dialogues and communal sewa–langar institutions alongside historic gurdwaras.', sources.punjabTourism, sources.incrediblePunjab),
      ],
      photograph: {
        imageId: 'punjab-khalsa-heritage-memorial-176-18323915',
        caption: 'Sandstone-clad volumes and water courts of Virasat-e-Khalsa at Anandpur Sahib. Web copy resized and recompressed.',
        width: 2400,
        height: 1607,
      },
    },
    {
      id: 'malwa-takht-and-seasonal-gatherings',
      title: 'Baisakhi, Hola Mohalla and Malwa sacred towns',
      claims: [
        claim('punjab-festivals-hola-baisakhi', 'festivals', 'Annual observances link spring Baisakhi harvest fairs and Sikh congregational gatherings at Takht Sri Damdama Sahib in Bathinda district with Anandpur Sahib’s martial Hola Mohalla and winter Lohri bonfires across rural courtyards.', sources.punjabTourism, sources.incrediblePunjab),
      ],
      photograph: {
        imageId: 'punjab-takhat-shiri-dam-dma-sahib-img-9862-117471224',
        caption: 'White marbled domes and courtyard gates of Takht Sri Damdama Sahib at Talwandi Sabo. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'phulkari-needlework-and-textiles',
      title: 'Darning stitch across khaddar looms',
      claims: [
        claim('punjab-phulkari-gi-craft', 'arts', 'Punjab Phulkari (GI App. No. 34) preserves heirloom hand-embroidery executed with untwisted silk floss (pat) worked from the reverse side of hand-spun cotton khaddar, traditionally led by rural women artisans for dowries and festive wear.', sources.phulkariGi, sources.punjabTourism),
      ],
      photograph: {
        imageId: 'punjab-phulkari-bridal-shawl-punjab-early-20th-century-cotton-silk-and-embroide-7422347',
        caption: 'Early twentieth-century hand-embroidered Punjabi Phulkari cotton textile in silk floss. Web copy resized and recompressed.',
        width: 2400,
        height: 1342,
      },
    },
    {
      id: 'winter-saag-and-clay-ovens',
      title: 'Maize flatbread, mustard greens and clay tandoors',
      claims: [
        claim('punjab-winter-saag-cuisine', 'cuisine', 'Winter harvests bring slow-simmered sarson ka saag tempered with ginger, garlic and cultured makkhan butter beside crisp maize-flour makki di roti, while tandoori flatbreads, Amritsari kulchas and slow-churned lassi anchor town kitchens year-round.', sources.punjabTourism, sources.incrediblePunjab),
      ],
      photograph: {
        imageId: 'punjab-makki-ki-roti-sarson-ka-saag-126749259',
        caption: "Mustard-leaf sarson ka saag with butter paired alongside golden makki di roti flatbread. Web copy resized and recompressed.",
        width: 1800,
        height: 1350,
      },
    },
    {
      id: 'tandoor-hearths-and-regional-navigation',
      title: 'Visiting Punjab across harvest seasons',
      claims: [
        claim('punjab-destinations-draft-note', 'destinations', 'While DZÖNGA’s Amritsar destination guide stays in draft review, state routes bridge historic walled-city kitchens in Majha with Anandpur Sahib’s Shivalik edge, Patiala’s Phulkian courts and wetland sanctuaries along the Sutlej and Beas.', sources.punjabTourism, sources.harikeRamsar),
        claim('punjab-experiences-and-practical', 'experiences', 'Observing migratory waterbirds at Ropar or Harike between November and February, visiting Patiala’s crafts markets and walking historic serais off the Grand Trunk Road reveal rural and urban layers beyond highway corridors.', sources.roparRamsar, sources.punjabTourism),
        claim('punjab-practical-stewardship', 'practical', 'Check current gurdwara head-covering and photography rules before entering sacred precincts, verify winter fog travel advisories across plains rail and road routes, and purchase GI-marked Phulkari directly through documented craft cooperatives.', sources.phulkariGi, sources.punjabTourism),
      ],
      photograph: {
        imageId: 'punjab-amritsari-kulcha-chole-103141756',
        caption: "Crisp tandoor-baked Amritsari kulchas served with spiced chole and pickled onions. Web copy resized and recompressed.",
        width: 1800,
        height: 1342,
      },
    },
  ],
};
