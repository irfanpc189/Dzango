import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · State of Mizoram Act, 1986 (Act No. 34)', url: 'https://www.indiacode.nic.in/' },
  nec: { label: 'North Eastern Council · Constitutional Provisions & Article 371G', url: 'https://necouncil.gov.in/' },
  state: { label: 'IGNCA · Introduction to Mizoram', url: 'https://ignca.gov.in/divisionss/janapada-sampada/northeastern-regional-centre/introduction-mizoram/' },
  portal: { label: 'Government of Mizoram · Tourism Department', url: 'https://tourism.mizoram.gov.in/' },
  census: { label: 'Census of India · Mizoram C-16 mother-tongue table, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/42368/' },
  pala: { label: 'Ramsar Sites Information Service · Pala Wetland (Site 2484)', url: 'https://rsis.ramsar.org/ris/2484' },
  phawngpui: { label: 'Lawngtlai District Administration · Phawngpui National Park', url: 'https://lawngtlai.nic.in/tourist-place/phawngpui-blue-mountain/' },
  reiek: { label: 'Mizoram Government · Reiek & Palak heritage overview', url: 'https://mizoram.gov.in/' },
  puanGi: { label: 'Intellectual Property India · Mizo Puanchei GI (App. No. 583)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/583' },
  chilliGi: { label: 'Intellectual Property India · Mizo Chilli GI (App. No. 377)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/377' },
  ilp: { label: 'Government of Mizoram · Inner Line Permit portal', url: 'https://ilp.mizoram.gov.in/' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Protected Area Permit portal', url: 'https://indianfrro.gov.in/eservices/home.jsp' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const mizoram: RegionalEntry = {
  sections: [
    {
      id: 'mz-state-and-ridges',
      title: 'Steep parallel ridges between rivers and borders',
      claims: [
        fact('mz-statehood-1987', 'identity', 'Following the 1986 Mizoram Peace Accord and passage of the State of Mizoram Act, 1986, Mizoram transitioned from a Union Territory to India’s twenty-third state on 20 February 1987. Special constitutional provisions under Article 371G safeguard Mizo religious or social practices, customary law and ownership and transfer of land unless the state assembly resolves otherwise.', sources.law, sources.nec),
        fact('mz-ridge-geography', 'geography', 'Sandwiched between Myanmar to the east and south and Bangladesh to the west, Mizoram’s steeply folded north–south Lushai hill ranges drop into narrow forest-choked valleys drained by the Tlawng, Tuirial, Tuichang and Kolodyne (Chhimtuipui) river systems.', sources.state, sources.reiek),
        fact('mz-census-languages', 'languages', 'While Mizo (Duhlian/Lushai) serves as the shared state language recorded across the 2011 Census C-16 tables, southern autonomous district council areas (Lai, Mara and Chakma) and eastern communities sustain distinct Tibeto-Burman and Indo-Aryan mother tongues including Mara, Lai, Chakma, Hmar and Paite.', sources.census, sources.nec),
      ],
    },
    {
      id: 'mz-aizawl-ridges',
      title: 'Ridge-top streets of Aizawl',
      claims: [
        fact('mz-aizawl-settlement', 'destinations', 'Built along steep sandstone ridge crests above the Tlawng gorge, Aizawl threads residential staircases, hillside markets and civic institutions along high slopes that reward slow walking and checking steep gradient weather conditions during rain.', sources.portal, sources.state),
      ],
      photograph: {
        imageId: 'mizoram-aizawl-city-in-2023-145639112',
        caption: 'Steep hillside roadway and multi-storey buildings stepping along narrow ridge spurs in Aizawl. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'mz-reiek-village',
      title: 'Timber and bamboo village architecture at Reiek',
      claims: [
        fact('mz-reiek-heritage', 'architecture', 'West of Aizawl beneath Reiek Tlang, the model Mizo heritage village maintained by Mizoram Tourism preserves traditional hillside timber-frame, split-bamboo walled and grass-thatched house typologies built without deep earth cutting on sloped terrain.', sources.reiek, sources.portal),
      ],
      photograph: {
        imageId: 'mizoram-mizo-village-in-reiek-140462050',
        caption: 'Timber and thatch traditional Mizo hill houses clustered beneath forest canopy at Reiek Heritage Village. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'mz-zawlbuk-institution',
      title: 'Community life around the historical Zawlbuk',
      claims: [
        fact('mz-zawlbuk-history', 'history', 'Historically at the moral centre of Mizo hillside villages stood the Zawlbuk—the large open-gabled bachelors’ dormitory and village council hall—which trained youth in community defence, emergency civic duty (tlawmngaihna) and oral history before twentieth-century social and religious transformations.', sources.state, sources.reiek),
      ],
      photograph: {
        imageId: 'mizoram-zawlbuk-in-reiek-140268445',
        caption: 'Reconstructed timber-frame and thatched roof Zawlbuk community dormitory at Reiek. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'mz-sikpui-monolith',
      title: 'Memorial stones at Phulpui',
      claims: [
        fact('mz-sikpui-memory', 'history', 'Carved freestanding monoliths such as the Sikpui Lung stone at Phulpui record pre-colonial village covenants and seasonal observances in stone across hill ridgelines; consult village councils before walking off public tracks around heritage markers.', sources.state, sources.portal),
      ],
      photograph: {
        imageId: 'mizoram-sikpui-lung-phulpui-149071027',
        caption: 'Carved stone memorial pillar known as Sikpui Lung set in a wooded clearing at Phulpui. Web copy resized and recompressed.',
        width: 1600, height: 2400,
      },
    },
    {
      id: 'mz-cheraw-and-chapchar',
      title: 'Chapchar Kut, Cheraw and woven Mizo puan',
      claims: [
        fact('mz-chapchar-cheraw', 'festivals', 'Held annually in March after hill clearings for jhum agriculture are prepared and dried, Chapchar Kut anchors springtime feasting and public gatherings featuring Cheraw—the synchronised bamboo-stave dance where pairs of seated clappers mark rapid rhythms for stepping dancers.', sources.portal, sources.state),
        fact('mz-puan-weaving', 'arts', 'Handwoven striped wrap skirts and shawls (puan)—anchored by Geographical Indication registered Mizo Puanchei (App. No. 583) and handloom workshops centred in Thenzawl—combine cotton or silk yarns with patterned horizontal weft bands associated with specific clans and festive occasions.', sources.puanGi, sources.state),
        fact('mz-tlawmngaihna-culture', 'culture', 'Civic life across rural and urban Mizoram links church fellowship, choral music and traditional youth associations (Young Mizo Association) rooted in tlawmngaihna—a cultural ethic of selfless communal assistance during harvests, funerals and disasters.', sources.portal, sources.state),
      ],
      photograph: {
        imageId: 'mizoram-cheraw-87553792',
        caption: 'Dancers in black-and-white striped puanchei skirts stepping between bamboo poles in Cheraw dance. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'mz-sanpiau-kitchen',
      title: 'Simple broths, herbs and fiery chillies',
      claims: [
        fact('mz-sanpiau-cuisine', 'cuisine', 'Mizo home cooking relies gently on boiled or lightly steamed vegetable stews (bai), bamboo shoots, mustard greens and fermented soybean (bekang) or pork fat (sa-um), balanced with bird’s-eye Mizo Chilli (GI App. No. 377) and comforting bowls of Sanpiau—simmered rice porridge topped with crisp fried rice noodles, coriander and black pepper.', sources.chilliGi, sources.portal),
      ],
      photograph: {
        imageId: 'mizoram-sawhchiar-reiek-mizoram-63222740',
        caption: "Traditional Mizo sawhchiar savoury rice porridge served warm in Reiek, Mizoram. Web copy resized and recompressed.",
        width: 1800,
        height: 1350,
      },
    },
    {
      id: 'mz-vantawng-rivers',
      title: 'Canyons and upland livelihoods in Serchhip',
      claims: [
        fact('mz-vantawng-livelihoods', 'livelihoods', 'Plunging in a two-tier cascade down forested cliffs near Thenzawl, Vantawng Falls sits within upland hill districts transitioning between steep jhum fallow management, broom grass harvesting, ginger, orange orchards and handloom enterprise.', sources.portal, sources.state),
      ],
      photograph: {
        imageId: 'mizoram-vantawng-waterfall-in-mizoram-64143094',
        caption: 'Two-tier plume of Vantawng Falls plunging into dense green bamboo jungle in Serchhip district. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'mz-pala-wetland',
      title: 'Pala Wetland in the southern hill forests',
      claims: [
        fact('mz-pala-ramsar', 'nature', 'Designated a Ramsar Wetland of International Importance on 31 August 2021 (Site No. 2484, 1,850 hectares), natural Pala Wetland (Palak Dil) in Siaha district sits enclosed within lush tropical evergreen ridges of the Mara Autonomous District Council supporting forest wildlife and seasonal waterbirds.', sources.pala, sources.reiek),
      ],
      photograph: {
        imageId: 'mizoram-palak-lake-tokalo-img-7471-04-59329825',
        caption: 'Golden dawn light filtering through dead snags and morning mist across Pala Wetland in Saiha district. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'mz-phawngpui-peak',
      title: 'Grasslands above the clouds on Phawngpui',
      claims: [
        fact('mz-phawngpui-experience', 'experiences', 'Rising to Mizoram’s highest summit inside Phawngpui (Blue Mountain) National Park in Lawngtlai district, sub-alpine Farpak grasslands and precipitous eastern cliffs protect Blyth’s tragopan, Hume’s pheasant and flowering rhododendrons; ecotourism entry requires local forest permits generally between November and April.', sources.phawngpui, sources.portal),
      ],
      photograph: {
        imageId: 'mizoram-phawngpui-national-park-49328615',
        caption: 'Sub-alpine Farpak grassland tarn reflecting blue skies atop Phawngpui Blue Mountain. Web copy recompressed.',
        width: 2360, height: 1770,
      },
    },
    {
      id: 'mz-solomon-civic-space',
      title: 'Contemporary architecture and hillside towns',
      claims: [
        fact('mz-solomon-architecture', 'architecture', 'Striking contemporary religious complexes such as Solomon’s Temple at Chawlhhmun near Aizawl express modern Mizo civic identity in marble and hillside stone alongside wooden village sanctuaries throughout the ridges.', sources.portal),
      ],
      photograph: {
        imageId: 'mizoram-solomon-s-temple-mizoram-2025-168336180',
        caption: 'White marble-clad towers of Solomon\'s Temple church photographed through flowering branches near Aizawl. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'mz-permits-and-access',
      title: 'Entry permits and current route guidance',
      claims: [
        fact('mz-entry-advice', 'practical', 'Checked 15 December 2026. Domestic Indian visitors entering Mizoram require an Inner Line Permit issued online via ilp.mizoram.gov.in, state liaison offices or Lengpui Airport on arrival. Under the Ministry of Home Affairs order of 17 December 2024 lifting the earlier Protected Area exemption, foreign nationals require an electronic Protected Area Permit through e-FRRO before entry and local police/FRO registration upon arrival. Check road conditions outside Aizawl before monsoon travel.', sources.ilp, sources.frro),
      ],
    },
  ],
};
