import type { ImageId } from './images';

export type FactSource = { label: string; url: `https://${string}` };
export type VerifiedFact<T> = { value: T; sources: FactSource[]; lastVerified: string; note?: string };
export type NearbyEditorial = { id: string; blurb: string }[];
export type Treasure = 'places'|'culture'|'food'|'nature'|'stories';
export type Destination = {
  id: string;
  status: 'draft' | 'published';
  tier: 'flagship' | 'standard' | 'light';
  title: string;
  name?: string;
  state: string;
  region?: string;
  treasures?: string[];
  treasureTags?: Treasure[];
  moods?: string[];
  tagline?: string;
  lastVerified?: string;
  quickFacts?: {
    idealDuration?: string;
    bestSeason?: string;
    nearestAirport?: string;
    nearestRailway?: string;
    languages?: string[];
    budget?: { budget: string; mid: string; comfort: string };
  };
  facts?: {
    bestSeason?: VerifiedFact<{ summary: string; months?: number[] }>;
    nearestAirport?: VerifiedFact<{ name: string; city?: string; iata: string; alternative?: { name: string; iata: string }; summary?: string }>;
    nearestRailway?: VerifiedFact<{ station: string; summary?: string }>;
    roads?: VerifiedFact<{ summary: string }>;
    permits?: VerifiedFact<{ summary: string }>;
    altitude?: VerifiedFact<{ leh: string; khardungLa: string; advice: string }>;
  };
  images?: ImageId[];
  gallery?: ImageId[];
  whyVisit?: string[];
  editorial?: { thingsToDo?: { title: string; body: string }[]; nearby?: NearbyEditorial };
  nearby?: string[];
};
export const destinations: Destination[] = [{ id:'ladakh', status:'published', tier:'flagship', title:'Ladakh', state:'ladakh', region:'North', treasures:['places','nature','stories'], moods:['Mountains','Offbeat'], tagline:'Where the high desert opens into sky.', lastVerified:'2026-11-03', quickFacts:{idealDuration:'',bestSeason:'',nearestAirport:'',nearestRailway:'',languages:['Ladakhi','Hindi','English'],budget:{budget:'',mid:'',comfort:''}}, facts:{
  nearestAirport:{value:{name:'Kushok Bakula Rimpochee Airport',city:'Leh',iata:'IXL'},sources:[{label:'Leh Ladakh India - How to reach',url:'https://www.lehladakhindia.com/how-to-reach/'},{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-11-09'},
  nearestRailway:{value:{station:'Jammu Tawi',summary:'No train runs to Leh. Jammu Tawi is the usual railhead, roughly 700 km or more by road (about two days via Srinagar, Zoji La and Kargil).'},note:'A Bhanupli-Leh rail line is under construction.',sources:[{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'},{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'}],lastVerified:'2026-11-09'},
  bestSeason:{value:{summary:'June to September is the most comfortable window; May and October are possible depending on road conditions. Roads close in winter, when flying is the main way in.',months:[6,7,8,9]},sources:[{label:'Discover with Dheeraj - Alchi guide',url:'https://discoverwithdheeraj.com/alchi-monastery-travel-guide-leh-ladakh'},{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'}],lastVerified:'2026-11-09'},
  roads:{value:{summary:'Manali-Leh usually opens around mid to late May and stays open until September or October. Srinagar-Leh is roughly open from May or June to October. Both close in winter; avalanches near Zoji La blocked the Srinagar-Leh highway on 27 March 2026.'},note:'Check live road status close to your travel dates.',sources:[{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'},{label:'Aertrip - Ladakh by road',url:'https://blog.aertrip.com/?p=2695'}],lastVerified:'2026-11-09'},
  permits:{value:{summary:'Inner areas such as Nubra Valley, Pangong Tso and Tso Moriri need a tourist fee receipt from the Leh administration (foreign nationals need a Protected Area Permit). Fees and rules change, so confirm on the official portal before you travel.'},note:'Do not show specific fee amounts or say whether an Inner Line Permit is required for Indian citizens; sources disagree.',sources:[{label:'Leh District Tourists Management System (official portal)',url:'https://www.lahdclehpermit.in/'},{label:'Leh district administration - green fee notice',url:'https://leh.nic.in/green-fee-shall-continue-to-remain-in-effect-for-domestic-tourists-visiting-leh/'}],lastVerified:'2026-11-09'},
  altitude:{value:{leh:'about 3,500 m',khardungLa:'5,359 m',advice:'Plan at least two days of rest in Leh before going higher. For symptoms and medical guidance, follow official health advice.'},sources:[{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-11-09'}}, images:['ladakh-pangong-tso-ladakh'], treasureTags:['places','culture','nature'], whyVisit:['Ladakh is a high-altitude desert where the sky does most of the talking. Mountains rise bare and colour-shifting from river valleys, white stupas stand against rock, and monasteries cling to ridgelines above villages of barley and apricot trees. The air is thin and the horizon is huge, so the pace here slows down on its own. Come for the landscapes, stay for the Buddhist culture that still runs daily life, and leave with the kind of quiet you do not find in many places.'], editorial:{thingsToDo:[{title:"Wander Leh's old town.",body:'Follow the lanes below the palace, stopping for tea and bread, and let the first days be slow while your body adjusts to the height.'},{title:'Visit a monastery at dawn.',body:'Thiksey, Hemis and Alchi each feel different, from hilltop grandeur to quiet painted rooms.'},{title:'Cross a high pass into Nubra.',body:'The road over Khardung La is an event in itself, and the valley beyond feels like another country.'},{title:"Spend an evening in Nubra's dunes.",body:'Cold desert, river and snow peaks sit within sight of each other.'},{title:'Sit by Pangong Tso.',body:'Watch the lake change colour as the light moves, and do very little else.'},{title:'Look up.',body:"The sky is dark and clear here, and Hanle is known for its stargazing."}],nearby:[{id:'leh',blurb:'The capital is where most journeys begin. Prayer flags, a hilltop palace and cafés in the old bazaar make it an easy place to arrive in. Treat it as your base for acclimatising, then for day trips to monasteries in the Indus Valley.'},{id:'nubra-valley',blurb:'Reached over Khardung La, Nubra is greener and gentler than the rocky country around Leh. Villages, monasteries such as Diskit, and a strip of sand dunes lie along the rivers, with snow peaks standing behind. It is a landscape of contrasts packed into a small valley.'},{id:'pangong-lake',blurb:'A long, narrow high-altitude lake whose colour moves between blues and greens through the day. Go for the light, the silence and the sense of how far you have come.'}]}, nearby:['leh','nubra-valley','pangong-lake']}];
destinations.push(
  { id: 'alleppey', status: 'published', tier: 'standard', title: 'Alleppey', state: 'kerala', region: '', treasures: [], moods: [], tagline: '', lastVerified: '', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'October to March is the best time, when the weather is cool and pleasant. The monsoon (June to September) brings heavy rain that may limit some activities.', months: [10,11,12,1,2,3] }, sources: [{ label: 'Kerala Tourism - Alappuzha', url: 'https://www.keralatourism.org/destination/alappuzha-beach/60' }], lastVerified: '2026-11-11' }, nearestAirport: { value: { name: 'Cochin International Airport', iata: 'COK', city: 'Alappuzha' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11', note: 'Roughly 85 km from Alappuzha.' }, nearestRailway: { value: { station: 'Alappuzha' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11' } }, images:['kerala-alleppey-backwaters'], treasureTags:['places','nature','food'], whyVisit: ['Alleppey is a place that moves at the speed of water. Canals thread through paddy fields and coconut groves, and life happens along the banks: washing on the steps, children heading to school by boat, fishermen out before the light. You come for the backwaters, but what stays with you is the quiet between the sounds of paddles, birds and temple bells. It is easy to arrive with a list and end up with none, content to watch the green slide past.'], editorial: { thingsToDo: [{ title: 'Drift through the backwaters', body: "Take a houseboat, or choose a smaller canoe to reach the narrower channels where the big boats don't go." }, { title: 'Walk a village lane', body: 'Follow a path between the water and the fields and see how the canal works as the main road.' }, { title: 'Eat by the water', body: "Try freshly cooked fish and rice in a small local kitchen, and let the day's catch decide the menu." }, { title: 'Spend an evening on the beach', body: "Watch the light fade and the town's old pier and lighthouse slowly turn to silhouettes." }, { title: 'Look up at dusk', body: "Birds head home over the water, and it's a good moment to put the camera down." }], nearby: [{ id: 'kumarakom', blurb: 'Birdlife and quiet lake edges, a softer extension of the same backwater world.' }, { id: 'marari-beach', blurb: 'A calmer stretch of coast, for when you want sand after the water.' }, { id: 'kochi', blurb: 'Where many journeys begin or end, with old streets, galleries and harbour views.' }] }, nearby: [] },
  { id: 'cherrapunji', status: 'published', tier: 'standard', title: 'Cherrapunji (Sohra)', state: 'meghalaya', region: '', treasures: [], moods: [], tagline: '', lastVerified: '', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'November to February is the driest and clearest season, good for views, treks and caves. June to September brings the waterfalls to full flow, with heavy rain, possible delays and cloud-hidden views.', months: [11,12,1,2,6,7,8,9] }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }, { label: 'WanderOn - Best time to visit Cherrapunji', url: 'https://wanderon.in/india-trips/meghalaya/best-time-to-visit-cherrapunji' }], lastVerified: '2026-11-11', note: 'The best season depends on whether you want clear views or full waterfalls.' }, nearestAirport: { value: { name: 'Shillong Airport', iata: 'SHL', alternative: { name: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati', iata: 'GAU' }, city: 'Shillong' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }, { label: 'India Guide - Cherrapunji', url: 'https://notify.india-guide.in/plan-a-trip/cherrapunji' }], lastVerified: '2026-11-11', note: "Shillong's airport is small with limited flights; many travellers fly into Guwahati. Cherrapunji is about 55 km from Shillong by road. Confirm flight availability before booking." }, nearestRailway: { value: { station: 'Guwahati (GHY)', summary: 'There is no railway station in Meghalaya; Guwahati is the nearest major railhead, followed by a road journey via Shillong.' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }], lastVerified: '2026-11-11' }, permits: { value: { summary: 'Meghalaya visitor registration rules are changing. Check Meghalaya Tourism for current requirements before travel.' }, sources: [{ label: 'The Shillong Times - virtual ILP (11 Jul 2026)', url: 'https://theshillongtimes.com/2026/07/11/meghalaya-all-set-to-introduce-virtual-ilp-for-tourists-visitors/' }, { label: 'Discover with Dheeraj - Meghalaya travel guide 2026', url: 'https://discoverwithdheeraj.com/meghalaya-travel-guide-2026/' }], lastVerified: '2026-11-11', note: 'Rules are in flux; this does not state whether a permit is required.' } }, images:['meghalaya-cherrapunji-waterfall'], treasureTags:['places','nature','culture'], whyVisit: ['Cherrapunji sits on a plateau edge where clouds roll in below you and the land drops away into green. Water is the story here: it pours off cliffs, gathers in pools, and shapes how people have lived and built for generations. Khasi villages, living root bridges and caves sit within reach of each other, so a few days can feel like a long journey. Come ready to walk, to get a little damp, and to let the weather be part of the plan.'], editorial: { thingsToDo: [{ title: 'Stand at a waterfall viewpoint', body: 'Watch how a fall changes as clouds open and close around it.' }, { title: 'Cross a living root bridge', body: 'These bridges are grown from the roots of living trees, which people have guided over time, and you walk on something that has been patiently shaped.' }, { title: 'Go underground', body: "Cave passages in the area are open to explore, so wear shoes you don't mind getting wet." }, { title: 'Walk into the villages', body: 'Move slowly through markets and lanes, and try the local snacks and fresh oranges where they are in season.' }, { title: 'Look out over the plains', body: 'On a clear day the viewpoints open onto a broad, distant landscape, and it is worth waiting for the clouds to move.' }], nearby: [{ id: 'shillong', blurb: 'The state capital, with cafés, markets and a lively music scene, and often a base for exploring the region.' }, { id: 'nongriat', blurb: 'A village reached on foot, known for its double-decker living root bridge.' }, { id: 'mawsmai', blurb: 'A village area with caves and waterfalls, easy to combine with a Cherrapunji day.' }] }, nearby: [] },
  {
    id: 'varanasi',
    status: 'draft',
    tier: 'standard',
    title: 'Varanasi',
    name: 'Varanasi',
    state: 'uttar-pradesh',
    treasureTags: ['culture', 'stories'],
    images: [],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the most comfortable season, with cool, dry weather. April to June is very hot, and in the monsoon the Ganges rises and can flood the lower ghats.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Lonely Planet - Guide to Varanasi', url: 'https://www.lonelyplanet.com/articles/guide-to-varanasi' },
          { label: 'Audley Travel - Varanasi', url: 'https://www.audleytravel.com/us/india/places-to-go/varanasi' },
          { label: 'Skyscanner - Places to visit in Varanasi', url: 'https://www.skyscanner.co.in/news/places-to-visit-in-varanasi' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Lal Bahadur Shastri International Airport',
          iata: 'VNS',
          summary: 'Roughly 22 to 25 km from the city centre.',
        },
        sources: [
          { label: 'Incredible India - Varanasi', url: 'https://incredibleindia.gov.in/en/uttar-pradesh/varanasi' },
          { label: 'Uttar Pradesh Tourism - Varanasi', url: 'https://upstdc.co.in/website/varanasi_tourism.aspx' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Varanasi Junction (BSB)',
          summary: 'Varanasi Junction is the main railhead.',
        },
        sources: [
          { label: 'Incredible India - Varanasi', url: 'https://incredibleindia.gov.in/en/uttar-pradesh/varanasi' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    whyVisit: [
      'Varanasi is a city you experience at the river. Stone steps run down to the Ganga, and the day is organised around it: bathing and prayer at dawn, boats drifting past in the soft light, music and ritual as evening arrives. Behind the ghats, the old lanes twist through temples, silk workshops and tea stalls, and nothing about the pace is hurried. Come to watch more than to tick off sights, and treat it as a living place of worship as much as a destination.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Watch the river at dawn', body: 'Take a boat or simply sit on the steps as the light changes and the day begins.' },
        { title: 'Walk the old lanes', body: 'Follow the narrow streets behind the ghats and let the sounds and smells lead the way.' },
        { title: 'Attend the evening aarti', body: 'Join the crowd by the river for the lamp ceremony, and arrive early to find a place.' },
        { title: 'Visit Sarnath', body: 'Spend a quieter half day among the ruins and the museum on the edge of the city.' },
        { title: 'Taste the local snacks', body: 'Sit at a small stall for tea, sweets and street food in the old city.' },
      ],
      nearby: [
        { id: 'sarnath', blurb: 'A quieter site on the edge of the city, with ruins and a museum.' },
        { id: 'assi-ghat', blurb: 'The southern ghat, known for calm mornings.' },
        { id: 'bharat-kala-bhavan', blurb: 'A museum of art and archaeology inside the Banaras Hindu University campus.' },
      ],
    },
    nearby: ['sarnath', 'assi-ghat', 'bharat-kala-bhavan'],
  },
  {
    id: 'jaipur',
    status: 'draft',
    tier: 'standard',
    title: 'Jaipur',
    name: 'Jaipur',
    state: 'rajasthan',
    treasureTags: ['places', 'culture', 'food'],
    images: [],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the most comfortable season. Summers are very hot, so April to June is best avoided.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Bajaj Finserv - Best time to visit Jaipur', url: 'https://www.bajajfinserv.in/insurance/best-time-to-visit-jaipur' },
          { label: 'Way to India - Jaipur', url: 'https://www.waytoindia.com/travel-guide/rajasthan/jaipur' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Jaipur International Airport',
          iata: 'JAI',
          summary: 'In Sanganer, roughly 12 km from the city centre.',
        },
        sources: [
          { label: 'Incredible India - Jaipur', url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur' },
          { label: 'MakeMyTrip - Jaipur quick travel guide', url: 'https://www.makemytrip.com/blog/jaipur-quick-travel-guide' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Jaipur Junction (JP)',
        },
        sources: [
          { label: 'Incredible India - Jaipur', url: 'https://www.incredibleindia.gov.in/en/rajasthan/jaipur' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    whyVisit: [
      'Jaipur is a city of palaces, bazaars and rose-pink walls. Forts rise on the hills around it, and the old city fills with the sound of shopkeepers, textile printers and metalworkers. It is a place for slow looking: carved balconies, painted gateways, courtyards that open without warning. Come for the architecture and stay for the food and the craft markets.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk the old city', body: 'Follow the bazaars and gateways in the morning, before the streets fill up.' },
        { title: 'Visit a hill fort', body: 'Climb or ride up to a fort and look back over the city.' },
        { title: 'See the observatory', body: 'Spend time among the huge stone instruments of the Jantar Mantar.' },
        { title: 'Browse the craft markets', body: 'Look for block-printed textiles, jewellery and handmade shoes.' },
        { title: 'Eat at a local kitchen', body: 'Try regional Rajasthani dishes and sweets, ideally somewhere locals go.' },
      ],
      nearby: [
        { id: 'sariska', blurb: 'A tiger reserve in the Aravalli hills, reached by road.' },
        { id: 'sambhar-lake', blurb: 'A large salt lake, usually visited as a day trip.' },
        { id: 'alwar', blurb: 'A fort town on the way between Jaipur and Delhi.' },
      ],
    },
    nearby: ['sariska', 'sambhar-lake', 'alwar'],
  },
  {
    id: 'hampi',
    status: 'draft',
    tier: 'standard',
    title: 'Hampi',
    name: 'Hampi',
    state: 'karnataka',
    treasureTags: ['places', 'culture', 'stories'],
    images: [],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February is the usual recommendation, and some guides extend it from September to March. Summers are hot.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Tusk Travel - Hampi', url: 'https://www.tusktravel.com/blog/?p=52853' },
          { label: 'TravelTriangle - Hampi', url: 'https://traveltriangle.com/karnataka-tourism/hampi/how-to-reach' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Jindal Vijayanagar Airport',
          city: 'Toranagallu',
          iata: 'VDY',
          alternative: { name: 'Hubballi Airport', iata: 'HBX' },
          summary: 'The closest airport, roughly 32 to 40 km away, with limited flights. Hubballi is about 145 km away and has more connections.',
        },
        note: 'Confirm flight availability before booking.',
        sources: [
          { label: 'Karnataka Tourism - Hampi Utsav', url: 'https://www.karnatakatourism.org/destinations/hampi-utsav/' },
          { label: 'Incredible India - Hampi', url: 'https://www.incredibleindia.gov.in/en/destinations/karnataka/hampi' },
          { label: 'HappyFares - Nearest airport to Hampi', url: 'https://www.happyfares.in/flights/flights-to-hampi' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Hosapete (Hospet) Junction (HPT)',
          summary: 'About 13 km from Hampi, with local buses and autos to the ruins.',
        },
        sources: [
          { label: 'Karnataka Tourism - Hampi Utsav', url: 'https://www.karnatakatourism.org/destinations/hampi-utsav/' },
          { label: 'Holidify - How to reach Hampi', url: 'https://www.holidify.com/places/hampi/how-to-reach.html' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    whyVisit: [
      'Hampi is a landscape first: huge boulders piled along the Tungabhadra, banana fields, and the stone ruins of the Vijayanagara city scattered between them. Temples, bazaar streets and royal enclosures sit within easy reach of each other, so a day on foot or by bicycle can cover a surprising amount. Come early, when the stone is cool and the light is low, and leave time to simply sit on a hilltop.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Explore the ruins early', body: 'Start at sunrise, before the heat, and let the temples and enclosures unfold.' },
        { title: 'Climb a hill for sunset', body: 'Choose a rocky hilltop and settle in as the light turns gold.' },
        { title: 'Cross the river', body: 'Take a coracle or boat across the Tungabhadra for a different view of the site.' },
        { title: 'Cycle between sites', body: 'Rent a bicycle and follow the lanes between temples, fields and boulders.' },
        { title: 'Walk the temple street', body: 'Stroll the old market street that leads to the main temple.' },
      ],
      nearby: [
        { id: 'hosapete', blurb: 'The nearest town and railhead, with buses to the ruins.' },
        { id: 'daroji-sloth-bear-sanctuary', blurb: 'A wildlife sanctuary a short drive from the site.' },
        { id: 'vitthala-temple', blurb: 'A temple complex within the Hampi site.' },
      ],
    },
    nearby: ['hosapete', 'daroji-sloth-bear-sanctuary', 'vitthala-temple'],
  },
  {
    id: 'amritsar',
    status: 'draft',
    tier: 'standard',
    title: 'Amritsar',
    name: 'Amritsar',
    state: 'punjab',
    treasureTags: ['culture', 'food'],
    images: [],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the most comfortable season. Winter nights can be cold.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'MakeMyTrip - Amritsar', url: 'https://www.makemytrip.com/tripideas/places/amritsar' },
          { label: 'Incredible India - Amritsar', url: 'https://www.incredibleindia.gov.in/en/punjab/amritsar' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Sri Guru Ram Dass Jee International Airport',
          iata: 'ATQ',
          summary: 'About 10 to 13 km from the city centre.',
        },
        sources: [
          { label: 'Incredible India - Amritsar', url: 'https://www.incredibleindia.gov.in/en/punjab/amritsar' },
          { label: 'Punjab Tourism listing', url: 'https://utsav.gov.in/view-event/diwali-1' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Amritsar (ASR)',
          summary: 'Listed as Amritsar Central by Incredible India and as Amritsar Junction by other sources.',
        },
        sources: [
          { label: 'Incredible India - Amritsar', url: 'https://www.incredibleindia.gov.in/en/punjab/amritsar' },
          { label: 'Punjab Tourism listing', url: 'https://utsav.gov.in/view-event/diwali-1' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    whyVisit: [
      'Amritsar is the heart of Sikhism, and daily life here circles around the Golden Temple. Around it you find lanes of sweet shops and bakeries, busy bazaars, and memorials that keep the history of Partition in view. Come to see the temple at different hours of the day, eat very well, and leave time for the quieter places.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'See the Golden Temple at different hours', body: "Visit once in the early morning and again after dark, and follow the guidance of the temple's own volunteers." },
        { title: 'Eat in the old city', body: 'Follow the smell of fresh bread and sweets through the lanes around the temple.' },
        { title: 'Walk the memorial sites', body: 'Spend time at Jallianwala Bagh and the Partition Museum.' },
        { title: 'Browse the bazaars', body: 'Wander Hall Bazaar and the lanes around it.' },
        { title: 'Visit a second temple', body: 'Durgiana Temple sits in the same old-city circuit.' },
      ],
      nearby: [
        { id: 'jallianwala-bagh', blurb: 'A memorial garden close to the Golden Temple.' },
        { id: 'durgiana-temple', blurb: 'A temple set in the old city.' },
        { id: 'gobindgarh-fort', blurb: 'A fort in the city, open to visitors.' },
      ],
    },
    nearby: ['jallianwala-bagh', 'durgiana-temple', 'gobindgarh-fort'],
  },
  {
    id: 'kutch',
    status: 'draft',
    tier: 'standard',
    title: 'Kutch',
    name: 'Kutch',
    state: 'gujarat',
    treasureTags: ['places', 'culture', 'nature'],
    images: [],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February is the usual window, and the white salt desert is described as best from mid-November to the end of February.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Dark Green Adventures - How to visit the Rann of Kutch', url: 'https://www.darkgreenadventures.com/how-to-visit-rann-of-kutch/' },
          { label: 'India Imagine - Rann Utsav', url: 'https://www.indiaimagine.com/india/gujarat/rann-utsav-dates-prices-booking/' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Bhuj Airport',
          iata: 'BHJ',
          summary: 'Bhuj is the gateway to the White Rann at Dhordo, about 80 to 85 km by road.',
        },
        sources: [
          { label: 'Dark Green Adventures', url: 'https://www.darkgreenadventures.com/how-to-visit-rann-of-kutch/' },
          { label: 'MyQuickTrippers - How to reach the Rann of Kutch', url: 'https://www.myquicktrippers.com/blog/how-to-reach-rann-of-kutch-dhordo' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Bhuj',
          summary: 'Bhuj has its own railway station; Dhordo is about 80 to 85 km further by road.',
        },
        sources: [
          { label: 'MyQuickTrippers', url: 'https://www.myquicktrippers.com/blog/how-to-reach-rann-of-kutch-dhordo' },
        ],
        lastVerified: '2026-11-24',
      },
      permits: {
        value: {
          summary: 'Entering the White Rann at Dhordo needs an entry permit, because it is a border area. Sources say it can be arranged online through Gujarat Tourism or at the Bhirandiyara check post. Fees, process and festival dates change each season, so confirm on the official Gujarat Tourism portal before you travel.',
        },
        note: 'Do not show fee amounts or festival dates; sources disagree.',
        sources: [
          { label: 'Outlook Traveller - Rann Utsav 2026-27', url: 'https://www.outlooktraveller.com/responsible-tourism/rann-utsav-2026-27-everything-you-need-to-know-before-visiting-kutch' },
          { label: 'Dark Green Adventures', url: 'https://www.darkgreenadventures.com/how-to-visit-rann-of-kutch/' },
          { label: 'MyQuickTrippers', url: 'https://www.myquicktrippers.com/blog/how-to-reach-rann-of-kutch-dhordo' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    whyVisit: [
      'Kutch is a landscape of extremes: a white salt desert that glows under the winter sun and moon, grasslands, villages, and a long tradition of embroidery, block printing and weaving. The Great Rann is the draw, but the quieter settlements around it are where the region\'s crafts and daily life become visible. Come in the cooler months, with time to travel slowly, and with respect for the communities who live here.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'See the White Rann at sunset', body: 'Watch the colour drain from the salt flats as the sun goes down.' },
        { title: 'Spend a full-moon night there', body: 'Plan around the moon, and book transport well ahead.' },
        { title: 'Visit craft villages', body: 'Meet block printers and weavers in places like Ajrakhpur.' },
        { title: 'Explore Bhuj', body: 'Walk the old town and its markets before heading out to the desert.' },
        { title: 'Climb Kala Dungar', body: 'Go up for a wide view over the Rann.' },
      ],
      nearby: [
        { id: 'bhuj', blurb: 'The usual gateway, with its own airport and railway station.' },
        { id: 'kala-dungar', blurb: 'A hilltop viewpoint over the Rann.' },
        { id: 'dholavira', blurb: 'An archaeological site in Kutch district.' },
      ],
    },
    nearby: ['bhuj', 'kala-dungar', 'dholavira'],
  },
  {
    id: 'araku-valley',
    status: 'draft',
    tier: 'standard',
    title: 'Araku Valley',
    state: 'andhra-pradesh',
    treasureTags: ['places', 'nature'],
  },
  {
    id: 'tawang',
    status: 'draft',
    tier: 'standard',
    title: 'Tawang',
    state: 'arunachal-pradesh',
    treasureTags: ['places', 'culture', 'nature'],
  },
  {
    id: 'kaziranga',
    status: 'draft',
    tier: 'standard',
    title: 'Kaziranga',
    state: 'assam',
    treasureTags: ['nature', 'places'],
  },
  {
    id: 'bodh-gaya',
    status: 'draft',
    tier: 'standard',
    title: 'Bodh Gaya',
    state: 'bihar',
    treasureTags: ['culture', 'stories'],
  },
  {
    id: 'chitrakote-falls',
    status: 'draft',
    tier: 'standard',
    title: 'Chitrakote Falls',
    state: 'chhattisgarh',
    treasureTags: ['nature', 'places'],
  },
  {
    id: 'old-goa',
    status: 'draft',
    tier: 'standard',
    title: 'Old Goa',
    state: 'goa',
    treasureTags: ['culture', 'stories'],
  },
  {
    id: 'kurukshetra',
    status: 'draft',
    tier: 'standard',
    title: 'Kurukshetra',
    state: 'haryana',
    treasureTags: ['culture', 'stories'],
  },
  {
    id: 'spiti-valley',
    status: 'draft',
    tier: 'standard',
    title: 'Spiti Valley',
    state: 'himachal-pradesh',
    treasureTags: ['places', 'nature', 'culture'],
  },
  {
    id: 'netarhat',
    status: 'draft',
    tier: 'standard',
    title: 'Netarhat',
    state: 'jharkhand',
    treasureTags: ['nature', 'places'],
  },
  {
    id: 'khajuraho',
    status: 'draft',
    tier: 'standard',
    title: 'Khajuraho',
    state: 'madhya-pradesh',
    treasureTags: ['culture', 'stories', 'places'],
  },
  {
    id: 'ajanta-ellora',
    status: 'draft',
    tier: 'standard',
    title: 'Ajanta and Ellora',
    state: 'maharashtra',
    treasureTags: ['culture', 'stories', 'places'],
  },
  {
    id: 'loktak-lake',
    status: 'draft',
    tier: 'standard',
    title: 'Loktak Lake',
    state: 'manipur',
    treasureTags: ['nature', 'places'],
  },
  {
    id: 'aizawl',
    status: 'draft',
    tier: 'standard',
    title: 'Aizawl',
    state: 'mizoram',
    treasureTags: ['culture', 'places'],
  },
  {
    id: 'kohima',
    status: 'draft',
    tier: 'standard',
    title: 'Kohima',
    state: 'nagaland',
    treasureTags: ['culture', 'stories'],
  },
  {
    id: 'konark',
    status: 'draft',
    tier: 'standard',
    title: 'Konark',
    state: 'odisha',
    treasureTags: ['culture', 'stories', 'places'],
  },
  {
    id: 'gangtok',
    status: 'draft',
    tier: 'standard',
    title: 'Gangtok',
    state: 'sikkim',
    treasureTags: ['places', 'nature', 'food'],
  },
  {
    id: 'madurai',
    status: 'draft',
    tier: 'standard',
    title: 'Madurai',
    state: 'tamil-nadu',
    treasureTags: ['culture', 'food', 'stories'],
  },
  {
    id: 'hyderabad',
    status: 'draft',
    tier: 'standard',
    title: 'Hyderabad',
    state: 'telangana',
    treasureTags: ['food', 'culture', 'stories'],
  },
  {
    id: 'agartala',
    status: 'draft',
    tier: 'standard',
    title: 'Agartala',
    state: 'tripura',
    treasureTags: ['culture', 'places'],
  },
  {
    id: 'rishikesh',
    status: 'draft',
    tier: 'standard',
    title: 'Rishikesh',
    state: 'uttarakhand',
    treasureTags: ['places', 'nature', 'culture'],
  },
  {
    id: 'darjeeling',
    status: 'draft',
    tier: 'standard',
    title: 'Darjeeling',
    state: 'west-bengal',
    treasureTags: ['places', 'nature', 'food'],
  },
  {
    id: 'havelock-island',
    status: 'draft',
    tier: 'standard',
    title: 'Havelock Island',
    state: 'andaman-and-nicobar-islands',
    treasureTags: ['places', 'nature'],
  },
  {
    id: 'rock-garden',
    status: 'draft',
    tier: 'standard',
    title: 'Rock Garden',
    state: 'chandigarh',
    treasureTags: ['places', 'culture'],
  },
  {
    id: 'diu',
    status: 'draft',
    tier: 'standard',
    title: 'Diu',
    state: 'dadra-and-nagar-haveli-and-daman-and-diu',
    treasureTags: ['places', 'culture'],
  },
  {
    id: 'old-delhi',
    status: 'draft',
    tier: 'standard',
    title: 'Old Delhi',
    state: 'delhi',
    treasureTags: ['culture', 'food', 'stories'],
  },
  {
    id: 'srinagar',
    status: 'draft',
    tier: 'standard',
    title: 'Srinagar',
    state: 'jammu-and-kashmir',
    treasureTags: ['places', 'nature', 'culture'],
  },
  {
    id: 'agatti-island',
    status: 'draft',
    tier: 'standard',
    title: 'Agatti Island',
    state: 'lakshadweep',
    treasureTags: ['nature', 'places'],
  },
  {
    id: 'puducherry',
    status: 'draft',
    tier: 'standard',
    title: 'Puducherry',
    state: 'puducherry',
    treasureTags: ['culture', 'food', 'places'],
  },
);
export function getDestination(id: string) { return destinations.find((destination) => destination.id === id); }
export function getPublishedDestinations(): Destination[] { return destinations.filter((d) => d.status === 'published'); }
export function getVisibleDestinations(): Destination[] { return process.env.NODE_ENV === 'production' ? destinations.filter((d) => d.status === 'published') : destinations; }
