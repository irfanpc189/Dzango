import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'West Bengal Department of Industry · Demography', url: 'https://industry.wb.gov.in/Demography.html' },
  map: { label: 'Survey of India · West Bengal state map, 2025', url: 'https://surveyofindia.gov.in/UserFiles/files/WEST%20BENGAL%20STATE%20MAP_ENGLISH_1ST_2025%281%29.pdf' },
  history: { label: 'West Bengal Legislative Assembly Library · Historical overview', url: 'https://lalib.wb.gov.in/showOverview' },
  census: { label: 'Census of India · West Bengal mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10226' },
  linguistic: { label: 'People’s Archive of Rural India · Linguistic Survey of West Bengal', url: 'https://wagtail.ruralindiaonline.org/en/library/resource/linguistic-survey-of-india---west-bengal-part-i/' },
  puja: { label: 'UNESCO Intangible Cultural Heritage · Durga Puja in Kolkata', url: 'https://ich.unesco.org/en/RL/durga-puja-in-kolkata-00703' },
  bishnupur: { label: 'Bankura district · Bishnupur', url: 'https://bankura.gov.in/tourist-place/bishnupur/' },
  terracotta: { label: 'Asia InCH · Terracotta of Bankura', url: 'https://asiainch.org/craft/clay-and-terracotta-of-bankura-west-bengal/' },
  panchmura: { label: 'Census of India · Panchmura terracotta craft monograph, 1971', url: 'https://censusindia.gov.in/nada/index.php/catalog/30937' },
  forest: { label: 'UNESCO World Heritage Centre · Sundarbans National Park', url: 'https://whc.unesco.org/en/list/452/' },
  rail: { label: 'UNESCO World Heritage Centre · Mountain Railways of India', url: 'https://whc.unesco.org/en/list/944/' },
  tea: { label: 'National Portal of India · Darjeeling tea', url: 'https://www.india.gov.in/explore-india/odop/details/darjeeling-tea' },
  teaGi: { label: 'Intellectual Property India · Darjeeling tea registration', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/1' },
  port: { label: 'Syama Prasad Mookerjee Port Authority · Kolkata and river port', url: 'https://smportkolkata.shipping.gov.in/smpk/en/' },
  murshidabad: { label: 'National Culture Fund · Hazarduari Palace', url: 'https://ncf.nic.in/projects/ongoing-projects/hazarduari-palace' },
  food: { label: 'Uttarakhand Open University · Regional Cuisines of India II', url: 'https://www.uou.ac.in/sites/default/files/slm/BHM-602AT.pdf#page=96' },
  music: { label: 'Oxford University Press · Children singing in West Bengal', url: 'https://academic.oup.com/edited-volume/35194/chapter/299588294' },
  folk: { label: 'Contact Base · Cultural industries in West Bengal, 2017–18', url: 'https://api.banglanatak.com/wp-content/uploads/2020/09/Contact-Base-Annual-Report_2017-2018.pdf' },
  hubs: { label: 'Bengal Folklibrary · Baul hubs of Bengal', url: 'https://folklibrary.com/uploads/download/1699341746.pdf#page=4' },
  jaldapara: { label: 'Alipurduar district · Jaldapara National Park', url: 'https://alipurduar.gov.in/tourist-place/jaldapara/' },
  govfolk: { label: 'Government of West Bengal · Music and dance', url: 'https://wb.gov.in/our-culture-music-and-dance.aspx' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const westBengal: RegionalEntry = {
  sections: [
    {
      id: 'wb-region-and-languages',
      title: 'Between the Himalayan slopes and the delta',
      claims: [
        fact('wb-state-and-partition', 'identity', 'West Bengal took its present name in the context of Bengal’s partition in 1947. Today the state stretches from Himalayan foothills and tea districts through plains and older river towns to tidal islands. Its capital Kolkata is one centre within that longer north-to-south geography.', sources.state, sources.history),
        fact('wb-seasonal-river-geography', 'geography', 'The Hooghly runs through the lower plains while the Sundarbans occupy part of the delta along the Bay of Bengal. Rain and discharge change river conditions during the monsoon. The tidal channels have their own daily rhythms and should be read at the scale of individual crossings.', sources.map, sources.forest),
        fact('wb-mother-tongues-2011', 'languages', 'Bengali is the largest mother-tongue category for West Bengal in the 2011 Census. The returns also include languages with different concentrations, such as Nepali in hill areas and Santali in parts of western Bengal. District references and their dates matter when comparing those patterns.', sources.census, sources.linguistic),
      ],
    },
    {
      id: 'wb-hooghly-crossings',
      title: 'The Hooghly between Kolkata and Howrah',
      claims: [
        fact('wb-working-river', 'experiences', 'From either riverbank, the crossing between Kolkata and Howrah brings together bridges, passenger movement and the working river. The port authority’s Kolkata and Haldia operations help explain why navigation and transport remain part of the river’s contemporary history.', sources.map, sources.port),
      ],
      photograph: {
        imageId: 'west-bengal-hooghly-river-and-the-howrah-bridge-kolkata-india-101410844',
        caption: 'People work on the Hooghly riverbank below the steel span of Howrah Bridge. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'wb-hazarduari-palace',
      title: 'Murshidabad beyond the capital',
      claims: [
        fact('wb-hazarduari-history', 'history', 'Hazarduari Palace in Murshidabad is part of the architectural and museum record of this earlier centre of political power. Its long approach, symmetrical frontage and present collections offer different kinds of evidence about patronage, collecting and the nineteenth-century town.', sources.murshidabad, sources.history),
      ],
      photograph: {
        imageId: 'west-bengal-hazarduari-murshidabad-west-bengal-93741543',
        caption: 'A cannon stands in the foreground of Hazarduari Palace at Murshidabad. Web copy resized and recompressed.',
        width: 2400, height: 1337,
      },
    },
    {
      id: 'wb-bishnupur-rasmancha',
      title: 'Brick and arches at Bishnupur',
      claims: [
        fact('wb-rasmancha-design', 'architecture', 'The Rasmancha at Bishnupur has a rising roof above repeated rows of arches. Move around the perimeter to see how the openings, brickwork and mass of the roof fit together. The town’s temple cluster rewards comparing structures instead of treating one building as representative of all of them.', sources.bishnupur),
      ],
      photograph: {
        imageId: 'west-bengal-rasmancha-temple-of-bishnupur-west-bengal-india-175238196',
        caption: 'Repeated brick arches support the broad pyramidal roof of Rasmancha at Bishnupur. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'wb-panchmura-terracotta',
      title: 'Clay forms in Panchmura',
      claims: [
        fact('wb-bankura-horse', 'arts', 'Panchmura is associated with the Bankura terracotta horse. The form is built by shaping and joining clay parts before firing. The 1971 craft monograph documents a stage in this working tradition, while newer craft records help place the objects in continuing workshop practice.', sources.terracotta, sources.panchmura),
      ],
      photograph: {
        imageId: 'west-bengal-terracotta-horses-of-bankura-203885998',
        caption: 'A group of reddish Bankura terracotta horses with raised collars and pointed ears. Web copy resized and recompressed.',
        width: 2400, height: 1713,
      },
    },
    {
      id: 'wb-kumartuli-workshops',
      title: 'Before the festival opens',
      claims: [
        fact('wb-kumartuli-idol-making', 'livelihoods', 'Kolkata’s Durga Puja begins in workshops well before neighbourhood displays open. Clay modelling, drying, colouring and the coordination of transport shape the schedule. A workshop image records work in progress, where scaffolding and unfinished figures still show how the display is being made.', sources.puja),
      ],
      photograph: {
        imageId: 'west-bengal-durga-puja-in-kolkata-west-bengal-146022789',
        caption: 'Painted figures of Durga and other deities stand together before Kolkata Durga Puja. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'wb-durga-public',
      title: 'The temporary city of Durga Puja',
      claims: [
        fact('wb-durga-puja-kolkata', 'festivals', 'Kolkata’s Durga Puja involves temporary pandals, worship, neighbourhood organisation and public movement between installations. UNESCO’s inscription uses the Kolkata celebration as its focus. The festival reorders ordinary streets for a short period each year.', sources.puja),
      ],
      photograph: {
        imageId: 'west-bengal-durga-puja-festival-kolkata-october-2022-189190884',
        caption: 'An illuminated Durga Puja pandal in Kolkata with a deity at the far end. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'wb-bauls',
      title: 'Singing across the districts',
      claims: [
        fact('wb-baul-performance', 'culture', 'Baul song belongs to a wider Bengali musical landscape. A live performance brings poetry, voice and instrumental accompaniment together, with settings ranging from local gatherings to public programmes. The folk archive links the practice to several groups and places across the state.', sources.govfolk, sources.hubs, sources.music, sources.folk),
      ],
      photograph: {
        imageId: 'west-bengal-baul-artists-of-west-bengal-133894725',
        caption: 'Baul performers in West Bengal walk and play instruments beneath a decorated arch. Web copy resized and recompressed.',
        width: 2400, height: 1847,
      },
    },
    {
      id: 'wb-fish-and-mustard',
      title: 'Fish, mustard and the meal',
      claims: [
        fact('wb-mustard-fish', 'cuisine', 'Mustard is used in several Bengali fish preparations. Hilsa cooked with mustard is one example, but the kind of fish, the treatment of the mustard and the accompaniments differ. Rice commonly gives the dish its place in a meal.', sources.food),
      ],
      photograph: {
        imageId: 'west-bengal-bengali-feast-platter-101735399',
        caption: "A celebratory Bengali feast pairing steamed rice, fish curry, dal, fritters and sweets. Web copy resized and recompressed.",
        width: 1800,
        height: 1350,
      },
    },
    {
      id: 'wb-darjeeling-tea',
      title: 'Leaf and work in the Darjeeling hills',
      claims: [
        fact('wb-darjeeling-tea-register', 'livelihoods', 'Darjeeling tea’s geographical indication connects the name to a defined production area and a set of eligible gardens. The leaf that reaches a cup has passed through field work and processing. Both stages matter when looking at the hills as a working landscape.', sources.tea, sources.teaGi),
      ],
      photograph: {
        imageId: 'west-bengal-darjeeling-tea-processing-facility-7353737336-69552832',
        caption: 'Workers sit beside a spread of tea leaves at a Darjeeling processing facility. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'wb-mountain-rail',
      title: 'Railway geometry in hill towns',
      claims: [
        fact('wb-darjeeling-railway', 'destinations', 'The Darjeeling Himalayan Railway is part of UNESCO’s Mountain Railways of India listing. Its narrow-gauge route negotiates steep slopes, roads and settled areas. Watching a train approach a bend makes the relation between track and town visible.', sources.rail),
      ],
      photograph: {
        imageId: 'west-bengal-the-iconic-steam-locomotives-of-the-darjeeling-himalayan-railway-109649191',
        caption: 'Two narrow-gauge steam locomotives on the Darjeeling Himalayan Railway at night. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'wb-sundarbans-channels',
      title: 'Tide and mangroves in the Sundarbans',
      claims: [
        fact('wb-sundarbans-mangroves', 'nature', 'The Indian Sundarbans National Park protects part of the large tidal mangrove system shared across the international border. Mudflats, rivers and mangrove stands change with water level. The park boundary and the much larger delta are useful at different scales.', sources.forest),
      ],
      photograph: {
        imageId: 'west-bengal-mangrove-vegetation-of-sundarban-west-bengal-india-12-180769661',
        caption: 'Dense mangroves line a tidal channel in the West Bengal Sundarbans. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'wb-jaldapara-grassland',
      title: 'Grassland at the Himalayan foothills',
      claims: [
        fact('wb-jaldapara-rhinoceros', 'nature', 'Jaldapara National Park in the northern foothill plains supports the greater one-horned rhinoceros. Grassland and riverine forest make this habitat distinct from the tidal mangrove forests farther south.', sources.jaldapara),
        fact('wb-river-and-rail-access', 'practical', 'Confirm the current services, permitted access points and weather conditions separately for the mangroves and the hill railway. A timetable on one route cannot account for tide, rain or temporary work on another.', sources.forest, sources.rail, sources.port),
      ],
      photograph: {
        imageId: 'west-bengal-rhinoceros-in-jaldapara-49685673',
        caption: 'A greater one-horned rhinoceros lowers its head in a grassy clearing at Jaldapara. Web copy recompressed.',
        width: 1920, height: 1080,
      },
    },
  ],
};
