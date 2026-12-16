import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  constitution: { label: 'India Code · Constitution (Thirty-sixth Amendment) Act, 1975 & Art. 371F', url: 'https://www.indiacode.nic.in/' },
  state: { label: 'Government of Sikkim · State Portal', url: 'https://sikkim.gov.in/' },
  tourism: { label: 'Sikkim Tourism & Civil Aviation · Destinations & PAP', url: 'https://www.sikkimtourism.gov.in/' },
  census: { label: 'Census of India · Sikkim C-16 mother-tongue table, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/42398/' },
  khangchendzonga: { label: 'UNESCO World Heritage Centre · Khangchendzonga National Park (Site 1513)', url: 'https://whc.unesco.org/en/list/1513/' },
  khecheopalri: { label: 'Ramsar Sites Information Service · Khachoedpalri Wetland (Site 2560)', url: 'https://rsis.ramsar.org/ris/2560' },
  gyalshing: { label: 'Gyalshing District Administration · Pemayangtse & Rabdentse', url: 'https://gyalshing.nic.in/' },
  gangtok: { label: 'Gangtok District Administration · Rumtek & heritage', url: 'https://gangtok.nic.in/' },
  cultureNit: { label: 'Ministry of Culture · Namgyal Institute of Tibetology', url: 'https://www.indiaculture.gov.in/namgyal-institute-tibetology-gangtok' },
  cardamomGi: { label: 'Intellectual Property India · Sikkim Large Cardamom GI (App. No. 376)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/376' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Protected & Restricted Area Permits', url: 'https://indianfrro.gov.in/eservices/home.jsp' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const sikkim: RegionalEntry = {
  sections: [
    {
      id: 'sk-state-and-languages',
      title: 'Chogyal heritage, 1975 statehood and linguistic diversity',
      claims: [
        fact('sk-statehood-1975', 'identity', 'Formally ruled for centuries by the Namgyal Chogyal dynasty before becoming an Indian protectorate, Sikkim joined India as its twenty-second state on 16 May 1975 through the Constitution (Thirty-sixth Amendment) Act, enacting Article 371F safeguards for Sikkim’s historical laws, land rights and thirty-two-member legislative assembly.', sources.constitution, sources.state),
        fact('sk-census-languages', 'languages', 'State language policy grants official recognition alongside English and Nepali to indigenous Lepcha (Róng ríng), Sikkimese Bhutia (Denzongkha) and Limbu as well as Rai, Gurung, Tamang, Sherpa, Magar, Newar and Sunwar documented across the 2011 Census C-16 mother-tongue records.', sources.census, sources.state),
      ],
    },
    {
      id: 'sk-teesta-gorge',
      title: 'Teesta gorges carving four thousand metres of relief',
      claims: [
        fact('sk-teesta-geography', 'geography', 'Wedged between Nepal, Tibet (China), Bhutan and West Bengal across barely a hundred kilometres north-to-south, Sikkim climbs abruptly from tropical Teesta and Rangeet river valleys near 300 metres up to Mount Kangchenjunga at 8,586 metres; extreme relief magnifies monsoon landslide and glacial-lake flood hazards along Teesta bridges and roads.', sources.state, sources.tourism),
      ],
      photograph: {
        imageId: 'sikkim-teesta-river-valley-sikkim-49169538',
        caption: 'Turquoise channel of the Teesta River carving deep forested mountain slopes in Sikkim. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'sk-dzongu-kangchenjunga',
      title: 'The Lepcha reserve of Dzongu beneath Kangchenjunga',
      claims: [
        fact('sk-dzongu-culture', 'culture', 'Protected by historical reserve laws north of the Teesta in Mangan district, Dzongu remains homeland to the indigenous Lepcha community (Mutanchi Rong Kup), whose oral cosmology reveres Kangchenjunga (Kongchen Kongchlo) while terraced orchards cultivate shade-grown GI-registered Large Cardamom (App. No. 376).', sources.khangchendzonga, sources.cardamomGi),
      ],
      photograph: {
        imageId: 'sikkim-mt-kanchendzonga-as-seen-from-lingthem-village-in-dzongu-186783171',
        caption: 'Snow-covered peaks of Mount Kangchenjunga rising above terraced slopes in the Dzongu Lepcha reserve. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'sk-rabdentse-chogyals',
      title: 'Stone foundations of the second Chogyal capital at Rabdentse',
      claims: [
        fact('sk-rabdentse-history', 'history', 'Preceded by the first Chogyal consecration at Yuksom in 1642, Rabdentse served as Sikkim’s royal capital from the late seventeenth century until early nineteenth-century Gorkha incursions; today its ASI-preserved stone ruins crown a forested ridge overlooking West Sikkim valleys.', sources.gyalshing, sources.khangchendzonga),
      ],
      photograph: {
        imageId: 'sikkim-rabdentse-ruins-sikkim-153332646',
        caption: 'Stone masonry walls and lawn-lined walkways of the historic Rabdentse palace ruins near Pelling. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'sk-pemayangtse-nyingma',
      title: 'Nyingma sanctuary and painted timber roofs at Pemayangtse',
      claims: [
        fact('sk-pemayangtse-architecture', 'architecture', 'Founded near Pelling in the late seventeenth to early eighteenth century under Lhatsun Chempo, Pemayangtse Monastery stands as a premier Nyingma monastic complex preserving gilded assembly halls and the seven-tiered wooden sculpture Sangdokpalri above steep valley slopes.', sources.gyalshing, sources.tourism),
      ],
      photograph: {
        imageId: 'sikkim-pemayangtse-monastery-pelling-west-sikkim-01-149566697',
        caption: 'Painted wooden eaves, gilded finials and stone facade of Pemayangtse Monastery in West Sikkim. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'sk-tashiding-holy-hill',
      title: 'Bhumchu waters and Pang Lhabsol sacred calendars',
      claims: [
        fact('sk-tashiding-festivals', 'festivals', 'Crowning a ridge confluence between the Rathong and Rangeet rivers, Tashiding Monastery anchors the first lunar month Bhumchu water-vase festival, while the statewide Pang Lhabsol observance unites Lepcha and Bhutia traditions in warrior Pangtoed Chaam ritual honouring Kangchenjunga as guardian deity.', sources.gyalshing, sources.state),
      ],
      photograph: {
        imageId: 'sikkim-tashiding-monastery-sikkim-dsc-0002-81864602',
        caption: 'Early morning sun touching the crimson and white exterior of Tashiding Monastery in West Sikkim. Web copy resized and recompressed.',
        width: 2400, height: 1601,
      },
    },
    {
      id: 'sk-rumtek-dharma-chakra',
      title: 'Karma Kagyu seat across the valley from Gangtok',
      claims: [
        fact('sk-rumtek-monastery', 'destinations', 'Opposite Gangtok across the Rani Khola valley, Rumtek Monastery (Dharmachakra Centre) was built in classic Tibetan monastic courtyard proportions during the 1960s by the sixteenth Gyalwa Karmapa, retaining gilded rooftops, monastic colleges and ceremonial courtyards open within scheduled visitor timings.', sources.gangtok, sources.tourism),
      ],
      photograph: {
        imageId: 'sikkim-rumtek-monastery-26461925',
        caption: 'Monks walking across the stone courtyard in front of the polychrome timber facade of Rumtek Monastery. Web copy recompressed.',
        width: 1818, height: 1204,
      },
    },
    {
      id: 'sk-namgyal-tibetology',
      title: 'Archives and traditional Sikkimese facade at Deorali',
      claims: [
        fact('sk-namgyal-institute', 'arts', 'Opened in Deorali, Gangtok in 1958 beneath stepped Sikkimese eaves, the Namgyal Institute of Tibetology curates rare Sanskrit, Tibetan and Lepcha manuscripts, ritual metalware and painted silk thangkas alongside Himalayan Buddhist scholarship.', sources.cultureNit, sources.gangtok),
      ],
      photograph: {
        imageId: 'sikkim-namgyal-institute-of-tibetology-in-gangtok-east-sikkim-06-149447105',
        caption: 'Stepped Sikkimese roofline and whitewashed stone bays of the Namgyal Institute of Tibetology in Gangtok. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'sk-khecheopalri-ramsar',
      title: 'Sacred bog-rimmed waters at Khachoedpalri',
      claims: [
        fact('sk-khecheopalri-wetland', 'nature', 'Designated Sikkim’s first Ramsar Wetland of International Importance on 15 July 2024 (Site No. 2560, 172 hectares), sacred forested Khachoedpalri (Khecheopalri) Lake in West Sikkim draws Buddhist and Hindu pilgrims while harbouring sensitive peat-bog aquatic habitats—keep strictly to wooden viewing jetties without disturbing the lake margins.', sources.khecheopalri, sources.gyalshing),
      ],
      photograph: {
        imageId: 'sikkim-khecheopalri-lake-west-sikkim-district-01-149637714',
        caption: 'Tranquil bog-fringed basin of sacred Khecheopalri Lake set inside West Sikkim forest. Web copy resized and recompressed.',
        width: 2400, height: 1024,
      },
    },
    {
      id: 'sk-rhododendron-shingba',
      title: 'UNESCO Mixed Heritage and organic mountain farming',
      claims: [
        fact('sk-khangchendzonga-mixed', 'nature', 'Inscribed in 2016 as India’s first UNESCO Mixed World Heritage property (Site No. 1513), Khangchendzonga National Park bridges alpine rhododendron zones, blue sheep and snow leopard habitat with sacred peaks, while surrounding smallholders sustain India’s pioneering certified 100% organic agricultural transition across cardamom, ginger, buckwheat and Temi tea.', sources.khangchendzonga, sources.cardamomGi),
        fact('sk-organic-livelihoods', 'livelihoods', 'From mid-elevation alder-shaded large cardamom groves to single-estate highland tea terraces at Temi and certified organic vegetable terraces, farming communities manage steep slopes without synthetic agrochemicals.', sources.cardamomGi, sources.state),
      ],
      photograph: {
        imageId: 'sikkim-rhododendron-sikkim-32990959',
        caption: 'Cluster of bright pink alpine rhododendron blossoms photographed in North Sikkim. Web copy resized and recompressed.',
        width: 2400, height: 1735,
      },
    },
    {
      id: 'sk-yumthang-high-valleys',
      title: 'Dzumsa governance and alpine valleys of Lachung and Yumthang',
      claims: [
        fact('sk-dzumsa-experiences', 'experiences', 'High along the Lachung river gorge near 3,564 metres, the rhododendron meadows of Yumthang Valley and neighbouring Lachen–Lachung pastures remain governed by the traditional Dzumsa community councils legally recognised within Sikkim’s local governance to schedule grazing, firewood cuts and seasonal transhumance.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'sikkim-sikkim-yamtham-valley-136873013',
        caption: 'Boulder-strewn river flat ringed by steep glaciated valley walls at Yumthang in North Sikkim. Web copy resized and recompressed.',
        width: 2400, height: 1107,
      },
    },
    {
      id: 'sk-mg-marg-and-kitchens',
      title: 'MG Marg promenade and fermented mountain kitchens',
      claims: [
        fact('sk-cuisine-table', 'cuisine', 'Gangtok’s car-free pedestrian heart along MG Marg connects urban kitchens serving Sikkim’s multi-community diet: steamed stuffed momos and thukpa broths alongside Indigenous fermented kinema soybean curry, sun-dried mustard leaf gundruk, sour radish sinki, wild ningro fern shoots with chhurpi cheese and crisp fried rice-flour sel roti.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'sikkim-m-g-marg-gangtok-01-77565375',
        caption: 'Pedestrian promenade lined with shops and ornamental street lamps along MG Marg in Gangtok. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'sk-permits-and-access',
      title: 'Restricted border zones, documentation and road checks',
      claims: [
        fact('sk-entry-advice', 'practical', 'Checked 15 December 2026. Domestic Indian tourists do not need a permit for Gangtok, Pelling or South/West Sikkim, but must arrange Protected Area Permits at least a day ahead through registered operators for Tsomgo Lake, Nathula Pass, Yumthang, Lachen–Gurudongmar and Dzongu—carrying Voter ID, Passport or Driving Licence (Aadhaar/PAN are invalid at border posts). Foreign nationals require an online Restricted/Inner Line Permit (RAP/ILP) to enter Sikkim plus group permits via licensed operators, while Nathula and Gurudongmar remain restricted to Indian citizens. Check Teesta highway landslide notices during monsoon.', sources.tourism, sources.frro),
      ],
    },
  ],
};
