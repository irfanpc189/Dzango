import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'IGNCA · Introduction to Arunachal Pradesh', url: 'https://ignca.gov.in/divisionss/janapada-sampada/northeastern-regional-centre/introduction-arunachal-pradesh/' },
  portal: { label: 'Arunachal Pradesh Government · State profile', url: 'https://eilp.arunachal.gov.in/aboutArunachal' },
  map: { label: 'Survey of India · Arunachal Pradesh state map', url: 'https://surveyofindia.gov.in/UserFiles/files/State%20Map%20Arunachal%20Pradesh-2026.pdf' },
  ncert: { label: 'NCERT · India: Unity in Cultural Diversity, Arunachal Pradesh', url: 'https://www.ncert.nic.in/pdf/publication/otherpublications/Unity_cultural.pdf#page=29' },
  census: { label: 'Census of India · C-16 mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  apatani: { label: 'UNESCO Tentative List · Apatani Cultural Landscape', url: 'https://whc.unesco.org/en/tentativelists/5893/' },
  fort: { label: 'Arunachal Pradesh Department of Cultural Affairs · Archaeology', url: 'https://research.arunachal.gov.in/?page_id=178' },
  paper: { label: 'National Mission for Manuscripts · Indigenous papermaking', url: 'https://namami.gov.in/sites/default/files/Kriti%20Rakshana-Dec11-March12.pdf#page=30' },
  tawang: { label: 'Tawang district · Tourism', url: 'https://tawang.nic.in/tourism/' },
  namsai: { label: 'Namsai district · Tourism', url: 'https://namsai.nic.in/tourism/' },
  forest: { label: 'National Tiger Conservation Authority · Tiger reserves', url: 'https://ntca.gov.in/tiger-reserves/' },
  incrediblePakke: { label: 'Incredible India · Pakke Tiger Reserve', url: 'https://www.incredibleindia.gov.in/en/arunachal-pradesh/pakkekessang/pakke-tiger-reserve' },
  arrivals: { label: 'Arunachal Tourism · Arrival formalities', url: 'https://arunachaltourism.com/arrival-formalities/' },
  eilp: { label: 'Arunachal Pradesh · Electronic Inner Line Permit portal', url: 'https://www.eilp.arunachal.gov.in/' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Protected Area Permit portal', url: 'https://indianfrro.gov.in/eservices/home.jsp' },
  giApatani: { label: 'Intellectual Property India · Apatani Textile Product GI (App. No. 808)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/808' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const arunachalPradesh: RegionalEntry = {
  sections: [
    {
      id: 'ap-river-valleys',
      title: 'A state of parallel Himalayan valleys',
      claims: [
        fact('ap-statehood', 'identity', 'Arunachal Pradesh became India’s twenty-fourth state on 20 February 1987, with Itanagar as its capital. Separate north–south river basins connect the eastern Himalaya to the Brahmaputra plain, shaping distinct district histories and settlement patterns.', sources.state, sources.portal),
        fact('ap-siang-valley', 'geography', 'From the Kameng and Subansiri basins across to the Siang, Dibang and Lohit rivers, valley terrain changes sharply over short horizontal distances. High passes and monsoonal river gorges separate neighbouring towns along distinct valley roads.', sources.map, sources.portal),
        fact('ap-mother-tongues', 'languages', 'The 2011 Census C-16 mother-tongue tables document extraordinary linguistic diversity across Arunachal Pradesh’s districts alongside Nagamese-Assamese-Hindi lingua francas. Community names such as Apatani, Nyishi, Adi, Monpa, Idu Mishmi and Tai Khamti correspond to distinct languages and literary traditions rather than dialects of a single tongue.', sources.census, sources.ncert),
      ],
    },
    {
      id: 'ap-ita-fort',
      title: 'Brick ramparts around Itanagar',
      claims: [
        fact('ap-ita-fort-history', 'history', 'Ita Fort in Itanagar preserves fourteenth–fifteenth-century fired-brick fortification walls and surviving gateways set across natural hillside contours. Read the surviving eastern, western and southern entrances in relation to the uneven plateau terrain they enclosed.', sources.fort),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-ita-fort-01-18939959',
        caption: 'Brick fortification walls and arched entry at Ita Fort in Itanagar. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ap-tawang-monastery',
      title: 'Ridge architecture above Tawang',
      claims: [
        fact('ap-tawang-architecture', 'architecture', 'Perched on a ridge spur overlooking the Tawang Chu valley, Tawang Monastery (Galden Namgey Lhatse, founded in the seventeenth century) unites temple halls, residential courtyards and library archives. Confirm visiting hours locally and preserve quiet distance inside active prayer halls.', sources.tawang, sources.ncert),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-the-tawang-monastery-60530195',
        caption: 'Monastic buildings of Tawang Monastery stepping up a misty Himalayan ridge above Tawang town. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'ap-namsai-pagoda',
      title: 'Tai Khamti heritage at Namsai',
      claims: [
        fact('ap-namsai-khamti', 'destinations', 'Set amid eastern Arunachal plains at Tengapani near Namsai, the Golden Pagoda (Kongmu Kham) reflects Theravada Buddhist monastery and Tai Khamti architectural traditions—distinct from the Mahayana Himalayan gompas of Tawang and West Kameng.', sources.namsai, sources.ncert),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-golden-pagoda-namsai-arunachal-150913034',
        caption: 'Gilded spire and green lawns of the Golden Pagoda complex at Namsai. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'ap-ziro-rice',
      title: 'Bunded valleys across Ziro',
      claims: [
        fact('ap-apatani-field-management', 'livelihoods', 'On the Ziro plateau in Lower Subansiri district, Apatani farmers cultivate wet rice along gently terraced basin floors fed by forest spring diversion channels without mechanical ploughing. India placed the Apatani Cultural Landscape on its UNESCO Tentative List rather than an inscribed World Heritage listing.', sources.apatani),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-paddy-fields-at-ziro-arunachal-pradesh-49268806',
        caption: 'Terraced wet-rice paddy plots spread across the irrigated floor of Ziro Valley. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'ap-ziro-pisciculture',
      title: 'Rice terraces, fish channels and village plots',
      claims: [
        fact('ap-ziro-community', 'culture', 'Flooded Apatani paddy plots combine seasonal rice cultivation with small-scale carp pisciculture along shared perimeter bunds. Sacred village groves and bamboo plantations border the basin floor, making field edges living communal infrastructure; seek landowner consent before stepping onto private bunds.', sources.apatani, sources.ncert),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-paddy-and-pisciculture-at-ziro-49268799',
        caption: 'Waterlogged paddy terraces used for integrated fish farming on the Ziro plateau. Web copy resized and recompressed.',
        width: 2400, height: 1573,
      },
    },
    {
      id: 'ap-idu-mishmi-weaving',
      title: 'Textiles tensioned on the backstrap loom',
      claims: [
        fact('ap-idu-loom', 'arts', 'Across communities in Arunachal Pradesh—from Idu Mishmi geometric ceremonial coats in Dibang Valley to GI-registered Apatani weaves—weavers build crisp diamond and banded structures directly on tensioned backstrap loin looms.', sources.ncert, sources.giApatani),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-followers-of-an-idu-mishmi-shaman-in-their-beautifully-designed-coat-tra-116592828',
        caption: 'People wearing geometric handwoven Idu Mishmi coats in Arunachal Pradesh. Web copy resized and recompressed.',
        width: 2400, height: 1799,
      },
    },
    {
      id: 'ap-monpa-paper',
      title: 'Bark paper and seasonal calendars',
      claims: [
        fact('ap-monpa-paper-process', 'arts', 'The National Mission for Manuscripts documents traditional Monpa handmade papermaking (Mon Shugu) in the Tawang region from native tree bark, supplying durable sheets used for monastic calligraphy and woodblock printing.', sources.paper),
        fact('ap-dree-losar', 'festivals', 'Festival calendars follow distinct regional rhythms: Apatani communities mark summer harvest protection during Dree in July, Monpa valleys observe Losar New Year by lunar reckoning, and Adi Solung and Nyishi Nyokum follow district-specific agricultural schedules.', sources.ncert, sources.apatani),
      ],
    },
    {
      id: 'ap-food-market',
      title: 'Highland ingredients at a Bomdila market',
      claims: [
        fact('ap-market-food', 'cuisine', 'Weekly and open-air hill markets in towns like Bomdila display mountain produce including fermented yak cheese (chhurpi), dried bamboo shoots, wild herbs, local chillies and buckwheat alongside Himalayan noodle broths such as thukpa and steamed dumplings.', sources.ncert, sources.state),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-bomdila-local-market-203872451',
        caption: 'Produce baskets, dried cheese and kitchen utensils displayed at an open-air market in Bomdila. Web copy resized and recompressed.',
        width: 2400, height: 1779,
      },
    },
    {
      id: 'ap-namdapha-forest',
      title: 'Broad river valleys across Namdapha',
      claims: [
        fact('ap-namdapha-forest-habitat', 'nature', 'In Changlang district along the eastern Patkai range, Namdapha National Park and Tiger Reserve spans elevation bands from lowland dipterocarp rainforest along the Noa-Dihing River corridor up toward snow-covered alpine ridges.', sources.forest, sources.map),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-landscape-namdapha-aparajita-datta-93673927',
        caption: 'Broad braided river winding through steep subtropical forests inside Namdapha Tiger Reserve. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'ap-pakke-hornbills',
      title: 'Community stewardship in Pakke',
      claims: [
        fact('ap-pakke-conservation', 'nature', 'Along the Pakke and Kameng foothills, Pakke Tiger Reserve is noted for the Nyishi-partnered Hornbill Nest Adoption Programme monitored alongside the forest department—an example of local community participation protecting great, wreathed and Oriental pied hornbills.', sources.forest, sources.incrediblePakke),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-great-hornbill-buceros-bicornis-57789921',
        caption: 'Great hornbill perched beside a tree trunk inside Pakke Tiger Reserve. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'ap-sela-pass',
      title: 'Across Sela and arrival formalities',
      claims: [
        fact('ap-sela-crossing', 'experiences', 'Climbing past 4,170 metres between Dirang and Tawang, the Sela pass corridor pairs glacial lakes and exposed high-altitude slopes with recent all-weather tunnel transit beneath the main ridge.', sources.tawang, sources.map),
        fact('ap-entry-and-border-access', 'practical', 'Checked 15 December 2026. Indian nationals from outside Arunachal Pradesh must obtain an Inner Line Permit via the official state portal (eilp.arunachal.gov.in) or authorised entry counters before arrival. Foreign nationals require a Protected Area Permit routed via e-FRRO or registered tour operators. Always verify snow clearance, landslide updates and local checkpost rules before heading into upper valleys.', sources.arrivals, sources.eilp, sources.frro),
      ],
      photograph: {
        imageId: 'arunachal-pradesh-sela-lake-near-sela-pass-arunachal-pradesh-india-171055872',
        caption: 'Cloud drifting over high-altitude rocky slopes above Sela Lake near Sela Pass. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
  ],
};
