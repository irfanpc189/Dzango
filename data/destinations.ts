import type { ImageId } from './images';

export type FactSource = { label: string; url: `https://${string}` };
export type VerifiedFact<T> = { value: T; sources: FactSource[]; lastVerified: string; note?: string };
export type NearbyEditorial = { id: string; blurb: string }[];
export type StayAndEat = {
  stay?: { title: string; body: string }[];
  eat?: { title: string; body: string }[];
};
export type TravellerNote = {
  title: string;
  body: string;
};
export type PracticalGuideData = {
  houseboatAccess?: string;
  ferryRoutes?: string;
  acclimatisation?: string;
};
export type AltitudeMetric = { label: string; elevation: string };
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
    altitude?: VerifiedFact<{
      base?: AltitudeMetric;
      highPoint?: AltitudeMetric;
      leh?: string;
      khardungLa?: string;
      advice: string;
    }>;
  };
  images?: ImageId[];
  gallery?: ImageId[];
  whyVisit?: string[];
  editorial?: {
    thingsToDo?: { title: string; body: string }[];
    nearby?: NearbyEditorial;
    stayAndEat?: StayAndEat;
    travellerNotes?: TravellerNote[];
    practicalGuide?: PracticalGuideData;
  };
  stayAndEat?: StayAndEat;
  travellerNotes?: TravellerNote[];
  practicalGuide?: PracticalGuideData;
  nearby?: string[];
};
export const destinations: Destination[] = [{ id:'ladakh', status:'published', tier:'flagship', title:'Ladakh', state:'ladakh', region:'North', treasures:['places','nature','stories'], moods:['Mountains','Offbeat'], tagline:'Where the high desert opens into sky.', lastVerified:'2026-11-03', quickFacts:{idealDuration:'',bestSeason:'',nearestAirport:'',nearestRailway:'',languages:['Ladakhi','Hindi','English'],budget:{budget:'',mid:'',comfort:''}}, facts:{
  nearestAirport:{value:{name:'Kushok Bakula Rimpochee Airport',city:'Leh',iata:'IXL'},sources:[{label:'Leh Ladakh India - How to reach',url:'https://www.lehladakhindia.com/how-to-reach/'},{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-11-09'},
  nearestRailway:{value:{station:'Jammu Tawi',summary:'No train runs to Leh. Jammu Tawi is the usual railhead, roughly 700 km or more by road (about two days via Srinagar, Zoji La and Kargil).'},note:'A Bhanupli-Leh rail line is under construction.',sources:[{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'},{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'}],lastVerified:'2026-11-09'},
  bestSeason:{value:{summary:'June to September is the most comfortable window; May and October are possible depending on road conditions. Roads close in winter, when flying is the main way in.',months:[6,7,8,9]},sources:[{label:'Discover with Dheeraj - Alchi guide',url:'https://discoverwithdheeraj.com/alchi-monastery-travel-guide-leh-ladakh'},{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'}],lastVerified:'2026-11-09'},
  roads:{value:{summary:'Manali-Leh usually opens around mid to late May and stays open until September or October. Srinagar-Leh is roughly open from May or June to October. Both close in winter; avalanches near Zoji La blocked the Srinagar-Leh highway on 27 March 2026.'},note:'Check live road status close to your travel dates.',sources:[{label:'Travel Coffee - How to reach Leh Ladakh',url:'https://travelcoffee.in/blog/how-to-reach-leh-ladakh'},{label:'Aertrip - Ladakh by road',url:'https://blog.aertrip.com/?p=2695'}],lastVerified:'2026-11-09'},
  permits:{value:{summary:'Inner areas such as Nubra Valley, Pangong Tso and Tso Moriri need a tourist fee receipt from the Leh administration (foreign nationals need a Protected Area Permit). Fees and rules change, so confirm on the official portal before you travel.'},note:'Do not show specific fee amounts or say whether an Inner Line Permit is required for Indian citizens; sources disagree.',sources:[{label:'Leh District Tourists Management System (official portal)',url:'https://www.lahdclehpermit.in/'},{label:'Leh district administration - green fee notice',url:'https://leh.nic.in/green-fee-shall-continue-to-remain-in-effect-for-domestic-tourists-visiting-leh/'}],lastVerified:'2026-11-09'},
  altitude:{value:{base:{label:'Leh base elevation',elevation:'about 3,500 m'},highPoint:{label:'Khardung La',elevation:'5,359 m'},advice:'Plan at least two days of rest in Leh before going higher. For symptoms and medical guidance, follow official health advice.'},sources:[{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-11-09'}}, images:['ladakh-pangong-tso-ladakh'], treasureTags:['places','culture','nature'], whyVisit:['Ladakh is a high-altitude desert where the sky does most of the talking. Mountains rise bare and colour-shifting from river valleys, white stupas stand against rock, and monasteries cling to ridgelines above villages of barley and apricot trees. The air is thin and the horizon is huge, so the pace here slows down on its own. Come for the landscapes, stay for the Buddhist culture that still runs daily life, and leave with the kind of quiet you do not find in many places.'], editorial:{thingsToDo:[{title:"Wander Leh's old town.",body:'Follow the lanes below the palace, stopping for tea and bread, and let the first days be slow while your body adjusts to the height.'},{title:'Visit a monastery at dawn.',body:'Thiksey, Hemis and Alchi each feel different, from hilltop grandeur to quiet painted rooms.'},{title:'Cross a high pass into Nubra.',body:'The road over Khardung La is an event in itself, and the valley beyond feels like another country.'},{title:"Spend an evening in Nubra's dunes.",body:'Cold desert, river and snow peaks sit within sight of each other.'},{title:'Sit by Pangong Tso.',body:'Watch the lake change colour as the light moves, and do very little else.'},{title:'Look up.',body:"The sky is dark and clear here, and Hanle is known for its stargazing."}],nearby:[{id:'leh',blurb:'The capital is where most journeys begin. Prayer flags, a hilltop palace and cafés in the old bazaar make it an easy place to arrive in. Treat it as your base for acclimatising, then for day trips to monasteries in the Indus Valley.'},{id:'nubra-valley',blurb:'Reached over Khardung La, Nubra is greener and gentler than the rocky country around Leh. Villages, monasteries such as Diskit, and a strip of sand dunes lie along the rivers, with snow peaks standing behind. It is a landscape of contrasts packed into a small valley.'},{id:'pangong-lake',blurb:'A long, narrow high-altitude lake whose colour moves between blues and greens through the day. Go for the light, the silence and the sense of how far you have come.'}],stayAndEat:{stay:[{title:'Homestays',body:'Village homestays in places like Nubra Valley, the Sham region, or along trekking routes offer warm Ladakhi hospitality, home-cooked food, and a genuine view of daily life.'},{title:'Guesthouses',body:'Family-run guesthouses in Leh and surrounding towns provide quiet courtyard gardens, local warmth, and a comfortable base during acclimatisation and between journeys.'}],eat:[{title:'Momos',body:'Steamed dumplings filled with local vegetables, cheese, or seasoned meat, served fresh with a piquant chili dipping sauce.'},{title:'Thukpa',body:'A comforting Tibetan-style noodle soup with vegetables or meat in a warm, spiced broth, suited to chilly mountain evenings.'},{title:'Butter tea',body:'Traditional salted tea (gur gur chai) churned with butter and milk, served warm to sustain hydration and energy in the dry high-altitude air.'}]},travellerNotes:[{title:'Plastic ban',body:'Leh district strictly discourages single-use plastic water bottles. Carry a reusable bottle and refill at purified water stations across town and homestays.'},{title:'Monastery etiquette',body:'Dress respectfully covering shoulders and knees. Walk clockwise around stupas and prayer wheels, remove shoes before entering prayer halls, and always ask before photographing resident monks or prayer rituals.'},{title:'Layering clothing',body:'Temperatures fluctuate drastically between direct sun and shade, and drop sharply at night or on mountain passes. Pack thermal base layers, a warm mid-layer, and a windproof, waterproof outer jacket.'}]}, nearby:['leh','nubra-valley','pangong-lake']}];
destinations.push(
  { id: 'alleppey', status: 'published', tier: 'standard', title: 'Alleppey', state: 'kerala', region: '', treasures: [], moods: [], tagline: '', lastVerified: '', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'October to March is the best time, when the weather is cool and pleasant. The monsoon (June to September) brings heavy rain that may limit some activities.', months: [10,11,12,1,2,3] }, sources: [{ label: 'Kerala Tourism - Alappuzha', url: 'https://www.keralatourism.org/destination/alappuzha-beach/60' }], lastVerified: '2026-11-11' }, nearestAirport: { value: { name: 'Cochin International Airport', iata: 'COK', city: 'Alappuzha', summary: 'Roughly 85 km north of Alappuzha; pre-paid taxis and highway coaches connect the airport directly to the backwaters.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11', note: 'Roughly 85 km from Alappuzha.' }, nearestRailway: { value: { station: 'Alappuzha (APL / ALLP)', summary: 'Direct rail connections connect Alappuzha station directly to Kochi, Trivandrum, and major South Indian junctions.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11' } }, images:['kerala-alleppey-backwaters'], treasureTags:['places','nature','food'], whyVisit: ['Alleppey is a place that moves at the speed of water. Canals thread through paddy fields and coconut groves, and life happens along the banks: washing on the steps, children heading to school by boat, fishermen out before the light. You come for the backwaters, but what stays with you is the quiet between the sounds of paddles, birds and temple bells. It is easy to arrive with a list and end up with none, content to watch the green slide past.'], editorial: { thingsToDo: [{ title: 'Drift through the backwaters', body: "Take a houseboat, or choose a smaller canoe to reach the narrower channels where the big boats don't go." }, { title: 'Walk a village lane', body: 'Follow a path between the water and the fields and see how the canal works as the main road.' }, { title: 'Eat by the water', body: "Try freshly cooked fish and rice in a small local kitchen, and let the day's catch decide the menu." }, { title: 'Spend an evening on the beach', body: "Watch the light fade and the town's old pier and lighthouse slowly turn to silhouettes." }, { title: 'Look up at dusk', body: "Birds head home over the water, and it's a good moment to put the camera down." }], nearby: [{ id: 'kumarakom', blurb: 'Birdlife and quiet lake edges, a softer extension of the same backwater world.' }, { id: 'marari-beach', blurb: 'A calmer stretch of coast, for when you want sand after the water.' }, { id: 'kochi', blurb: 'Where many journeys begin or end, with old streets, galleries and harbour views.' }], practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges available across deluxe, luxury, and budget tiers, outfitted with private bedrooms, viewing lounges, and dedicated on-board crew and cooks.' }, { title: 'Homestays', body: 'Quiet waterside and village homestays situated along canal banks and paddy borders, hosted by local families offering genuine Keralan hospitality and tranquil porch views.' }], eat: [{ title: 'Karimeen fish curry', body: 'Fresh backwater pearl spot fish simmered in a spiced coconut and kokum gravy, or marinated in fiery chili paste and pan-roasted inside a banana leaf (karimeen pollichathu).' }, { title: 'Appam with stew', body: 'Lacy, bowl-shaped fermented rice hoppers served steaming with a fragrant, mildly spiced coconut milk vegetable or chicken stew.' }, { title: 'Toddy', body: 'Fresh, mildly fermented coconut palm sap (kallu) enjoyed at waterside toddy parlours alongside spicy backwater duck roast, tapioca, and fiery crab.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }] }, practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges available across deluxe, luxury, and budget tiers, outfitted with private bedrooms, viewing lounges, and dedicated on-board crew and cooks.' }, { title: 'Homestays', body: 'Quiet waterside and village homestays situated along canal banks and paddy borders, hosted by local families offering genuine Keralan hospitality and tranquil porch views.' }], eat: [{ title: 'Karimeen fish curry', body: 'Fresh backwater pearl spot fish simmered in a spiced coconut and kokum gravy, or marinated in fiery chili paste and pan-roasted inside a banana leaf (karimeen pollichathu).' }, { title: 'Appam with stew', body: 'Lacy, bowl-shaped fermented rice hoppers served steaming with a fragrant, mildly spiced coconut milk vegetable or chicken stew.' }, { title: 'Toddy', body: 'Fresh, mildly fermented coconut palm sap (kallu) enjoyed at waterside toddy parlours alongside spicy backwater duck roast, tapioca, and fiery crab.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }], nearby: [] },
  { id: 'cherrapunji', status: 'published', tier: 'standard', title: 'Cherrapunji (Sohra)', state: 'meghalaya', region: '', treasures: [], moods: [], tagline: '', lastVerified: '', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'November to February is the driest and clearest season, good for views, treks and caves. June to September brings the waterfalls to full flow, with heavy rain, possible delays and cloud-hidden views.', months: [11,12,1,2,6,7,8,9] }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }, { label: 'WanderOn - Best time to visit Cherrapunji', url: 'https://wanderon.in/india-trips/meghalaya/best-time-to-visit-cherrapunji' }], lastVerified: '2026-11-11', note: 'The best season depends on whether you want clear views or full waterfalls.' }, nearestAirport: { value: { name: 'Shillong Airport', iata: 'SHL', alternative: { name: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati', iata: 'GAU' }, city: 'Shillong' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }, { label: 'India Guide - Cherrapunji', url: 'https://notify.india-guide.in/plan-a-trip/cherrapunji' }], lastVerified: '2026-11-11', note: "Shillong's airport is small with limited flights; many travellers fly into Guwahati. Cherrapunji is about 55 km from Shillong by road. Confirm flight availability before booking." }, nearestRailway: { value: { station: 'Guwahati (GHY)', summary: 'There is no railway station in Meghalaya; Guwahati is the nearest major railhead, followed by a road journey via Shillong.' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }], lastVerified: '2026-11-11' }, permits: { value: { summary: 'Meghalaya visitor registration rules are changing. Check Meghalaya Tourism for current requirements before travel.' }, sources: [{ label: 'The Shillong Times - virtual ILP (11 Jul 2026)', url: 'https://theshillongtimes.com/2026/07/11/meghalaya-all-set-to-introduce-virtual-ilp-for-tourists-visitors/' }, { label: 'Discover with Dheeraj - Meghalaya travel guide 2026', url: 'https://discoverwithdheeraj.com/meghalaya-travel-guide-2026/' }], lastVerified: '2026-11-11', note: 'Rules are in flux; this does not state whether a permit is required.' } }, images:['meghalaya-cherrapunji-waterfall'], treasureTags:['places','nature','culture'], whyVisit: ['Cherrapunji sits on a plateau edge where clouds roll in below you and the land drops away into green. Water is the story here: it pours off cliffs, gathers in pools, and shapes how people have lived and built for generations. Khasi villages, living root bridges and caves sit within reach of each other, so a few days can feel like a long journey. Come ready to walk, to get a little damp, and to let the weather be part of the plan.'], editorial: { thingsToDo: [{ title: 'Stand at a waterfall viewpoint', body: 'Watch how a fall changes as clouds open and close around it.' }, { title: 'Cross a living root bridge', body: 'These bridges are grown from the roots of living trees, which people have guided over time, and you walk on something that has been patiently shaped.' }, { title: 'Go underground', body: "Cave passages in the area are open to explore, so wear shoes you don't mind getting wet." }, { title: 'Walk into the villages', body: 'Move slowly through markets and lanes, and try the local snacks and fresh oranges where they are in season.' }, { title: 'Look out over the plains', body: 'On a clear day the viewpoints open onto a broad, distant landscape, and it is worth waiting for the clouds to move.' }], nearby: [{ id: 'shillong', blurb: 'The state capital, with cafés, markets and a lively music scene, and often a base for exploring the region.' }, { id: 'nongriat', blurb: 'A village reached on foot, known for its double-decker living root bridge.' }, { id: 'mawsmai', blurb: 'A village area with caves and waterfalls, easy to combine with a Cherrapunji day.' }] }, nearby: [] },
  {
    id: 'varanasi',
    status: 'draft',
    tier: 'standard',
    title: 'Varanasi',
    name: 'Varanasi',
    state: 'uttar-pradesh',
    treasureTags: ['culture', 'stories'],
    images: ['uttar-pradesh-varanasi-varanasi-2010-ghats3-14647377'],
    gallery: [
      'uttar-pradesh-varanasi-varanasi-munshi-ghat3-14647396',
      'uttar-pradesh-varanasi-morning-aarti-at-assi-ghat-varanasi-1-146311170',
    ],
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
    images: ['rajasthan-jaipur-water-palace-jaipur-62587209'],
    gallery: [
      'rajasthan-jaipur-hawa-mahal-in-jaipur-india-140798068',
      'rajasthan-jaipur-20191219-fort-amber-amer-jaipur-0955-9481-87589351',
    ],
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
    images: ['karnataka-hampi-hampi-hemakuta-hill-virupaksha-temple-130632953'],
    gallery: [
      'karnataka-hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690',
      'karnataka-hampi-hampi-india-lotus-mahal-95960667',
    ],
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
    images: ['punjab-amritsar-photograph-of-the-golden-temple-at-night-amritsar-punjab-india-april-202-170975730'],
    gallery: [
      'punjab-amritsar-golden-temple-amritsar-india-123532267',
      'punjab-amritsar-panorama-of-jallianwala-bagh-img-6348-50663447',
    ],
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
    images: ['gujarat-kutch-rann-utsav-01-146641330'],
    gallery: [
      'gujarat-kutch-view-of-ran-of-kachchh-from-kala-dungar-kachchh-panoramio-54415824',
      'gujarat-kutch-maldhari-with-cattle-kutch-gujarat-148294956',
    ],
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
    name: 'Araku Valley',
    state: 'andhra-pradesh',
    region: 'South',
    treasures: ['places', 'nature'],
    treasureTags: ['places', 'nature'],
    moods: ['Hills', 'Nature'],
    tagline: 'Mist-shrouded coffee hills and quiet tribal rhythms in the Eastern Ghats.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Visakhapatnam (VTZ)',
      nearestRailway: 'Araku (ARK)',
      languages: ['Telugu', 'Hindi', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime season, offering cool mornings, comfortable daytime temperatures (15°C to 25°C), and lush post-monsoon greenery across the coffee estates. December and January bring crisp winter chills (dropping to 10°C or lower) with morning valley fog. April to June is warmer (28°C to 35°C), while July to September brings heavy monsoon rains across the Eastern Ghats.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration - Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
          { label: 'Incredible India - Araku Valley', url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/araku-valley' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Visakhapatnam International Airport',
          iata: 'VTZ',
          city: 'Visakhapatnam',
          summary: 'Located approximately 115 km southeast of Araku Valley via the SH 39 / NH 516E ghat road (about 3.5 to 4 hours drive). The airport connects with direct domestic flights to New Delhi, Hyderabad, Bengaluru, Chennai, Mumbai, and Kolkata.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District - Tourism', url: 'https://allurisitharamaraju.ap.gov.in/tourism/' },
          { label: 'Incredible India - Araku Valley', url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/araku-valley' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Araku Railway Station (ARK)',
          summary: 'Araku has its own railhead on the scenic Kothavalasa–Kirandul (KK) line of East Coast Railway. Daily passenger and express trains, including the glass-domed Vistadome tourist train from Visakhapatnam Junction (VSKP), pass through 58 tunnels and over 80 bridges along the Ananthagiri hills.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration - Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Well-connected by the Visakhapatnam–Araku ghat road (via Simhachalam, Srungavarapukota, and Ananthagiri) covering roughly 115 km. The mountain route features scenic hairpin bends and mist-covered forest stretches. Regular state transport (APSRTC) buses and private taxis ply daily from Visakhapatnam.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District - Tourism', url: 'https://allurisitharamaraju.ap.gov.in/tourism/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'Indian and international travellers do not require special permits to visit Araku Valley or its scenic viewpoints. Standard ticketed entry applies at Borra Caves, the Coffee Museum, and the Tribal Museum via official counters.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration - Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['andhra-pradesh-araku-valley-araku-agricultural-fields-49752177'],
    gallery: [
      'andhra-pradesh-araku-valley-araku-valley-coffee-plantations-in-ananthagiri-hills-in-andhra-pradesh-0-147183739',
      'andhra-pradesh-araku-valley-katiki-waterfall-49237260',
    ],
    whyVisit: [
      'Araku Valley is a serene highland sanctuary in the Eastern Ghats where rolling hills, silver-oak shade trees, and organic coffee plantations meet ancient tribal traditions. Far from congested hill resorts, the valley invites travellers to slow down—winding through forested ghats, exploring cavernous limestone chambers at Borra, and tasting single-origin Arabica coffee brewed from beans cultivated by indigenous farmers. Come for the misty morning rail journey through mountain tunnels, and stay for the warm rhythm of tribal villages.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Ride the Vistadome train through the Eastern Ghats',
          body: 'Board the morning train from Visakhapatnam Junction to Araku in a glass-domed Vistadome coach, taking in panoramic views of waterfalls, Ananthagiri peaks, and dozens of mountain tunnels.',
        },
        {
          title: 'Explore the prehistoric Borra Caves',
          body: 'Descend into deep limestone karstic caverns illuminated by colorful lighting, admiring natural stalactite and stalagmite formations sculpted over millions of years by the Gosthani River.',
        },
        {
          title: 'Sample tribal-cultivated Araku Arabica coffee',
          body: 'Visit the Coffee Museum and local plantation estates to learn how indigenous communities cultivate shade-grown, organic coffee, accompanied by fresh brews and coffee chocolates.',
        },
        {
          title: 'Experience Dhimsa dance at the Tribal Museum',
          body: 'Explore authentic tribal huts, traditional hunting implements, and handicrafts at the Araku Tribal Museum, often complemented by weekend Dhimsa circular dance performances.',
        },
        {
          title: 'Relax by the cascading waters of Chaparai',
          body: 'Spend a tranquil afternoon at Dumbriguda (Chaparai) water cascade, where natural streams glide over broad, polished rock beds framed by lush forest canopy.',
        },
      ],
      nearby: [
        {
          id: 'borra-caves',
          blurb: 'Massive limestone caves nestled in the Ananthagiri hills, about 30 km before Araku, featuring dramatic natural stalactite formations.',
        },
        {
          id: 'katiki-waterfalls',
          blurb: 'A 50-foot natural waterfall near Borra Caves reached by a short forest trek and 4x4 jeep ride.',
        },
        {
          id: 'ananthagiri-hills',
          blurb: 'A quiet coffee-growing hill tract with mist-clad viewpoints, waterfalls, and eco-resort trails.',
        },
      ],
      stayAndEat: {
        stay: [
          {
            title: 'Haritha Resorts (APTDC)',
            body: 'State-run tourism properties including Haritha Valley Resort, Haritha Hill Resort, and Mayuri Resort offer comfortable cottages, landscaped gardens, and central valley locations.',
          },
          {
            title: 'Eco-resorts & Jungle Camps',
            body: 'Nature camps and eco-cottages situated in Ananthagiri and Tyda (Jungle Bells) provide rustic log huts, night campfires, and guided birdwatching walks.',
          },
          {
            title: 'Coffee Estate Stays & Guesthouses',
            body: 'Private homestays and boutique cottages nestled alongside coffee estates offering home-cooked Andhra meals and quiet plantation mornings.',
          },
        ],
        eat: [
          {
            title: 'Bongu Chicken (Bamboo Chicken)',
            body: 'The valleys signature tribal specialty: country chicken marinated in native spices and green chilies, stuffed inside fresh bamboo stalks, and slow-roasted over wood coals without oil.',
          },
          {
            title: 'Araku Arabica Coffee',
            body: 'Locally grown, GI-tagged, shade-grown Arabica coffee known for its mild acidity, sweet aroma, and citrus notes, served hot at plantation cafés and roadside kiosks.',
          },
          {
            title: 'Madugula Halwa',
            body: 'A traditional confection from nearby Madugula crafted from boiled wheat milk, jaggery, pure ghee, and roasted cashews, famous throughout the region.',
          },
          {
            title: 'Local Andhra & Ragi Cuisine',
            body: 'Steaming plates of ragi sangati (finger millet balls) served with tangy spicy country-chicken curry (natu kodi kura), hot rice, and spicy podi with ghee.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Tribal culture & market etiquette',
          body: 'Araku is home to diverse indigenous tribal communities. Always ask for permission before photographing individuals, especially elderly villagers and artisans. Weekly tribal haats (shandies) offer organic forest produce and local crafts; bargain respectfully and avoid loud intrusive behaviour.',
        },
        {
          title: 'Ghat road navigation & train bookings',
          body: 'The 115 km journey from Visakhapatnam involves steep hairpin curves and dense morning mist between November and February. Drive carefully or hire experienced local drivers. The Vistadome coach on the Visakhapatnam–Kirandul passenger train books out weeks in advance; reserve early via IRCTC.',
        },
        {
          title: 'What to pack for the Eastern Ghats',
          body: 'Winter temperatures can drop significantly during early mornings and nights (below 12°C). Carry light sweaters or a fleece jacket, sturdy walking shoes for rocky cave trails at Borra and waterfalls, and insect repellent for outdoor forest walks.',
        },
      ],
    },
    nearby: ['borra-caves', 'katiki-waterfalls', 'ananthagiri-hills'],
  },
  {
    id: 'tawang',
    status: 'draft',
    tier: 'standard',
    title: 'Tawang',
    name: 'Tawang',
    state: 'arunachal-pradesh',
    region: 'Northeast',
    treasures: ['places', 'culture', 'nature'],
    treasureTags: ['places', 'culture', 'nature'],
    moods: ['Mountains', 'Offbeat'],
    tagline: 'High Himalayan monasteries and glacial lakes on the edge of the clouds.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '5 to 7 days',
      bestSeason: 'March to May & September to November',
      nearestAirport: 'Guwahati (GAU) / Tezpur (TEZ)',
      nearestRailway: 'Guwahati (GHY) / Rangapara North',
      languages: ['Monpa', 'Hindi', 'English'],
      budget: { budget: '1500', mid: '3500', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'March to May (spring) and September to November (autumn) are the ideal travel seasons. Spring brings mild daytime temperatures (10°C to 18°C), melting mountain snows, and blooming rhododendron forests. Autumn offers crisp mountain air, deep blue Himalayan skies, and the clearest views of snow peaks and glacial valleys. December to February brings freezing sub-zero temperatures (dropping below -10°C), heavy snowfall, and frozen lakes, while July and August bring heavy monsoon rains and frequent landslides along mountain roads.',
          months: [3, 4, 5, 9, 10, 11],
        },
        sources: [
          { label: 'Tawang District Administration - Tourism', url: 'https://tawang.nic.in/' },
          { label: 'Arunachal Pradesh Tourism - Tawang', url: 'https://arunachaltourism.com/destination/tawang/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Lokpriya Gopinath Bordoloi International Airport',
          iata: 'GAU',
          city: 'Guwahati',
          summary: 'Located approximately 480 km southeast in Guwahati, Assam, serving as the primary commercial flight hub with direct connections across India. Tezpur Airport (Salonibari, TEZ, ~330 km) operates limited regional flights. Weather-permitting helicopter passenger flights operate on select weekdays connecting Guwahati and Naharlagun to the Tawang helipad.',
        },
        sources: [
          { label: 'Tawang District Administration - How to Reach', url: 'https://tawang.nic.in/how-to-reach/' },
          { label: 'Arunachal Pradesh Tourism - Accessibility', url: 'https://arunachaltourism.com/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Guwahati Railway Station (GHY) / Rangapara North Junction (RPAN)',
          summary: 'Rangapara North Junction near Tezpur (~310 km) and Bhalukpong (~285 km) are the closest regional stations. Guwahati Junction (GHY, ~450 km) is the principal broad-gauge railhead offering regular express trains to all major Indian metropolitan cities.',
        },
        sources: [
          { label: 'Tawang District Administration - How to Reach', url: 'https://tawang.nic.in/how-to-reach/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Accessible via the classic Bhalukpong–Bomdila–Dirang–Jang route along NH 13 / Trans-Arunachal Highway from Guwahati or Tezpur (about 14 to 16 hours of driving time). The strategic Sela Tunnel provides all-weather vehicular transit beneath the 4,170 m (13,700 ft) Sela Pass. An overnight acclimatisation halt at Dirang or Bomdila is strongly recommended.',
        },
        sources: [
          { label: 'Tawang District Administration - How to Reach', url: 'https://tawang.nic.in/how-to-reach/' },
          { label: 'Arunachal Pradesh Tourism - Circuits', url: 'https://arunachaltourism.com/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'An Inner Line Permit (ILP) is mandatory for all Indian citizens visiting Arunachal Pradesh, obtainable online via the official portal or at state facilitation centres. Foreign nationals require a Protected Area Permit (PAP) or Restricted Area Permit (RAP), issued through the Ministry of Home Affairs or accredited tour operators for groups. Visiting Bum La Pass and Sangetsar (Madhuri) Lake requires additional local civilian and military clearances obtained in Tawang.',
        },
        sources: [
          { label: 'Tawang District Administration - Permits', url: 'https://tawang.nic.in/' },
          { label: 'Arunachal Pradesh Tourism - Permits', url: 'https://arunachaltourism.com/' },
        ],
        lastVerified: '2026-11-27',
      },
      altitude: {
        value: {
          base: { label: 'Tawang base elevation', elevation: '3,048 m' },
          highPoint: { label: 'Sela Pass', elevation: '4,170 m' },
          advice: 'Tawang town sits at roughly 3,048 metres (10,000 ft), while Sela Pass rises to 4,170 metres and Bum La Pass reaches 4,633 metres. Break your road journey with an overnight halt at Dirang (1,560 m) or Bomdila (2,200 m) to prevent acute mountain sickness (AMS), stay well hydrated, and avoid heavy physical exertion on arrival.',
        },
        sources: [
          { label: 'Tawang District Administration - Tourism', url: 'https://tawang.nic.in/' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['arunachal-pradesh-tawang-tawang-monastery-tibetan-buddhist-38093219'],
    gallery: [
      'arunachal-pradesh-tawang-sangestar-tso-tawang-arunachal-pradesh-india-171055849',
      'arunachal-pradesh-tawang-buddhist-statue-inside-tawang-monastery-arunachal-pradesh-india-200390508',
    ],
    whyVisit: [
      'Perched at 3,048 metres in the eastern Himalayas, Tawang is a dramatic mountain redoubt where Tibetan Buddhist spirituality blends into untamed alpine grandeur. Crowned by the massive 17th-century Tawang Monastery—the largest in India—the valley reveals whitewashed chortens fluttering with prayer flags, glacial lakes reflecting rugged granite crests, and gentle Monpa hamlets terraced with barley. Reaching Tawang through the high-altitude Sela Pass is an unforgettable journey across mist, snow, and rhododendron-covered valleys.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Explore the monumental Tawang Monastery',
          body: 'Wander through Galden Namgyal Lhatse, founded in 1680–81, exploring its three-storey assembly hall, priceless ancient Buddhist manuscripts, and the imposing 28-foot gilded Buddha statue.',
        },
        {
          title: 'Cross Sela Pass and the Sela Tunnel',
          body: 'Marvel at high-altitude mountain vistas at 4,170 metres, viewing the twin Sela glacial lakes framed by snow-covered ridges.',
        },
        {
          title: 'Visit Sangetsar Lake (Madhuri Lake)',
          body: 'Drive up to the pristine high-altitude glacial lake at 3,708 metres, ringed by snow peaks and eerie submerged tree trunks standing in crystal waters.',
        },
        {
          title: 'Pay respects at the Tawang War Memorial',
          body: 'Reflect at the poignant chorten-style war memorial nestled in the hills, commemorating soldiers who fell during the 1962 Sino-Indian conflict.',
        },
        {
          title: 'Witness the cascading Nuranang Falls (Jang Falls)',
          body: 'Stop at the roaring 100-metre waterfall on the road between Dirang and Tawang, plunging into mist amidst dense mountain jungle.',
        },
      ],
      nearby: [
        {
          id: 'bum-la-pass',
          blurb: 'A historic mountain pass at 4,633 metres on the Indo-China border, accessible by permitted 4x4 vehicles from Tawang.',
        },
        {
          id: 'sangetsar-lake',
          blurb: 'A sacred high-altitude lake surrounded by pine forests and glacial crags, famed for its surreal submerged tree stumps.',
        },
        {
          id: 'dirang',
          blurb: 'A picturesque valley town at 1,560 metres known for apple orchards, hot springs, and an ancient Monpa dzong.',
        },
      ],
      stayAndEat: {
        stay: [
          {
            title: 'Monpa Homestays',
            body: 'Traditional family homestays in Tawang and surrounding villages like Thembang and Kitpi, offering heated bukhari stoves, butter tea, and intimate Monpa hospitality.',
          },
          {
            title: 'Town Guesthouses & Hotels',
            body: 'Comfortable mid-range hotels and lodges in Old Market and Nehru Market offering wood-paneled rooms, geysers, and panoramic views of the monastery.',
          },
          {
            title: 'Monastery & Eco Lodges',
            body: 'Quiet pilgrim guesthouses near the monastic quarters and eco-cottages in the lower valleys of Dirang and Sangti.',
          },
        ],
        eat: [
          {
            title: 'Thukpa & Gyathuk',
            body: 'Hearty Tibetan-style hand-pulled noodle soups served in warm meat or vegetable broth, seasoned with mountain herbs and fiery local chilies.',
          },
          {
            title: 'Zan (Millet Porridge)',
            body: 'A traditional Monpa staple prepared from finger millet or buckwheat flour, paired with fermented vegetables, smoked meat, or fermented soybeans.',
          },
          {
            title: 'Chhurpi Stew & Cheese',
            body: 'Local yak-milk cottage cheese (chhurpi) cooked into a rich, spicy broth with local greens and dried red chilies, or dried into chewy snacks.',
          },
          {
            title: 'Momos & Suja (Butter Tea)',
            body: 'Steamed parcels filled with spiced minced meat or vegetables, paired with hot salted tea churned with yak butter and milk.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Permit verification & checkpoint protocols',
          body: 'Keep at least 6 to 8 hard copies of your Inner Line Permit (ILP) or Protected Area Permit (PAP) and government ID. Physical permits are inspected at Bhalukpong check-gate, military transit points, and while applying for Bum La passes in Tawang town.',
        },
        {
          title: 'Monastery etiquette & local customs',
          body: 'Dress respectfully covering arms and legs. Walk clockwise around all monasteries, stupas, and mani stones. Remove shoes before entering sanctums and never point your feet towards religious idols or monks.',
        },
        {
          title: 'High-altitude cold weather packing',
          body: 'Weather can shift rapidly from sunshine to freezing snow. Carry heavy thermal innerwear, down jackets, windproof rain gear, woolen caps, thermal socks, UV sunglasses, and lip balm.',
        },
      ],
    },
    nearby: ['bum-la-pass', 'sangetsar-lake', 'dirang'],
  },
  {
    id: 'kaziranga',
    status: 'draft',
    tier: 'standard',
    title: 'Kaziranga',
    name: 'Kaziranga',
    state: 'assam',
    region: 'Northeast',
    treasures: ['nature', 'places'],
    treasureTags: ['nature', 'places'],
    moods: ['Wildlife', 'Nature'],
    tagline: 'Alluvial grasslands, morning mist, and the realm of the great one-horned rhino.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'November to April',
      nearestAirport: 'Jorhat (JRH) / Guwahati (GAU)',
      nearestRailway: 'Furkating (FKG) / Guwahati (GHY)',
      languages: ['Assamese', 'Hindi', 'English'],
      budget: { budget: '1500', mid: '3500', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'November to April is the official open safari season. Mild daytime temperatures (15°C to 25°C) and cool mornings and evenings (dropping to 8°C to 12°C in December and January) make game drives comfortable. Wildlife viewing peaks from February to April as the towering elephant grasses dry and wither, exposing rhinos and buffalos near wetlands. The park is completely closed from May to October during the monsoon when the Brahmaputra River floods the low-lying grasslands.',
          months: [11, 12, 1, 2, 3, 4],
        },
        sources: [
          { label: 'Assam Tourism - Kaziranga National Park', url: 'https://tourism.assam.gov.in/' },
          { label: 'Incredible India - Kaziranga National Park', url: 'https://www.incredibleindia.gov.in/en/assam/kaziranga-national-park' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Rowriah Airport (Jorhat) / Lokpriya Gopinath Bordoloi International Airport',
          iata: 'JRH',
          city: 'Jorhat / Guwahati',
          summary: 'Rowriah Airport in Jorhat (JRH, ~97 km east) is the closest commercial airport, offering regional flights to Kolkata and northeastern hubs. Lokpriya Gopinath Bordoloi International Airport in Guwahati (GAU, ~217 km west) is the primary major gateway with frequent non-stop flights to all major Indian metropolitan cities.',
        },
        sources: [
          { label: 'Assam Tourism - Accessibility', url: 'https://tourism.assam.gov.in/' },
          { label: 'Incredible India - Kaziranga', url: 'https://www.incredibleindia.gov.in/en/assam/kaziranga-national-park' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Furkating Junction (FKG) / Guwahati Railway Station (GHY)',
          summary: 'Furkating Junction (~75 km southeast) and Jakhalabandha (~45 km west) are the nearest regional railheads. Guwahati Railway Station (GHY, ~215 km west) is the major broad-gauge terminal connecting Assam to Delhi, Kolkata, Mumbai, and Bengaluru.',
        },
        sources: [
          { label: 'Assam Tourism - Transport Guide', url: 'https://tourism.assam.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Kaziranga is situated directly along National Highway 715 (old NH 37), which runs along the southern boundary of the park. Kohora is the central tourist hub (~4 to 5 hours drive from Guwahati, ~2 hours from Jorhat). Regular state transport (ASTC) buses, private coaches, and taxis ply frequently along the highway.',
        },
        sources: [
          { label: 'Assam Tourism - Kaziranga Guide', url: 'https://tourism.assam.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'Indian and international travellers do not require general entry permits to visit Assam. However, safari permits, forest department vehicle entry passes, and armed guard escort fees are mandatory for entering park ranges (Kohora, Bagori, Agaratoli, Burapahar), issued at official range forest offices.',
        },
        sources: [
          { label: 'Assam Forest Department - Kaziranga Safaris', url: 'https://tourism.assam.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561'],
    gallery: [
      'assam-kaziranga-kaziranga-national-park-swamp-deer-169240229',
      'assam-kaziranga-wild-water-buffalo-in-kaziranga-national-park-march-2025-by-tisha-mukher-163669565',
    ],
    whyVisit: [
      'Sprawling across the fertile alluvial floodplains of the Brahmaputra River, Kaziranga National Park is one of the worlds greatest conservation triumphs. Home to over two-thirds of the planets Great Indian One-Horned Rhinoceroses, this UNESCO World Heritage Site unfolds across vast expanses of elephant grass, marshy water bodies (beels), and dense semi-evergreen forests. In the early morning mist, herds of wild water buffalo graze alongside swamp deer and wild elephants, while river birds and raptors circle the sky, evoking an untamed, primeval wilderness.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Embark on a jeep safari across the Western and Central Ranges',
          body: 'Explore the Bagori (Western) and Kohora (Central) ranges in an open 4x4 safari jeep, spotting rhinos grazing in the open grasslands, wild water buffaloes, and herds of swamp deer.',
        },
        {
          title: 'Spot migratory waterfowl in the Eastern Range (Agaratoli)',
          body: 'Traverse the wetland-rich Agaratoli range where hundreds of migratory birds gather at Sohola Beel, including pelicans, storks, bar-headed geese, and river terns.',
        },
        {
          title: 'Take an early-morning elephant safari',
          body: 'Mount a guided forest department elephant at dawn in Bagori or Kohora to drift silently through towering elephant grass, getting remarkably close to resting rhinos without disturbing them.',
        },
        {
          title: 'Visit the Kaziranga National Orchid and Biodiversity Park',
          body: 'Tour the extensive cultural and botanical garden near Kohora, displaying over 500 indigenous orchid species, traditional rice varieties, a bamboo garden, and folk dance performances.',
        },
        {
          title: 'Explore historic Hathikuli Tea Estate',
          body: 'Stroll through certified organic tea gardens flanking the park border, learning about traditional Assam orthodox tea production and tasting fresh golden-tipped brews.',
        },
      ],
      nearby: [
        {
          id: 'kakochang-waterfalls',
          blurb: 'A scenic natural waterfall cascading down coffee and rubber plantations near Bokakhat, roughly 13 km from Kohora.',
        },
        {
          id: 'majuli-island',
          blurb: 'The worlds largest inhabited river island on the Brahmaputra, famed for ancient Neo-Vaishnavite Satras and mask-making heritage, reached via Jorhat.',
        },
        {
          id: 'panbari-reserve-forest',
          blurb: 'A lush evergreen forest corridor adjacent to Kaziranga, ideal for trekking and spotting rare woodland birds and Hoolock Gibbons.',
        },
      ],
      stayAndEat: {
        stay: [
          {
            title: 'Government Lodges (Assam Tourism)',
            body: 'State-run Prashanti Tourist Lodge, Bonani, and Bonhabhi near Kohora offer comfortable, clean rooms, lush lawn surroundings, and close proximity to safari booking counters.',
          },
          {
            title: 'Eco-Resorts & Wildlife Lodges',
            body: 'Boutique jungle resorts and safari retreats along NH 715 featuring thatched stilt cottages, swimming pools, multi-cuisine dining, and naturalists.',
          },
          {
            title: 'Tea Estate Heritage Bungalows',
            body: 'Colonial-era tea planters bungalows nestled inside nearby tea gardens, offering antique furnishings, sprawling verandas, and high tea.',
          },
        ],
        eat: [
          {
            title: 'Traditional Assamese Thali',
            body: 'A complete multi-course meal served on bell-metal (kanh) plates: Joha fragrant rice, Khar (alkaline raw papaya dish), Daal, pitika (seasoned potato or roasted brinjal mash), and fresh seasonal greens (xaak).',
          },
          {
            title: 'Masor Tenga (Tangy Fish Curry)',
            body: 'Assams signature sour river-fish curry, prepared with fresh rohu or carp, tomatoes, elephant apple (ou tenga), and lemon, creating a light, refreshing broth.',
          },
          {
            title: 'Duck Curry with Ash Gourd (Kumura Hah)',
            body: 'A winter celebration specialty of tender local duck simmered with ash gourd, black pepper, ginger, and garlic, best enjoyed with steaming hot rice.',
          },
          {
            title: 'Pitha, Laru & Assam Tea',
            body: 'Traditional rice flour confections rolled with jaggery or roasted sesame seeds, accompanied by brisk, malty Assam CTC or orthodox black tea.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Wildlife safari code & clothing guidelines',
          body: 'Wear neutral, earthy tones such as khaki, olive green, brown, or beige; avoid bright reds, yellows, and strong perfumes that alarm wildlife. Maintain strict silence during animal encounters, never lean out of safari vehicles, and carry telephoto camera lenses for ethical distance photography.',
        },
        {
          title: 'Highway animal corridor speed limits',
          body: 'The 60 km stretch of NH 715 along Kaziranga features designated animal corridors where wild animals cross between the park and the Karbi Anglong hills. Automated speed interceptor cameras enforce a strict 40 km/h speed limit with heavy fines for violations.',
        },
        {
          title: 'Seasonal park schedule & morning bookings',
          body: 'Kaziranga is open only from November to April. Elephant safaris book out days in advance due to strict quota limits; book your slots immediately upon arrival or via authorized lodge operators. Morning winter safaris require warm woolen layers and windbreakers against thick Brahmaputra fog.',
        },
      ],
    },
    nearby: ['kakochang-waterfalls', 'majuli-island', 'panbari-reserve-forest'],
  },
  {
    id: 'bodh-gaya',
    status: 'draft',
    tier: 'standard',
    title: 'Bodh Gaya',
    name: 'Bodh Gaya',
    state: 'bihar',
    region: 'East',
    treasures: ['culture', 'stories'],
    treasureTags: ['culture', 'stories'],
    moods: ['Spiritual', 'Heritage'],
    tagline: 'The sacred Bodhi tree, prayer bells, and the cradle of enlightenment.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Gaya (GAY) / Patna (PAT)',
      nearestRailway: 'Gaya Junction (GAYA)',
      languages: ['Hindi', 'Magahi', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime pilgrimage and travel window. Winter days are cool, dry, and mild (12°C to 24°C), with chilly mornings and evenings (dropping to 7°C to 10°C in December and January) suited to quiet meditation and visiting international monasteries. This period coincides with major Buddhist prayer assemblies and monastic discourses. April to June is scorching with dry heat frequently exceeding 42°C, while July to September brings heavy monsoon rains and high humidity.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Gaya District Administration - Tourism', url: 'https://gaya.nic.in/' },
          { label: 'Bihar Tourism - Bodh Gaya Guide', url: 'https://tourism.bihar.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Gaya International Airport / Jayprakash Narayan International Airport (Patna)',
          iata: 'GAY',
          city: 'Gaya / Patna',
          summary: 'Gaya International Airport (GAY) is located roughly 10 to 12 km north of Bodh Gaya, operating domestic flights and seasonal international charters from Buddhist capitals including Bangkok, Colombo, and Paro. Jayprakash Narayan International Airport in Patna (PAT, ~115 km north) operates round-the-year high-frequency flights connecting all major Indian metropolitan cities.',
        },
        sources: [
          { label: 'Gaya District Administration - How to Reach', url: 'https://gaya.nic.in/' },
          { label: 'Bihar Tourism - Transportation', url: 'https://tourism.bihar.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Gaya Junction (GAYA)',
          summary: 'Gaya Junction is situated roughly 16 km north of Bodh Gaya on the Grand Chord route of East Central Railway. It is one of the premier railheads in Bihar, with frequent Rajdhani, Vande Bharat, and express train services connecting to New Delhi, Kolkata, Varanasi, and Mumbai.',
        },
        sources: [
          { label: 'Gaya District Administration - How to Reach', url: 'https://gaya.nic.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Well-connected by a smooth four-lane highway corridor along NH 22 and the Grand Trunk Road (NH 19). The drive from Patna takes roughly 3 to 3.5 hours (~115 km). Frequent air-conditioned tourist coaches, Bihar State Road Transport buses, and pre-paid taxis connect Gaya Junction and Patna to Bodh Gaya.',
        },
        sources: [
          { label: 'Gaya District Administration - Accessibility', url: 'https://gaya.nic.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'Indian and international travellers do not require special travel permits to visit Bodh Gaya or the Mahabodhi Temple complex. Entry into the UNESCO World Heritage temple precinct is free; however, mobile phones and electronic devices are strictly prohibited inside the inner complex and must be checked at the entrance cloakroom. Camera permits apply for permitted photography equipment in the outer courtyard.',
        },
        sources: [
          { label: 'Gaya District Administration - Mahabodhi Temple', url: 'https://gaya.nic.in/tourist-place/mahabodhi-temple/' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['bihar-bodh-gaya-mahabodhi-temple-complex-bodhgaya-23-138059160'],
    gallery: [
      'bihar-bodh-gaya-mahabodhi-temple-south-wall-2-153202578',
      'bihar-bodh-gaya-votive-stupas-mahabodhi-temple-complex-bodh-gaya-13-153188870',
    ],
    whyVisit: [
      'Bodh Gaya is the spiritual heart of the Buddhist world—the sacred ground where Prince Siddhartha Gautama meditated beneath the Bodhi tree and attained supreme enlightenment over 2,500 years ago. Today, the majestic pyramidal spire of the Mahabodhi Temple rises above serene meditation gardens, ancient stone votive stupas, and the living descendant of the sacred peepal tree. Pilgrims in maroon, saffron, and grey robes from across Asia mingle in quiet circumambulation, chanting sutras amidst the scent of incense, butter lamps, and profound stillness.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Meditate beneath the sacred Bodhi Tree',
          body: 'Sit in the peaceful stone courtyard beneath the spreading branches of the sacred peepal tree where Buddha attained enlightenment, listening to the gentle rustle of leaves and low monastic chanting.',
        },
        {
          title: 'Explore the architectural marvel of Mahabodhi Temple',
          body: 'Marvel at the 50-metre-high 5th-century brick temple tower, the Vajrasana (diamond throne) marking the enlightenment seat, and the gilded Buddha statue in the earth-touching posture.',
        },
        {
          title: 'Tour the multicultural international monasteries',
          body: 'Walk through diverse national Buddhist monasteries flanking the temple town, including the multi-tiered Thai Monastery, the Bhutanese temple with clay reliefs, the Japanese Indosan Nipponji, and the Tibetan Gompas.',
        },
        {
          title: 'Stand before the colossal 80-Foot Great Buddha Statue',
          body: 'Visit the striking 80-foot stone statue of Buddha seated in dhyana mudra upon a lotus pedestal, surrounded by sculpted statues of his primary disciples.',
        },
        {
          title: 'Cross the Niranjana River to Sujata Stupa',
          body: 'Travel across the sandy Niranjana (Phalgu) River to the ancient brick stupa commemorating Sujata, the village maiden who offered milk-rice to Buddha, ending his harsh ascetic trials.',
        },
      ],
      nearby: [
        {
          id: 'sujata-stupa',
          blurb: 'An ancient earthen-and-brick mound across the Niranjana River marking the home and offering of maiden Sujata.',
        },
        {
          id: 'rajgir',
          blurb: 'An ancient Magadha capital ~70 km away, famed for Gridhakuta (Vultures Peak), the Japanese Peace Pagoda, and natural hot springs.',
        },
        {
          id: 'nalanda',
          blurb: 'The UNESCO-inscribed ruins of the ancient 5th-century monastic university, located roughly 85 km northeast of Bodh Gaya.',
        },
      ],
      stayAndEat: {
        stay: [
          {
            title: 'International Monastic Guesthouses',
            body: 'Several monasteries including the Mahabodhi Society of Sri Lanka, Bhutanese Temple, and Tibetan guest houses offer serene, simple pilgrim lodging with disciplined quiet environments.',
          },
          {
            title: 'State Tourism Hotels (BSTDC)',
            body: 'Bihar State Tourism Development Corporation operates Hotel Siddharth, Hotel Sujata, and Hotel Buddha Vihar, offering comfortable rooms, gardens, and dining.',
          },
          {
            title: 'Boutique Hotels & Heritage Retreats',
            body: 'A growing selection of modern 3-star and 4-star hotels situated along the Bodh Gaya–Gaya road, featuring air conditioning, multi-cuisine restaurants, and meditation halls.',
          },
        ],
        eat: [
          {
            title: 'Bihari Litti Chokha',
            body: 'The quintessential regional staple: roasted whole-wheat balls stuffed with spiced roasted gram flour (sattu), dipped in pure desi ghee, and served with spicy mashed roasted brinjal, tomatoes, and garlic chokha.',
          },
          {
            title: 'Silao Khaja',
            body: 'A GI-tagged traditional confection from nearby Silao, composed of multi-layered, delicate, crispy wheat sheets fried in pure ghee and lightly coated in warm sugar syrup.',
          },
          {
            title: 'Dal Pitha & Sattu Delicacies',
            body: 'Steamed rice-flour dumplings stuffed with seasoned spiced lentils (dal pitha) and refreshing roasted gram flour drinks (sattu sharbat) seasoned with roasted cumin and mint.',
          },
          {
            title: 'Monastic Pan-Asian Vegetarian Fare',
            body: 'Local Tibetan and pilgrim cafés serving wholesome vegetarian fare including steamed vegetable momos, vegetable thukpa, fried wontons, and mild Asian noodle bowls.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Mahabodhi security & mobile phone ban',
          body: 'Mobile phones, digital smartwatches, and all wireless communication devices are strictly banned inside the Mahabodhi Temple complex following security protocols. Free, secure cloakrooms operate outside the security gate; deposit all electronics before queueing for frisking.',
        },
        {
          title: 'Temple dress code & sacred conduct',
          body: 'Wear clothing that covers shoulders and knees. Shoes and leather sandals must be removed at the footwear counters outside the entrance. Maintain a quiet, reverent demeanor; do not disturb meditating monks or attempt to pluck sacred leaves directly from the Bodhi tree.',
        },
        {
          title: 'Winter chill & summer heat management',
          body: 'Between December and February, early morning and evening temperatures can fall below 8°C; carry warm shawls or fleece jackets for pre-dawn meditations. Conversely, summer (April–June) is harsh with temperatures exceeding 42°C; carry umbrellas and sun hats.',
        },
      ],
    },
    nearby: ['sujata-stupa', 'rajgir', 'nalanda'],
  },
  {
    id: 'chitrakote-falls',
    status: 'draft',
    tier: 'standard',
    title: 'Chitrakote Falls',
    name: 'Chitrakote Falls',
    state: 'chhattisgarh',
    region: 'Central',
    treasures: ['nature', 'places'],
    treasureTags: ['nature', 'places'],
    moods: ['Waterfalls', 'Nature'],
    tagline: 'The roaring crescent cataract of the Indravati across the ancient forests of Bastar.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'July to March',
      nearestAirport: 'Jagdalpur (JGB) / Raipur (RPR)',
      nearestRailway: 'Jagdalpur (JDB)',
      languages: ['Hindi', 'Chhattisgarhi', 'Halbi', 'Gondi'],
      budget: { budget: '1200', mid: '2800', comfort: '6000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'July to March provides the full spectrum of experiences. July to October (monsoon and post-monsoon) is the most awe-inspiring time to witness the waterfall in its roaring, muddy-red, 300-metre-wide horseshoe grandeur with vibrant rainbows arching across the spray. November to March brings pleasant winter weather (12°C to 28°C), crystal-clear cascades streaming over sandstone ledges, illuminated evening views, and boat rides at the plunge pool. April to June is hot and dry (exceeding 38°C to 42°C), with significantly reduced water flow.',
          months: [7, 8, 9, 10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Bastar District Administration - Chitrakote Waterfall', url: 'https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/' },
          { label: 'Chhattisgarh Tourism Board - Destinations', url: 'https://tourism.cg.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Maa Danteshwari Airport (Jagdalpur) / Swami Vivekananda Airport (Raipur)',
          iata: 'JGB',
          city: 'Jagdalpur / Raipur',
          summary: 'Maa Danteshwari Airport in Jagdalpur (JGB, ~42 km east) operates regional commercial flights connecting to Raipur and Hyderabad. Swami Vivekananda International Airport in Raipur (RPR, ~300 km north) is the primary major gateway with regular non-stop flights to New Delhi, Mumbai, Bengaluru, Kolkata, and Hyderabad.',
        },
        sources: [
          { label: 'Bastar District Administration - Transport Guide', url: 'https://bastar.gov.in/' },
          { label: 'Chhattisgarh Tourism Board - How to Reach', url: 'https://tourism.cg.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Jagdalpur Railway Station (JDB)',
          summary: 'Jagdalpur Railway Station (~38 km east) is located on the historic Kothavalasa–Kirandul (KK) line of East Coast Railway, offering scenic train journeys through the Eastern Ghats from Visakhapatnam (VSKP), alongside regular express trains connecting to Raipur, Durg, and Rourkela.',
        },
        sources: [
          { label: 'Bastar District Administration - How to Reach', url: 'https://bastar.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Connected via the smooth Jagdalpur–Chitrakote road (~38 km, about 45 to 50 minutes drive from Jagdalpur). Jagdalpur is well-linked to Raipur via National Highway 30 (~290 km, about 5 to 6 hours drive via Kanker and Kondagaon) and to Visakhapatnam via NH 63 / NH 26 (~300 km). Regular state transport buses and private taxis ply daily from Jagdalpur bus stand.',
        },
        sources: [
          { label: 'Bastar District Administration - Accessibility', url: 'https://bastar.gov.in/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'Indian and international travellers do not require permits to visit Chitrakote Falls or Bastar district. Access to the waterfall viewpoints and riverside promenade is open, while boat rides at the plunge pool basin are ticketed locally via boatman cooperatives.',
        },
        sources: [
          { label: 'Bastar District Administration - Chitrakote Waterfall', url: 'https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['chhattisgarh-chitrakote-falls-citrakoot-chitar-kot-water-falls-at-bastar-chhattisgarh-98199675'],
    gallery: [
      'chhattisgarh-chitrakote-falls-chitrakot-waterfall-56566787',
      'chhattisgarh-chitrakote-falls-tirathgarh-jagdalpur-bastar-94065157',
    ],
    whyVisit: [
      'Plunging nearly 30 metres over a sweeping horseshoe cliff on the Indravati River, Chitrakote Falls is Indias widest and most dramatic natural cataract. In the monsoon, the river swells to a thunderous expanse nearly 300 metres across, tossing up dense clouds of spray crowned by permanent rainbows. As the rains recede, the roar gentles into crystalline cascades streaming over tiered sandstone ledges against the ancient Sal forests of Bastar. Far from commercial tourist circuits, it is a landscape of untamed river power and rich tribal heritage.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Witness the horseshoe cataract from the cliff-edge promenade',
          body: 'Walk along the paved viewpoint decks bordering the gorge rim to take in panoramic views of the 300-metre-wide horseshoe drop and cascading spray.',
        },
        {
          title: 'Take a traditional wooden boat ride to the base of the falls',
          body: 'Board a country boat operated by local fishermen at the river basin for an exhilarating close-up view of the roaring spray and foaming plunge pool.',
        },
        {
          title: 'Experience the evening illumination of the waterfall',
          body: 'Watch the falls transform after dusk as dynamic multi-coloured floodlights illuminate the cascading water sheets against the dark river canyon.',
        },
        {
          title: 'Explore the prehistoric stalactite caves of Kanger Valley',
          body: 'Take a day excursion into nearby Kanger Valley National Park to explore the deep subterranean limestone caverns of Kutumsar and Dandak.',
        },
        {
          title: 'Discover Bastar Dhokra and wrought-iron craft',
          body: 'Visit indigenous artisan hamlets in nearby Kondagaon and Kumharpara to witness traditional 4,000-year-old lost-wax bell metal casting (Dhokra) and iron smithing.',
        },
      ],
      nearby: [
        {
          id: 'tirathgarh-falls',
          blurb: 'A stunning multi-tiered white cataract dropping over 100 metres inside Kanger Valley National Park, roughly 35 km south of Jagdalpur.',
        },
        {
          id: 'kanger-valley-national-park',
          blurb: 'A dense biosphere reserve of sal forests, deep gorges, and subterranean limestone caves sheltering the Bastar Hill Myna.',
        },
        {
          id: 'danteshwari-temple-dantewada',
          blurb: 'An ancient 14th-century Shakti Peeth shrine situated at the confluence of the Shankini and Dhankini rivers, ~85 km from Jagdalpur.',
        },
      ],
      stayAndEat: {
        stay: [
          {
            title: 'Dandami Luxury Resort (Chhattisgarh Tourism)',
            body: 'State-run luxury cottages and deluxe swiss tents perched directly along the cliff edge overlooking the waterfall, featuring private balconies, gardens, and dining.',
          },
          {
            title: 'Hotels in Jagdalpur City',
            body: 'A wide range of budget and mid-range business hotels, lodges, and guest houses situated 38 km away in Jagdalpur near the palace and bus stand.',
          },
          {
            title: 'Eco-Cottages & Forest Rest Houses',
            body: 'Rustic forest department rest houses and eco-camps nestled inside Kanger Valley National Park and Tirathgarh.',
          },
        ],
        eat: [
          {
            title: 'Aamat (Bastar Mixed Vegetable Soup)',
            body: 'A traditional tribal soup prepared from tender bamboo shoots (karil), seasonal wild vegetables, and lentils, slow-cooked in earthenware pots.',
          },
          {
            title: 'Bafauri & Chana Dal Delicacies',
            body: 'Steamed spiced Bengal gram (chana dal) dumplings tossed with mustard seeds, curry leaves, and green chilies, served as an oil-free, healthy snack.',
          },
          {
            title: 'Chaprah (Red Ant Chutney)',
            body: 'A unique tribal culinary specialty prepared from wild red weaver ants and their eggs collected from forest canopies, crushed with ginger, garlic, and fiery chilies.',
          },
          {
            title: 'Kodo Millet & Dubki Kadhi',
            body: 'Nutritious local kodo millet porridge or steamed rice served with dubki kadhi—soft spiced lentil dumplings simmered in tangy buttermilk gravy.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Water safety & gorge ledge precautions',
          body: 'The Indravati gorge has treacherous currents, submerged rocks, and sudden water level surges. Strictly stay behind safety railings at viewpoints and never attempt swimming near the plunge pool or wading into upper river currents during the monsoon.',
        },
        {
          title: 'Ethical tribal interaction & craft buying',
          body: 'Bastar is home to indigenous Gond, Maria, and Muria tribal communities. Treat weekly haats (tribal village markets) with cultural sensitivity; always ask before photographing people. Support local craft by purchasing certified Dhokra bell-metal and wrought-iron artifacts directly from artisan cooperatives.',
        },
        {
          title: 'Seasonal packing & insect protection',
          body: 'During monsoon months (July–October), carry dependable raincoats, waterproof bags for electronic equipment, and sturdy anti-slip footwear for wet stone steps. Winter visits require light woolens for cool river evenings (12°C).',
        },
      ],
    },
    nearby: ['tirathgarh-falls', 'kanger-valley-national-park', 'danteshwari-temple-dantewada'],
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
    name: 'Spiti Valley',
    state: 'himachal-pradesh',
    region: 'North',
    treasures: ['places', 'nature', 'culture'],
    treasureTags: ['places', 'nature', 'culture'],
    moods: ['Mountains', 'Offbeat'],
    tagline: 'A middle land of high desert, prayer, and silence.',
    lastVerified: '2026-11-24',
    quickFacts: {
      idealDuration: '7 to 10 days',
      bestSeason: 'May to October',
      nearestAirport: 'Bhuntar Airport (KUU)',
      nearestRailway: 'Shimla / Chandigarh',
      languages: ['Spiti Bhoti', 'Hindi', 'English'],
      budget: { budget: '1500', mid: '3500', comfort: '7000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'May to October is the main travel window when high mountain passes are open, with daytime temperatures between 15°C and 25°C. November to April brings extreme cold (-15°C to -30°C) and heavy snow; the Manali route closes completely, leaving only the Shimla-Kinnaur road occasionally passable.',
          months: [5, 6, 7, 8, 9, 10],
        },
        sources: [
          { label: 'Himachal Tourism - Lahaul and Spiti', url: 'https://himachaltourism.gov.in/destination/lahaul-spiti/' },
          { label: 'District Lahaul and Spiti Administration', url: 'https://lahaulspiti.nic.in/' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Bhuntar Airport (Kullu-Manali Airport)',
          iata: 'KUU',
          city: 'Kullu',
          summary: 'Located approximately 245 km from Kaza via the Rohtang/Atal Tunnel and Kunzum Pass route. Flights are limited and weather-dependent; Chandigarh International Airport (IXC, ~450 km) is the primary major gateway.',
        },
        sources: [
          { label: 'Himachal Tourism - How to Reach Lahaul & Spiti', url: 'https://himachaltourism.gov.in/' },
          { label: 'District Lahaul and Spiti - Transport', url: 'https://lahaulspiti.nic.in/' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Shimla Railway Station / Chandigarh Junction (CDG)',
          summary: 'Shimla (~412 km) has a narrow-gauge toy train station from Kalka. Chandigarh Junction (~440 km) is the nearest major broad-gauge railhead connecting to all major Indian cities.',
        },
        sources: [
          { label: 'Himachal Tourism - Accessibility', url: 'https://himachaltourism.gov.in/' },
          { label: 'District Lahaul and Spiti Administration', url: 'https://lahaulspiti.nic.in/' },
        ],
        lastVerified: '2026-11-24',
      },
      roads: {
        value: {
          summary: 'Two principal overland routes: the Shimla-Kinnaur route via Reckong Peo, Nako, and Tabo (~412 km, open almost year-round with a gradual ascent), and the Manali route via Atal Tunnel, Gramphu, and Kunzum Pass (~200 km, strictly seasonal from June to October).',
        },
        sources: [
          { label: 'District Lahaul and Spiti - Road Routes', url: 'https://lahaulspiti.nic.in/' },
          { label: 'Himachal Pradesh Tourism Department', url: 'https://himachaltourism.gov.in/' },
        ],
        lastVerified: '2026-11-24',
      },
      permits: {
        value: {
          summary: 'Indian domestic travellers do not require an Inner Line Permit for the standard Spiti Valley circuit, though government photo ID must be logged at security checkpoints (such as Sumdo). Foreign nationals must obtain an Inner Line / Protected Area Permit (PAP) to transit through border-adjacent areas like Khab and Sumdo.',
        },
        sources: [
          { label: 'District Lahaul and Spiti - Foreigner Permits', url: 'https://lahaulspiti.nic.in/' },
          { label: 'Himachal Pradesh Tourism Official Portal', url: 'https://himachaltourism.gov.in/' },
        ],
        lastVerified: '2026-11-24',
      },
      altitude: {
        value: {
          base: { label: 'Kaza base elevation', elevation: '~3,800 m' },
          highPoint: { label: 'Kunzum Pass', elevation: '4,551 m' },
          advice: 'Because Spiti sits between 3,600 m and 4,500 m, plan at least two days of acclimatisation. Taking the gradual Shimla-Kinnaur route helps avoid acute mountain sickness (AMS); stay hydrated and avoid strenuous trekking on arrival.',
        },
        sources: [
          { label: 'District Lahaul and Spiti - Topography', url: 'https://lahaulspiti.nic.in/' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    images: ['himachal-pradesh-spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827'],
    gallery: [
      'himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169',
      'himachal-pradesh-spiti-valley-dhankar-gompa-14-gje-66655426',
    ],
    whyVisit: [
      'Spiti Valley is a high-altitude desert world carved by the Spiti River between dramatic scree slopes and snowy ridges. Ancient Tibetan Buddhist gompas such as Key, Tabo, and Dhankar cling like swallows\' nests to sheer cliffs above barren riverbeds, preserving thousand-year-old murals and peaceful prayer halls. The silence here is vast and untamed, punctuated only by wind in prayer flags and the ring of village streams. Come for the raw Himalayan scale, stay for the warmth of mud-brick village homestays, and leave touched by a pace of life governed purely by seasons and sunlight.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Visit Key Monastery at morning prayers',
          body: 'Climb up to the iconic hilltop fortress-monastery overlooking the Spiti River, join the monks during early morning butter-tea chants, and explore ancient assembly halls.',
        },
        {
          title: 'Explore the 1000-year-old murals at Tabo',
          body: 'Step into the dim mud-brick shrine rooms of Tabo Monastery, a UNESCO-recognized sanctuary preserving exquisite 10th-century Indo-Tibetan frescoes and stucco statues.',
        },
        {
          title: 'Cross high passes to Chandratal Lake',
          body: 'Journey over the 4,551-metre Kunzum Pass to reach the crescent-shaped blue waters of Chandratal, surrounded by bare scree peaks and alpine silence.',
        },
        {
          title: 'Send a postcard from Hikkim',
          body: 'Walk through the high-altitude village of Hikkim (~4,400 m) and mail a handwritten letter from one of the world\'s highest post offices.',
        },
        {
          title: 'Search for marine fossils in Langza',
          body: 'Stroll across the limestone terraces beneath Chau Chau Kang Nilda peak in Langza, where prehistoric Tethys Sea ammonite fossils lie embedded in the shale.',
        },
      ],
      nearby: [
        {
          id: 'kaza',
          blurb: 'The administrative heart of Spiti Valley, home to a bustling market, local bakeries, fuel pumps, and the starting point for high village loops.',
        },
        {
          id: 'tabo',
          blurb: 'A quiet valley village centered on the ancient mud monastery founded in 996 CE, famous for its historic meditation caves.',
        },
        {
          id: 'chandratal',
          blurb: 'A spectacular crescent-shaped glacial lake at 4,300 metres along the Kunzum-Manali route, known for striking color changes throughout the day.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Overland access is strictly mountain-road based. Enter via Shimla and Kinnaur for gradual altitude adjustment, or take the shorter, seasonal Manali-Kunzum highway during summer months.',
        ferryRoutes: 'HRTC (Himachal Road Transport Corporation) runs regular mountain buses connecting Shimla, Reckong Peo, Kaza, and Manali during the summer window.',
        acclimatisation: 'Pacing advisory: Spend at least 2 nights ascending through Kinnaur (Kalpa/Nako) before reaching Kaza (3,800 m) to ensure safe physiological acclimatisation to thin mountain air.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'Village homestays',
            body: 'Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals.',
          },
          {
            title: 'Guesthouses & small hotels',
            body: 'Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets.',
          },
          {
            title: 'Seasonal camps',
            body: 'Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness.',
          },
        ],
        eat: [
          {
            title: 'Tsampa & Barley dishes',
            body: 'Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple.',
          },
          {
            title: 'Thukpa & Thenthuk',
            body: 'Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings.',
          },
          {
            title: 'Butter tea & Seabuckthorn',
            body: 'Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Responsible travel & waste rules',
          body: 'Spiti is an ecologically fragile cold desert. Single-use plastic bottles should be strictly avoided; carry refillable flasks and pack out all non-biodegradable waste to major road junctions.',
        },
        {
          title: 'Monastery & village etiquette',
          body: 'Dress modestly, remove footwear before entering prayer halls, circumambulate stupas and mani walls clockwise, and always request permission before taking photos of monks or inside shrines.',
        },
        {
          title: 'What to pack & seasonal care',
          body: 'Bring thermal layers, windproof and fleece jackets, high-SPF sunscreen, UV-rated sunglasses, lip balm, broad-spectrum cold medication, and sturdy hiking shoes.',
        },
      ],
    },
    practicalGuide: {
      houseboatAccess: 'Overland access is strictly mountain-road based. Enter via Shimla and Kinnaur for gradual altitude adjustment, or take the shorter, seasonal Manali-Kunzum highway during summer months.',
      ferryRoutes: 'HRTC (Himachal Road Transport Corporation) runs regular mountain buses connecting Shimla, Reckong Peo, Kaza, and Manali during the summer window.',
      acclimatisation: 'Pacing advisory: Spend at least 2 nights ascending through Kinnaur (Kalpa/Nako) before reaching Kaza (3,800 m) to ensure safe physiological acclimatisation to thin mountain air.',
    },
    stayAndEat: {
      stay: [
        {
          title: 'Village homestays',
          body: 'Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals.',
        },
        {
          title: 'Guesthouses & small hotels',
          body: 'Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets.',
        },
        {
          title: 'Seasonal camps',
          body: 'Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness.',
        },
      ],
      eat: [
        {
          title: 'Tsampa & Barley dishes',
          body: 'Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple.',
        },
        {
          title: 'Thukpa & Thenthuk',
          body: 'Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings.',
        },
        {
          title: 'Butter tea & Seabuckthorn',
          body: 'Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C.',
        },
      ],
    },
    travellerNotes: [
      {
        title: 'Responsible travel & waste rules',
        body: 'Spiti is an ecologically fragile cold desert. Single-use plastic bottles should be strictly avoided; carry refillable flasks and pack out all non-biodegradable waste to major road junctions.',
      },
      {
        title: 'Monastery & village etiquette',
        body: 'Dress modestly, remove footwear before entering prayer halls, circumambulate stupas and mani walls clockwise, and always request permission before taking photos of monks or inside shrines.',
      },
      {
        title: 'What to pack & seasonal care',
        body: 'Bring thermal layers, windproof and fleece jackets, high-SPF sunscreen, UV-rated sunglasses, lip balm, broad-spectrum cold medication, and sturdy hiking shoes.',
      },
    ],
    nearby: ['kaza', 'tabo', 'chandratal'],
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
    name: 'Khajuraho',
    state: 'madhya-pradesh',
    region: 'Central',
    treasures: ['places', 'culture', 'stories'],
    treasureTags: ['places', 'culture', 'stories'],
    moods: ['Heritage', 'Architecture'],
    tagline: 'Stone carved into celestial celebration and stillness.',
    lastVerified: '2026-11-24',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Khajuraho Airport (HJR)',
      nearestRailway: 'Khajuraho Railway Station (KURJ)',
      languages: ['Hindi', 'Bundeli', 'English'],
      budget: { budget: '1200', mid: '3000', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the ideal season, characterized by mild sunny days (15°C to 28°C) and cool evenings, perfect for exploring the open-air stone temples on foot. February features the renowned Khajuraho Dance Festival with illuminated monuments as backdrops. April to June brings intense summer heat with temperatures exceeding 42°C, while July to September sees monsoons and high humidity.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Madhya Pradesh Tourism - Khajuraho Destination Guide', url: 'https://www.mptourism.com/destination-khajuraho.html' },
          { label: 'UNESCO World Heritage Centre - Khajuraho Group of Monuments', url: 'https://whc.unesco.org/en/list/240/' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Khajuraho Airport',
          iata: 'HJR',
          city: 'Khajuraho',
          summary: 'Located just 5 km from Khajuraho town and the Western Group of Temples, offering domestic flight connectivity to Delhi and Varanasi. Taxis and auto-rickshaws connect the terminal to nearby hotels within 10 to 15 minutes.',
        },
        sources: [
          { label: 'Madhya Pradesh Tourism - Khajuraho Guide', url: 'https://www.mptourism.com/destination-khajuraho.html' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Khajuraho Railway Station (KURJ)',
          summary: 'Situated roughly 5 to 7 km from the temple precinct, with direct daily trains from New Delhi (UP Sampark Kranti Express), Jhansi, and Kanpur. Major alternate junction railheads include Mahoba Junction (~65 km), Satna Junction (~117 km), and VGL Jhansi Junction (~175 km) for broad-gauge express routes across India.',
        },
        sources: [
          { label: 'Madhya Pradesh Tourism - Transport & Access', url: 'https://www.mptourism.com/destination-khajuraho.html' },
        ],
        lastVerified: '2026-11-24',
      },
      roads: {
        value: {
          summary: 'National Highway 39 connects Khajuraho to Jhansi (175 km, approx. 4 hours), Orchha (170 km), Satna (117 km), and Panna (45 km). Regular Madhya Pradesh state transport and private buses operate daily connecting to Jhansi, Gwalior, and Bhopal, alongside private chauffeur-driven taxis.',
        },
        sources: [
          { label: 'Madhya Pradesh Tourism - Khajuraho Road Connectivity', url: 'https://www.mptourism.com/destination-khajuraho.html' },
        ],
        lastVerified: '2026-11-24',
      },
      permits: {
        value: {
          summary: 'The Archaeological Survey of India (ASI) manages the ticketed Western Group of Temples, open daily from sunrise to sunset (approx. 6:00 AM to 6:00 PM). Entry is ₹40 for Indian citizens and SAARC/BIMSTEC visitors, and ₹600 for foreign tourists (free for children under 15), which includes same-day admission to the ASI Archaeological Museum. The Eastern and Southern temple groups are free to visit and require no tickets. Online e-tickets can be booked via the official ASI portal.',
        },
        sources: [
          { label: 'Archaeological Survey of India (ASI) - Bhopal Circle', url: 'https://asi.nic.in/' },
          { label: 'Madhya Pradesh Tourism - Khajuraho Monuments', url: 'https://www.mptourism.com/destination-khajuraho.html' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    images: ['madhya-pradesh-khajuraho-kandariya-mahadeva-temple-khajuraho-madhya-pradesh-india-002-186361431'],
    gallery: [
      'madhya-pradesh-khajuraho-western-group-of-temples-khajuraho-20-51930797',
      'madhya-pradesh-khajuraho-lakshmana-temple-in-khajuraho-123588190',
    ],
    whyVisit: [
      'Khajuraho is an open-air celebration of life in sandstone, rising from the tranquil scrub and agricultural plains of Bundelkhand. Between 950 and 1050 CE, Chandela rulers and master artisans raised upwards of eighty-five soaring Nagara-style temples, of which twenty-two survive today. What draws travellers across oceans is the sheer expressive vitality carved into their facades: celestial sura-sundaris applying kohl or plucking thorns, intricate bands of musicians, ascetics, mythic beasts, and frankly celebratory erotic friezes that balance spirituality and human desire with breathtaking sculptural poise. Come at dawn when the buff sandstone warms to amber under the first light, linger through the quiet unpaved lanes of the old village, and discover a world where stone breathes with human grace.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Wander the Western Group at dawn',
          body: 'Enter the main ticketed precinct as the gates open at sunrise to experience Kandariya Mahadeva, Lakshmana, and Devi Jagdambi in cool morning quiet when low sunlight brings out the deep relief of thousands of friezes.',
        },
        {
          title: 'Marvel at Kandariya Mahadeva\'s shikhara',
          body: 'Gaze up at the 31-metre spire replicating Mount Meru, adorned with eighty-four miniature replicas cascading like mountain peaks, representing the pinnacle of Nagara temple architecture.',
        },
        {
          title: 'Explore the quiet Eastern and Southern Jain temples',
          body: 'Take a bicycle or e-rickshaw to the uncrowded Eastern Group to admire the exquisite Parsvanatha and Adinatha temples, and head south to Duladeo and Chaturbhuj temples in rural fields.',
        },
        {
          title: 'Attend the Khajuraho Dance Festival in February',
          body: 'If travelling in late winter, experience world-class classical dancers performing Kathak, Bharatanatyam, and Odissi against the dramatic illuminated temple terraces under star-filled skies.',
        },
        {
          title: 'Excursion to Raneh Falls and Ken River Canyon',
          body: 'Take an afternoon drive 20 km east to witness the Ken River carve a 30-metre deep canyon through striking pink, green, and red volcanic granite rock.',
        },
      ],
      nearby: [
        {
          id: 'panna-national-park',
          blurb: 'A dry deciduous tiger reserve and vulture sanctuary along the Ken River, located roughly 45 km from Khajuraho.',
        },
        {
          id: 'raneh-falls',
          blurb: 'A spectacular canyon of crystalline pink and grey granite rock formations carved by the Ken River, 20 km away.',
        },
        {
          id: 'orchha',
          blurb: 'A poetic medieval palace and cenotaph town along the Betwa River, roughly 170 km west and easily combined on a heritage circuit.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Bicycle rentals, battery-operated e-rickshaws, and auto-rickshaws provide easy, low-carbon transportation between the Western, Eastern, and Southern temple groups.',
        ferryRoutes: 'Daily government and private highway coaches connect Khajuraho with Jhansi, Orchha, Satna, and Chhatarpur; local taxis are readily hired from the town square.',
        acclimatisation: 'Allow 2 to 3 days to explore all three temple groups leisurely, visit the ASI Archaeological Museum, and take a half-day excursion to Raneh Falls or Panna.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'MP Tourism heritage properties',
            body: 'Well-maintained state-run retreats like MPT Payal and MPT Jhankar located walking distance from the Western Group, featuring serene gardens and clean amenities.',
          },
          {
            title: 'Heritage hotels & boutique resorts',
            body: 'Refined properties inspired by Bundelkhand architecture offering courtyards, swimming pools, and peaceful village views on the edge of town.',
          },
          {
            title: 'Local guesthouses & homestays',
            body: 'Family-operated guesthouses and rooftop homestays in Khajuraho village offering authentic local hospitality, bike rentals, and warm home cooking.',
          },
        ],
        eat: [
          {
            title: 'Bundelkhandi Daal Bafla',
            body: 'Crisp, roasted whole-wheat dumplings simmered then baked, broken open and bathed in pure desi ghee, served with spicy tuvar dal, garlic chutney, and potato chokha.',
          },
          {
            title: 'Bara & Maheri',
            body: 'Traditional Bundelkhand specialties including urad dal dumplings soaked in spiced buttermilk (bara) and comforting slow-cooked broken wheat porridge simmered with curd.',
          },
          {
            title: 'Jalebi with Rabri & local sweets',
            body: 'Fresh morning spirals of crisp saffron jalebi paired with rich thickened rabri, along with traditional milk-fudge mawa sweets from bazaar confectioners.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Temple photography & monument care',
          body: 'The temples are fragile sandstone treasures. Never touch, lean on, or climb upon carved plinths or statues. Professional tripod photography and drone usage require prior written ASI permits.',
        },
        {
          title: 'Active worship & footwear etiquette',
          body: 'The 10th-century Matangeshwar Temple remains an active place of daily Shiva worship. Remove shoes, dress respectfully covering knees and shoulders, and maintain silence during prayer rituals.',
        },
        {
          title: 'Seasonal packing & sun protection',
          body: 'Winter mornings and evenings are crisp, needing light sweaters or shawls. Days are bright; pack wide-brim hats, UV sunglasses, sunscreen, slip-on shoes for frequent temple entry, and refillable water bottles.',
        },
      ],
    },
    practicalGuide: {
      houseboatAccess: 'Bicycle rentals, battery-operated e-rickshaws, and auto-rickshaws provide easy, low-carbon transportation between the Western, Eastern, and Southern temple groups.',
      ferryRoutes: 'Daily government and private highway coaches connect Khajuraho with Jhansi, Orchha, Satna, and Chhatarpur; local taxis are readily hired from the town square.',
      acclimatisation: 'Allow 2 to 3 days to explore all three temple groups leisurely, visit the ASI Archaeological Museum, and take a half-day excursion to Raneh Falls or Panna.',
    },
    stayAndEat: {
      stay: [
        {
          title: 'MP Tourism heritage properties',
          body: 'Well-maintained state-run retreats like MPT Payal and MPT Jhankar located walking distance from the Western Group, featuring serene gardens and clean amenities.',
        },
        {
          title: 'Heritage hotels & boutique resorts',
          body: 'Refined properties inspired by Bundelkhand architecture offering courtyards, swimming pools, and peaceful village views on the edge of town.',
        },
        {
          title: 'Local guesthouses & homestays',
          body: 'Family-operated guesthouses and rooftop homestays in Khajuraho village offering authentic local hospitality, bike rentals, and warm home cooking.',
        },
      ],
      eat: [
        {
          title: 'Bundelkhandi Daal Bafla',
          body: 'Crisp, roasted whole-wheat dumplings simmered then baked, broken open and bathed in pure desi ghee, served with spicy tuvar dal, garlic chutney, and potato chokha.',
        },
        {
          title: 'Bara & Maheri',
          body: 'Traditional Bundelkhand specialties including urad dal dumplings soaked in spiced buttermilk (bara) and comforting slow-cooked broken wheat porridge simmered with curd.',
        },
        {
          title: 'Jalebi with Rabri & local sweets',
          body: 'Fresh morning spirals of crisp saffron jalebi paired with rich thickened rabri, along with traditional milk-fudge mawa sweets from bazaar confectioners.',
        },
      ],
    },
    travellerNotes: [
      {
        title: 'Temple photography & monument care',
        body: 'The temples are fragile sandstone treasures. Never touch, lean on, or climb upon carved plinths or statues. Professional tripod photography and drone usage require prior written ASI permits.',
      },
      {
        title: 'Active worship & footwear etiquette',
        body: 'The 10th-century Matangeshwar Temple remains an active place of daily Shiva worship. Remove shoes, dress respectfully covering knees and shoulders, and maintain silence during prayer rituals.',
      },
      {
        title: 'Seasonal packing & sun protection',
        body: 'Winter mornings and evenings are crisp, needing light sweaters or shawls. Days are bright; pack wide-brim hats, UV sunglasses, sunscreen, slip-on shoes for frequent temple entry, and refillable water bottles.',
      },
    ],
    nearby: ['panna-national-park', 'raneh-falls', 'orchha'],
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
    name: 'Madurai',
    state: 'tamil-nadu',
    region: 'South',
    treasures: ['culture', 'food', 'stories'],
    treasureTags: ['culture', 'food', 'stories'],
    moods: ['Heritage', 'Spiritual', 'Culinary'],
    tagline: 'The temple city that never sleeps, carved in living devotion.',
    lastVerified: '2026-11-24',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Madurai Airport (IXM)',
      nearestRailway: 'Madurai Junction (MDU)',
      languages: ['Tamil', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the most pleasant travel season with temperatures ranging between 20°C and 29°C, suitable for visiting temples and exploring heritage street markets. April to June brings intense summer heat exceeding 38°C with high humidity, while July to September receives moderate monsoon rains.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Tamil Nadu Tourism - Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
          { label: 'District Administration Madurai - How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestAirport: {
        value: {
          name: 'Madurai Airport',
          iata: 'IXM',
          city: 'Madurai',
          summary: 'Situated at Avaniyapuram, approximately 10 to 12 km south of the city centre and Meenakshi Temple. Operates domestic flights to Chennai, Bengaluru, Mumbai, Delhi, and Hyderabad, as well as select international routes to Colombo, Dubai, and Singapore. Pre-paid taxis and app cabs are available outside the arrival gate.',
        },
        sources: [
          { label: 'District Administration Madurai - How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Incredible India - Madurai', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai' },
        ],
        lastVerified: '2026-11-24',
      },
      nearestRailway: {
        value: {
          station: 'Madurai Junction (MDU)',
          summary: 'Located in the city centre roughly 1 to 2 km west of the Meenakshi Amman Temple complex. Serves as a major divisional headquarters on Southern Railway with extensive daily express and superfast train connections across India, including Chennai (Tejas Express, Pandian Express), Bengaluru, Mumbai, and New Delhi.',
        },
        sources: [
          { label: 'District Administration Madurai - How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Tamil Nadu Tourism - Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
        ],
        lastVerified: '2026-11-24',
      },
      roads: {
        value: {
          summary: 'Centrally connected across South India via National Highways including NH 44 (linking to Kanyakumari, Bengaluru, and Kashmir), NH 85 (towards Kochi), and NH 38. Frequent state transport buses (TNSTC, SETC) and private coaches run 24/7 out of Mattuthavani Integrated Bus Terminus (MGR Bus Stand) and Arappalayam Bus Stand.',
        },
        sources: [
          { label: 'District Administration Madurai - How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Tamil Nadu Tourism - Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
        ],
        lastVerified: '2026-11-24',
      },
      permits: {
        value: {
          summary: 'No special regional entry permits are required for Indian or international travellers. At Sri Meenakshi Sundareswarar Temple, entry to the outer temple complex is unticketed, while the Thousand Pillar Hall (Art Museum) requires ticketed entry; check the official temple or district site for current guidelines. Mobile phones, digital cameras, and recording devices are strictly prohibited within temple premises and must be deposited at cloakrooms outside the gopurams. Strict traditional dress codes apply.',
        },
        sources: [
          { label: 'District Administration Madurai - Tourist Places', url: 'https://madurai.nic.in/tourist-places/' },
          { label: 'Incredible India - Madurai', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai' },
        ],
        lastVerified: '2026-11-24',
      },
    },
    images: ['tamil-nadu-madurai-meenakshi-temple-gopuram-madurai-india-194228255'],
    gallery: [
      'tamil-nadu-madurai-meenakshi-temple-pillars-madurai-india-194228263',
      'tamil-nadu-madurai-s-tn-34-meenakshi-amman-temple-south-gopuram-enriched-with-delicate-stuc-51779947',
    ],
    whyVisit: [
      'Madurai is one of the world\'s great living temple cities, where life has turned in concentric squares around the Meenakshi Sundareswarar Temple for more than two millennia. The town wakes before dawn to the scent of freshly strung Madurai Malli jasmine, the chime of bells, and the rhythmic beat of parotta makers on street corners. Four soaring gopurams, swarming with thousands of polychrome stone sculptures of gods, demons, and celestial guardians, command the skyline from every angle. Yet Madurai is never merely a monument; it is a throbbing, nocturnal southern capital celebrated as Thoonga Nagaram—the city that never sleeps. Come for the staggering Dravidian stonework of the Thousand Pillar Hall, linger in midnight food messes over bun parotta and chilled Jigarthanda, and feel the sacred pulse of Tamil civilisation in full voice.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Wander the Meenakshi Amman Temple complex',
          body: 'Enter through the soaring South Gopuram (52 metres high) into 15 acres of pillared halls, sacred tanks, and shrines swarming with painted mythological figures and active morning worship.',
        },
        {
          title: 'Explore the Thousand Pillar Hall',
          body: 'Walk through the 16th-century Aayiram Kaal Mandapam to study 985 exquisitely sculpted stone columns, musical granite pillars, and ancient bronze icons in the temple art museum.',
        },
        {
          title: 'Marvel at Thirumalai Nayakkar Mahal',
          body: 'Visit the 1636 CE royal palace to gaze at colossal stucco-work pillars, grand arches blending Dravidian and Islamic design, and attend the evening light and sound show.',
        },
        {
          title: 'Savor Jigarthanda and night street food',
          body: 'Join locals at heritage stalls around East Marret Street for a tall glass of icy, almond-gum Jigarthanda, followed by flaky hot bun parotta and fiery curries.',
        },
        {
          title: 'Experience the morning flower market',
          body: 'Head to the vibrant wholesale jasmine market near Mattuthavani before sunrise to see mounds of GI-tagged Madurai Malligai traded amid intense, fragrant hustle.',
        },
      ],
      nearby: [
        {
          id: 'alagar-kovil',
          blurb: 'A scenic Vishnu temple nestled at the foot of Alagar Hills, 21 km northeast, known for delicate stone carvings and forested surroundings.',
        },
        {
          id: 'thirupparankundram',
          blurb: 'One of the six holy abodes of Lord Murugan, carved into a solid rock hill 8 km southwest of the city.',
        },
        {
          id: 'rameswaram',
          blurb: 'A sacred island pilgrimage destination with vast sculpted temple corridors and ocean vistas, 170 km southeast by road or rail.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Auto-rickshaws, cycle rickshaws, and local city buses connect all major sights around the central Masi and Veli concentric streets surrounding the temple.',
        ferryRoutes: 'Round-the-clock express bus routes link Madurai with Chennai, Trichy, Thanjavur, Rameswaram, and Kanyakumari from Mattuthavani and Arappalayam bus terminals.',
        acclimatisation: 'Pacing advisory: Spend at least 2 full days to experience Meenakshi Temple across both morning and night rituals, explore royal palaces, and sample the rich nocturnal street food culture.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'TTDC Hotel Tamil Nadu & city retreats',
            body: 'Government-operated Tamil Nadu Tourism properties on West Veli Street and Alagar Kovil Road offering dependable comfort, parking, and helpful travel desks.',
          },
          {
            title: 'Temple precinct hotels & lodges',
            body: 'Convenient guesthouses and mid-range hotels clustered around the central West Perumal Maistry and Veli streets, steps away from the temple gopurams.',
          },
          {
            title: 'Heritage resorts & hilltop escapes',
            body: 'Atmospheric properties set on Pasumalai Hill offering expansive garden courtyards, colonial heritage charm, and bird\'s-eye panoramas of the city temple towers.',
          },
        ],
        eat: [
          {
            title: 'Madurai Jigarthanda',
            body: 'The iconic cooling royal beverage made of condensed milk, almond gum (badam pisin), nannari sarsaparilla syrup, and rich local ice cream, perfected by generational street vendors.',
          },
          {
            title: 'Bun Parotta & Kari Dosa',
            body: 'Flaky, buttery, round pan-tossed parottas kneaded light and crisp, paired with layered kari dosa topped with egg and richly seasoned minced meat or spicy salna.',
          },
          {
            title: 'Steaming Idlis & Pongal',
            body: 'Pillowy-soft fermented rice idlis and ghee-laced ven pongal served on banana leaves with four varieties of fresh coconut and coriander chutneys and piping hot sambar.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Strict temple dress code',
          body: 'Traditional conservative attire is mandatory at Meenakshi Amman Temple. Men must wear dhotis (veshti) with shirt or formal trousers; women must wear sarees, half-sarees, or churidars with dupatta. Shorts, lungis, and sleeveless attire are not permitted.',
        },
        {
          title: 'Mobile phone & electronics ban',
          body: 'Mobile phones, cameras, and recording devices are strictly prohibited inside Meenakshi Temple premises. Secure cloakrooms are provided at the temple entrance gates to deposit electronics and footwear before queueing.',
        },
        {
          title: 'Sanctum entry & temple etiquette',
          body: 'While the outer courtyards and Thousand Pillar Hall are open to all visitors, the innermost sanctums (garbhagrihas) of Meenakshi and Sundareswarar are reserved for practicing Hindus. Walk clockwise around shrines and respect worship quietude.',
        },
      ],
    },
    practicalGuide: {
      houseboatAccess: 'Auto-rickshaws, cycle rickshaws, and local city buses connect all major sights around the central Masi and Veli concentric streets surrounding the temple.',
      ferryRoutes: 'Round-the-clock express bus routes link Madurai with Chennai, Trichy, Thanjavur, Rameswaram, and Kanyakumari from Mattuthavani and Arappalayam bus terminals.',
      acclimatisation: 'Pacing advisory: Spend at least 2 full days to experience Meenakshi Temple across both morning and night rituals, explore royal palaces, and sample the rich nocturnal street food culture.',
    },
    stayAndEat: {
      stay: [
        {
          title: 'TTDC Hotel Tamil Nadu & city retreats',
          body: 'Government-operated Tamil Nadu Tourism properties on West Veli Street and Alagar Kovil Road offering dependable comfort, parking, and helpful travel desks.',
        },
        {
          title: 'Temple precinct hotels & lodges',
          body: 'Convenient guesthouses and mid-range hotels clustered around the central West Perumal Maistry and Veli streets, steps away from the temple gopurams.',
        },
        {
          title: 'Heritage resorts & hilltop escapes',
          body: 'Atmospheric properties set on Pasumalai Hill offering expansive garden courtyards, colonial heritage charm, and bird\'s-eye panoramas of the city temple towers.',
        },
      ],
      eat: [
        {
          title: 'Madurai Jigarthanda',
          body: 'The iconic cooling royal beverage made of condensed milk, almond gum (badam pisin), nannari sarsaparilla syrup, and rich local ice cream, perfected by generational street vendors.',
        },
        {
          title: 'Bun Parotta & Kari Dosa',
          body: 'Flaky, buttery, round pan-tossed parottas kneaded light and crisp, paired with layered kari dosa topped with egg and richly seasoned minced meat or spicy salna.',
        },
        {
          title: 'Steaming Idlis & Pongal',
          body: 'Pillowy-soft fermented rice idlis and ghee-laced ven pongal served on banana leaves with four varieties of fresh coconut and coriander chutneys and piping hot sambar.',
        },
      ],
    },
    travellerNotes: [
      {
        title: 'Strict temple dress code',
        body: 'Traditional conservative attire is mandatory at Meenakshi Amman Temple. Men must wear dhotis (veshti) with shirt or formal trousers; women must wear sarees, half-sarees, or churidars with dupatta. Shorts, lungis, and sleeveless attire are not permitted.',
      },
      {
        title: 'Mobile phone & electronics ban',
        body: 'Mobile phones, cameras, and recording devices are strictly prohibited inside Meenakshi Temple premises. Secure cloakrooms are provided at the temple entrance gates to deposit electronics and footwear before queueing.',
      },
      {
        title: 'Sanctum entry & temple etiquette',
        body: 'While the outer courtyards and Thousand Pillar Hall are open to all visitors, the innermost sanctums (garbhagrihas) of Meenakshi and Sundareswarar are reserved for practicing Hindus. Walk clockwise around shrines and respect worship quietude.',
      },
    ],
    nearby: ['alagar-kovil', 'thirupparankundram', 'rameswaram'],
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
    name: 'Rishikesh',
    state: 'uttarakhand',
    region: 'North',
    treasures: ['places', 'nature', 'culture'],
    treasureTags: ['places', 'nature', 'culture'],
    moods: ['Spiritual', 'Mountains', 'Adventure'],
    tagline: 'Where the Ganges leaves the mountains in prayer and emerald rapids.',
    lastVerified: '2026-12-03',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'September to May (winter nights are cold; peak comfort Sep–Nov & Feb–Apr)',
      nearestAirport: 'Jolly Grant Airport (DED)',
      nearestRailway: 'Haridwar Junction / Yog Nagari Rishikesh',
      languages: ['Hindi', 'Garhwali', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'September to May covers the main dry-weather travel season, with distinct windows by activity. Incredible India highlights September to November and February to April for comfortable spiritual travel and outdoor exploration; monthly temperatures warm from 5.3°C–27.2°C in December and 5.4°C–24.4°C in January to 12.0°C–36.4°C in March, before daytime highs climb sharply in April (17.4°C–42.8°C) and May (20.7°C–45.7°C). December and January offer clear, sunny days well suited to ashram stays, meditation, and evening Ganga Aarti, though early mornings and nights are cold. Uttarakhand Tourism recommends September to June for white-water rafting on the Ganga and advises avoiding the monsoon (July and August, when district rainfall peaks and rivers swell dangerously); heavy rain begins in June.',
          months: [9, 10, 11, 12, 1, 2, 3, 4, 5],
        },
        sources: [
          { label: 'Incredible India - Rishikesh', url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh' },
          { label: 'Uttarakhand Tourism - Rishikesh', url: 'https://uttarakhandtourism.gov.in/destination/rishikesh' },
          { label: 'Uttarakhand Tourism - River Rafting', url: 'https://uttarakhandtourism.gov.in/feel-thrill/river-rafting' },
          { label: 'District Administration Dehradun - Climate', url: 'https://dehradun.nic.in/climate/' },
          { label: 'District Administration Dehradun - Rishikesh', url: 'https://dehradun.nic.in/tourist-place/dehradun/' },
        ],
        lastVerified: '2026-12-03',
      },
      nearestAirport: {
        value: {
          name: 'Dehradun Jolly Grant Airport',
          iata: 'DED',
          city: 'Dehradun',
          summary: 'Located at Jolly Grant, approximately 20 to 22 km northwest of Rishikesh (about 30 to 45 minutes by taxi or bus). Offers regular domestic flights connecting to New Delhi, Mumbai, Bengaluru, Ahmedabad, and Lucknow. Taxis and airport shuttle services are available at the terminal.',
        },
        sources: [
          { label: 'District Administration Dehradun - How to Reach', url: 'https://dehradun.nic.in/how-to-reach/' },
          { label: 'District Administration Dehradun - Rishikesh', url: 'https://dehradun.nic.in/tourist-place/rishikesh/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'Haridwar Junction (HW) / Yog Nagari Rishikesh (YNRK)',
          summary: 'Yog Nagari Rishikesh (YNRK) and legacy Rishikesh station (RKSH) serve the town, while Haridwar Junction (HW, ~25 km away) is the primary broad-gauge railhead connecting express and superfast trains (including Shatabdi, Jan Shatabdi, and Vande Bharat) from Delhi, Mumbai, Kolkata, and Varanasi. Frequent buses and taxis connect Haridwar to Rishikesh in 40 minutes.',
        },
        sources: [
          { label: 'District Administration Dehradun - Tourist Place Rishikesh', url: 'https://dehradun.nic.in/tourist-place/rishikesh/' },
          { label: 'Incredible India - Rishikesh', url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'National Highway 58 (NH 58) and NH 7 connect Rishikesh directly to Haridwar (25 km), Dehradun (45 km), and New Delhi (~240 km, roughly 5 to 6 hours drive via the Meerut Expressway). State transport buses (UTC) and private coaches run round-the-clock from Delhi ISBT Kashmiri Gate into the Rishikesh bus depot.',
        },
        sources: [
          { label: 'District Administration Dehradun - How to Reach', url: 'https://dehradun.nic.in/how-to-reach/' },
          { label: 'District Administration Dehradun - Tourist Place Rishikesh', url: 'https://dehradun.nic.in/tourist-place/rishikesh/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'No general entry permits are required for Indian or foreign nationals visiting Rishikesh. Certain heritage sites like the Beatles Ashram (Chaurasi Kutia within Rajaji Tiger Reserve boundary) require ticketed entry at the gate; check the official forest or tourism site for current rules. River rafting operations require registration with certified operators adhering to Uttarakhand Tourism safety guidelines. In the municipal temple zones around the Ganges, alcohol and non-vegetarian food are strictly prohibited by law.',
        },
        sources: [
          { label: 'District Administration Dehradun - Tourist Place Rishikesh', url: 'https://dehradun.nic.in/tourist-place/rishikesh/' },
          { label: 'Incredible India - Rishikesh', url: 'https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['uttarakhand-rishikesh-ganges-and-the-shivalik-ranges-near-rishikesh-7317362'],
    gallery: [
      'uttarakhand-rishikesh-rishikesh-lakshman-jhula-by-kaustubh-nayyar-59761668',
      'uttarakhand-rishikesh-aarti-at-triveni-ghat-rishikesh-85637077',
    ],
    whyVisit: [
      'Rishikesh is where the jade-green waters of the Ganges spill out from the steep Himalayan gorges into the gentle plains of northern India. The town carries a dual pulse: serene contemplation in century-old riverside ashrams where temple bells and chanting drift over the water at dusk, alongside the adrenaline of white-water rafts carving through foam rapids in upstream gorges. Across the iconic suspension bridges of Ram Jhula and Lakshman Jhula, the foothills rise sheer and green, dotted with temples, meditation caves, and cafes alive with travellers from across the globe. Come for the transcendent quiet of dawn meditation by the riverbanks, linger for the golden warmth of evening Ganga Aarti at Triveni Ghat, and discover a sanctuary where the physical mountain wilderness and spiritual devotion meet in effortless harmony.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Attend the evening Ganga Aarti at Triveni Ghat',
          body: 'Join hundreds of pilgrims and sadhus as dusk falls on the wide stone steps, listening to Vedic chants, rhythmic drums, and watching hundreds of leaf-boat oil lamps float into the dark river.',
        },
        {
          title: 'Experience yoga and meditation at an ashram',
          body: 'Participate in early morning Hatha or Ashtanga yoga classes and pranayama sessions guided by seasoned teachers in historic ashrams like Parmarth Niketan or Sivananda.',
        },
        {
          title: 'Explore the historic Beatles Ashram (Chaurasi Kutia)',
          body: 'Walk through the overgrown stone meditation domes, murals, and forest trails of Maharishi Mahesh Yogi\'s 1968 sanctuary inside the forested boundary of Rajaji Tiger Reserve.',
        },
        {
          title: 'White-water rafting through the Ganges gorges',
          body: 'Embark on an exhilarating river run from Shivpuri or Marine Drive down to Rishikesh, navigating classic Class III rapids like Roller Coaster and Golf Course.',
        },
        {
          title: 'Sunrise hike to Kunjapuri Devi Temple',
          body: 'Drive early to this hilltop temple at 1,645 metres above sea level to watch the morning sun illuminate the snow-capped Himalayan peaks of Banderpooch, Chaukhamba, and Swargarohini.',
        },
      ],
      nearby: [
        {
          id: 'haridwar',
          blurb: 'Ancient pilgrimage city where the Ganges enters the plains, 25 km south, famous for Har Ki Pauri and majestic evening rituals.',
        },
        {
          id: 'rajaji-national-park',
          blurb: 'Sprawling Shivalik tiger and elephant reserve along the river foothills, bordering the southern reaches of Rishikesh.',
        },
        {
          id: 'shivpuri',
          blurb: 'A scenic riverside village 16 km upstream, renowned as the primary launch pad for white-water rafting expeditions and beach camps.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Shared auto-rickshaws (Vikrams), e-rickshaws, and walking bridges connect the town centre with Tapovan, Ram Jhula, and Swarg Ashram across the river.',
        ferryRoutes: 'State transport buses and regular taxis link Rishikesh to Haridwar, Dehradun, and Char Dham routes; local motorboats ferry passengers across the Ganga near Ram Jhula.',
        acclimatisation: 'Pacing advisory: Plan at least 3 to 4 days to balance ashram yoga sessions, river activities, temple visits, and a day trip into the lower Himalayan foothills.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'Ashrams & spiritual retreats',
            body: 'Traditional monastic and residential ashrams such as Parmarth Niketan, Sivananda Ashram, and Geeta Bhawan offering peaceful rooms, daily yoga, guided meditation, and simple vegetarian meals along the riverbanks.',
          },
          {
            title: 'Boutique yoga resorts & eco-lodges',
            body: 'Wellness resorts and ayurvedic spas located in Tapovan and upper hills of Shivpuri, offering panoramic views of forested ridges, wellness therapies, and quiet reading terraces.',
          },
          {
            title: 'Backpacker hostels & riverside camps',
            body: 'Lively riverside camps along the upper Ganges stretch (Shivpuri and Marine Drive) and modern traveler hostels in Tapovan with rooftop cafes overlooking the river valley.',
          },
        ],
        eat: [
          {
            title: 'Satvik thalis & ashram bhojan',
            body: 'Pure vegetarian meals cooked without onion or garlic, centering on seasonal vegetables, yellow dal, kheer, and fresh whole-wheat rotis prepared in traditional ashram kitchens.',
          },
          {
            title: 'Ayurvedic herbal teas & health cafes',
            body: 'Organic cafes in Tapovan and Lakshman Jhula serving cold-pressed juices, kombucha, turmeric-ginger lattes, wholesome smoothie bowls, and gluten-free millet flatbreads.',
          },
          {
            title: 'Garhwali mountain specialties',
            body: 'Local Himalayan cuisine including Kafuli (creamy spiced spinach and fenugreek greens), Chainsu (roasted black gram dal curry), and hot Garhwali jhangora (barnyard millet) kheer.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Ganges current & river safety',
          body: 'The Ganga in Rishikesh flows with powerful, deceptive Himalayan undercurrents and glacial temperatures. Never attempt to swim across or bathe unattended outside designated ghats with safety chains. For river rafting, only book through licensed operators providing certified lifejackets and helmets.',
        },
        {
          title: 'Holy town regulations & etiquette',
          body: 'Rishikesh is a designated sacred spiritual center; the sale and consumption of alcohol, meat, and fish are strictly prohibited within town limits. Remove footwear before stepping onto bathing ghats or entering temples, dress modestly covering shoulders and knees, and avoid using soap or shampoo in the river.',
        },
        {
          title: 'Evening Ganga Aarti at Triveni Ghat & Parmarth',
          body: 'Arrive at least 45 minutes before dusk to secure a place on the river steps for the evening prayers. Maintain silent reverence during the conch shell blowing and camphor lamp rituals.',
        },
        {
          title: 'What to pack & seasonal layers',
          body: 'Slip-on sandals for frequent temple visits, modest cotton clothing for yoga and ashram visits, warm layers for winter evenings (temperatures drop sharply after sunset), and refillable water bottles (single-use plastic is banned).',
        },
      ],
    },
    practicalGuide: {
      houseboatAccess: 'Shared auto-rickshaws (Vikrams), e-rickshaws, and walking bridges connect the town centre with Tapovan, Ram Jhula, and Swarg Ashram across the river.',
      ferryRoutes: 'State transport buses and regular taxis link Rishikesh to Haridwar, Dehradun, and Char Dham routes; local motorboats ferry passengers across the Ganga near Ram Jhula.',
      acclimatisation: 'Pacing advisory: Plan at least 3 to 4 days to balance ashram yoga sessions, river activities, temple visits, and a day trip into the lower Himalayan foothills.',
    },
    stayAndEat: {
      stay: [
        {
          title: 'Ashrams & spiritual retreats',
          body: 'Traditional monastic and residential ashrams such as Parmarth Niketan, Sivananda Ashram, and Geeta Bhawan offering peaceful rooms, daily yoga, guided meditation, and simple vegetarian meals along the riverbanks.',
        },
        {
          title: 'Boutique yoga resorts & eco-lodges',
          body: 'Wellness resorts and ayurvedic spas located in Tapovan and upper hills of Shivpuri, offering panoramic views of forested ridges, wellness therapies, and quiet reading terraces.',
        },
        {
          title: 'Backpacker hostels & riverside camps',
          body: 'Lively riverside camps along the upper Ganges stretch (Shivpuri and Marine Drive) and modern traveler hostels in Tapovan with rooftop cafes overlooking the river valley.',
        },
      ],
      eat: [
        {
          title: 'Satvik thalis & ashram bhojan',
          body: 'Pure vegetarian meals cooked without onion or garlic, centering on seasonal vegetables, yellow dal, kheer, and fresh whole-wheat rotis prepared in traditional ashram kitchens.',
        },
        {
          title: 'Ayurvedic herbal teas & health cafes',
          body: 'Organic cafes in Tapovan and Lakshman Jhula serving cold-pressed juices, kombucha, turmeric-ginger lattes, wholesome smoothie bowls, and gluten-free millet flatbreads.',
        },
        {
          title: 'Garhwali mountain specialties',
          body: 'Local Himalayan cuisine including Kafuli (creamy spiced spinach and fenugreek greens), Chainsu (roasted black gram dal curry), and hot Garhwali jhangora (barnyard millet) kheer.',
        },
      ],
    },
    travellerNotes: [
      {
        title: 'Ganges current & river safety',
        body: 'The Ganga in Rishikesh flows with powerful, deceptive Himalayan undercurrents and glacial temperatures. Never attempt to swim across or bathe unattended outside designated ghats with safety chains. For river rafting, only book through licensed operators providing certified lifejackets and helmets.',
      },
      {
        title: 'Holy town regulations & etiquette',
        body: 'Rishikesh is a designated sacred spiritual center; the sale and consumption of alcohol, meat, and fish are strictly prohibited within town limits. Remove footwear before stepping onto bathing ghats or entering temples, dress modestly covering shoulders and knees, and avoid using soap or shampoo in the river.',
      },
      {
        title: 'Evening Ganga Aarti at Triveni Ghat & Parmarth',
        body: 'Arrive at least 45 minutes before dusk to secure a place on the river steps for the evening prayers. Maintain silent reverence during the conch shell blowing and camphor lamp rituals.',
      },
      {
        title: 'What to pack & seasonal layers',
        body: 'Slip-on sandals for frequent temple visits, modest cotton clothing for yoga and ashram visits, warm layers for winter evenings (temperatures drop sharply after sunset), and refillable water bottles (single-use plastic is banned).',
      },
    ],
    nearby: ['haridwar', 'rajaji-national-park', 'shivpuri'],
  },
  {
    id: 'darjeeling',
    status: 'draft',
    tier: 'standard',
    title: 'Darjeeling',
    name: 'Darjeeling',
    state: 'west-bengal',
    region: 'East',
    treasures: ['places', 'nature', 'food'],
    treasureTags: ['places', 'nature', 'food'],
    moods: ['Mountains', 'Heritage', 'Culinary'],
    tagline: 'The Queen of the Hills, steeped in emerald tea and Himalayan vistas.',
    lastVerified: '2026-11-27',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'March to May & October to December',
      nearestAirport: 'Bagdogra Airport (IXB)',
      nearestRailway: 'New Jalpaiguri (NJP) / Darjeeling (DHR)',
      languages: ['Nepali', 'Bengali', 'Hindi', 'English'],
      budget: { budget: '1500', mid: '3500', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'March to May and October to December are the prime travel seasons. Spring (March to May) brings mild daytime temperatures (11°C to 19°C), blooming rhododendrons, and fresh tea garden flushes. Autumn into early winter (October to December) offers crisp mountain air, deep blue skies, and the clearest panoramic views of Mount Kangchenjunga. January and February are cold (2°C to 10°C) with occasional frost, while June to September brings heavy monsoon rains, thick mountain mist, and potential road delays.',
          months: [3, 4, 5, 10, 11, 12],
        },
        sources: [
          { label: 'Incredible India - Darjeeling', url: 'https://www.incredibleindia.gov.in/en/west-bengal/darjeeling' },
          { label: 'District Administration Darjeeling - Tourism', url: 'https://darjeeling.gov.in/tourist-places/' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestAirport: {
        value: {
          name: 'Bagdogra Airport',
          iata: 'IXB',
          city: 'Siliguri',
          summary: 'Located in the plains near Siliguri, approximately 90 km south of Darjeeling via National Highway 110 (roughly 3 to 3.5 hours drive by hill taxi or shared vehicle). Operates regular domestic flights to Kolkata, New Delhi, Bengaluru, Mumbai, and Guwahati, with international connections to Paro and Bangkok. Pre-paid taxi counters and shared jeeps operate outside the arrival terminal.',
        },
        sources: [
          { label: 'District Administration Darjeeling - How to Reach', url: 'https://darjeeling.gov.in/how-to-reach/' },
          { label: 'Incredible India - Darjeeling', url: 'https://www.incredibleindia.gov.in/en/west-bengal/darjeeling' },
        ],
        lastVerified: '2026-11-27',
      },
      nearestRailway: {
        value: {
          station: 'New Jalpaiguri Junction (NJP) / Darjeeling Himalayan Railway (DHR)',
          summary: 'New Jalpaiguri Junction (NJP, ~88 km away) in Siliguri is the primary broad-gauge railhead connecting express, Rajdhani, and Vande Bharat trains across India. From NJP, travelers reach Darjeeling in 3 to 3.5 hours by road. In addition, the historic narrow-gauge Darjeeling Himalayan Railway (Toy Train) connects NJP to Darjeeling along an 88 km mountain track, and operates popular steam joyrides between Darjeeling and Ghum.',
        },
        sources: [
          { label: 'District Administration Darjeeling - How to Reach', url: 'https://darjeeling.gov.in/how-to-reach/' },
          { label: 'UNESCO World Heritage Centre - Mountain Railways of India', url: 'https://whc.unesco.org/en/list/944/' },
        ],
        lastVerified: '2026-11-27',
      },
      roads: {
        value: {
          summary: 'Connected from Siliguri (~77 to 88 km) via multiple scenic hill highways including NH 110 (via Kurseong), the Rohini road, and the Pankhabari route. Regular state transport buses (NBSTC) and private shared jeeps depart continuously from Tenzing Norgay Bus Terminus in Siliguri, alongside private tourist cabs.',
        },
        sources: [
          { label: 'District Administration Darjeeling - How to Reach', url: 'https://darjeeling.gov.in/how-to-reach/' },
          { label: 'District Administration Darjeeling - Tourist Places', url: 'https://darjeeling.gov.in/tourist-places/' },
        ],
        lastVerified: '2026-11-27',
      },
      permits: {
        value: {
          summary: 'Neither Indian citizens nor foreign nationals require any permit to visit Darjeeling town, Kurseong, or Mirik (foreign visitors require only a valid Indian visa and passport). However, trekking into protected high-altitude border wilderness such as Singalila National Park (Sandakphu–Phalut trek) requires entry permits from the Forest Department obtained at Manebhanjan, where foreign trekkers must also register with local police authorities.',
        },
        sources: [
          { label: 'District Administration Darjeeling - Tourist Places', url: 'https://darjeeling.gov.in/tourist-places/' },
          { label: 'Incredible India - Darjeeling', url: 'https://www.incredibleindia.gov.in/en/west-bengal/darjeeling' },
        ],
        lastVerified: '2026-11-27',
      },
    },
    images: ['west-bengal-darjeeling-morning-sunlight-on-kangchenjunga-summit-view-from-darjeeling-west-benga-49409435'],
    gallery: [
      'west-bengal-darjeeling-batasia-loop-in-the-mist-134477650',
      'west-bengal-darjeeling-darjeeling-india-tea-plantations-in-mountains-106327124',
    ],
    whyVisit: [
      'Darjeeling clings to a high mountain ridge in the Eastern Himalayas at over 2,000 metres, where emerald tea gardens tumble down mist-laden valleys beneath the towering white ramparts of Mount Kangchenjunga. The town preserves a singular hill-station rhythm: the whistle of century-old steam locomotives climbing through street markets on the Darjeeling Himalayan Railway, early morning crowds watching the sunrise turn the world\'s third-highest peak to rose gold from Tiger Hill, and the warm aroma of fresh-baked pastries and first-flush tea at heritage cafes on Chowrasta Mall. Here, Victorian colonial stone churches stand beside Tibetan Buddhist gompas fluttering with prayer flags, while Nepali, Bhutia, and Lepcha traditions shape vibrant street bazaars. Come for the majesty of the high mountain views, linger for the timeless heritage of its tea estates, and leave with the cool mountain quiet of the Himalayan foothills.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Watch dawn light strike Kangchenjunga from Tiger Hill',
          body: 'Drive before sunrise to 2,590 metres at Tiger Hill to witness the morning sun illuminate the towering snowy summits of Kangchenjunga and the Himalayan range in brilliant shades of pink and gold.',
        },
        {
          title: 'Ride the historic DHR Toy Train across Batasia Loop',
          body: 'Board a vintage British-built steam engine for a UNESCO World Heritage joyride from Darjeeling to Ghum, looping around the panoramic memorial gardens of Batasia Loop with mountain views.',
        },
        {
          title: 'Tour the Happy Valley Tea Estate',
          body: 'Walk through terraced emerald slopes at one of Darjeeling\'s oldest organic tea plantations (established in 1854), watching tea pluckers at work and learning the artisanal processing of muscatel teas.',
        },
        {
          title: 'Visit Padmaja Naidu Himalayan Zoological Park & HMI',
          body: 'Explore dedicated high-altitude conservation enclosures home to red pandas and snow leopards, followed by the historic Everest exhibits at the Himalayan Mountaineering Institute.',
        },
        {
          title: 'Stroll Chowrasta and enjoy high tea at Glenary\'s',
          body: 'Amble along the pedestrian-only promenade of The Mall at Chowrasta, browse local woolen stalls, and settle into a heritage veranda for Darjeeling black tea and warm apple strudel.',
        },
      ],
      nearby: [
        {
          id: 'kurseong',
          blurb: 'A quieter hill town 30 km south, famous for misty pine forests, historic schools, and sprawling tea estates like Makaibari.',
        },
        {
          id: 'mirik',
          blurb: 'A scenic valley town built around the peaceful waters of Sumendu Lake, surrounded by cardamom groves and orange orchards, 45 km away.',
        },
        {
          id: 'kalimpong',
          blurb: 'A historic Himalayan trade post 50 km east, renowned for horticulture nurseries, Tibetan monasteries, and views over the Teesta River.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Shared taxis, walking paths, and local jeeps connect Chowrasta Mall, the DHR railway station, and valley tea estates; the central town promenade is pedestrian-only.',
        ferryRoutes: 'Frequent shared jeeps and private cabs connect Darjeeling to Siliguri (Tenzing Norgay Bus Stand), NJP station, Gangtok, and Kalimpong from the central Lebong and Club Side taxi stands.',
        acclimatisation: 'Pacing advisory: Plan 3 to 4 days to comfortably experience the early-morning Tiger Hill sunrise, take a DHR joyride, tour historic tea gardens, and explore Himalayan wildlife sanctuaries.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'Colonial heritage hotels',
            body: 'Atmospheric Raj-era retreats on Observatory Hill and Gandhi Road featuring vintage wood paneling, open fireplaces, afternoon high tea, and landscaped gardens overlooking the mountains.',
          },
          {
            title: 'Tea estate planter bungalows',
            body: 'Restored colonial heritage bungalows set amidst working tea gardens in surrounding valleys, offering immersive tea tastings, estate walks, and tranquil hillside seclusion.',
          },
          {
            title: 'Town guesthouses & homestays',
            body: 'Welcoming family-run stays and modern boutique lodges clustered within easy walking distance of Chowrasta Mall, providing warm mountain hospitality and valley views.',
          },
        ],
        eat: [
          {
            title: 'First-Flush Darjeeling Tea',
            body: 'Delicate, floral, and amber-hued artisanal teas from century-old Himalayan estates, brewed unadorned to appreciate nuanced muscatel flavors.',
          },
          {
            title: 'Steaming Momos & Thukpa',
            body: 'Hand-crimped dumplings stuffed with seasonal vegetables or minced chicken, paired with fiery dalle khursani chili paste and rich hot noodle broth (thukpa).',
          },
          {
            title: 'Sel Roti & Churpee',
            body: 'Traditional ring-shaped crisp fermented rice bread paired with spicy mountain potato curry (alu dum), alongside traditional local Himalayan cheese (churpee).',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Toy Train reservation & safety',
          body: 'DHR steam joyrides between Darjeeling and Ghum book out weeks in advance during peak spring and autumn seasons; reserve early via IRCTC. Never lean out of open doorways or attempt to board while the train is in motion along hill roads.',
        },
        {
          title: 'Protected area rules & trekking permits',
          body: 'While Darjeeling town has open entry, high-altitude treks into Singalila National Park (Sandakphu route) require official entry permits at Manebhanjan, mandatory local guides, and foreigner passport registration at border checkpoints.',
        },
        {
          title: 'Strict plastic ban in the hills',
          body: 'Single-use plastic carry bags and non-biodegradable disposable plastics are strictly prohibited across Darjeeling municipality and hill areas. Carry reusable cloth bags and refillable water bottles to protect the fragile hill ecology.',
        },
        {
          title: 'Mountain packing & altitude essentials',
          body: 'Situated at 2,042 metres, mountain weather changes rapidly. Pack fleece jackets, warm thermal layers for cold mornings and nights (especially at Tiger Hill), a windproof rain jacket, sturdy walking shoes for steep cobblestone streets, and high-SPF sunscreen.',
        },
      ],
    },
    practicalGuide: {
      houseboatAccess: 'Shared taxis, walking paths, and local jeeps connect Chowrasta Mall, the DHR railway station, and valley tea estates; the central town promenade is pedestrian-only.',
      ferryRoutes: 'Frequent shared jeeps and private cabs connect Darjeeling to Siliguri (Tenzing Norgay Bus Stand), NJP station, Gangtok, and Kalimpong from the central Lebong and Club Side taxi stands.',
      acclimatisation: 'Pacing advisory: Plan 3 to 4 days to comfortably experience the early-morning Tiger Hill sunrise, take a DHR joyride, tour historic tea gardens, and explore Himalayan wildlife sanctuaries.',
    },
    stayAndEat: {
      stay: [
        {
          title: 'Colonial heritage hotels',
          body: 'Atmospheric Raj-era retreats on Observatory Hill and Gandhi Road featuring vintage wood paneling, open fireplaces, afternoon high tea, and landscaped gardens overlooking the mountains.',
        },
        {
          title: 'Tea estate planter bungalows',
          body: 'Restored colonial heritage bungalows set amidst working tea gardens in surrounding valleys, offering immersive tea tastings, estate walks, and tranquil hillside seclusion.',
        },
        {
          title: 'Town guesthouses & homestays',
          body: 'Welcoming family-run stays and modern boutique lodges clustered within easy walking distance of Chowrasta Mall, providing warm mountain hospitality and valley views.',
        },
      ],
      eat: [
        {
          title: 'First-Flush Darjeeling Tea',
          body: 'Delicate, floral, and amber-hued artisanal teas from century-old Himalayan estates, brewed unadorned to appreciate nuanced muscatel flavors.',
        },
        {
          title: 'Steaming Momos & Thukpa',
          body: 'Hand-crimped dumplings stuffed with seasonal vegetables or minced chicken, paired with fiery dalle khursani chili paste and rich hot noodle broth (thukpa).',
        },
        {
          title: 'Sel Roti & Churpee',
          body: 'Traditional ring-shaped crisp fermented rice bread paired with spicy mountain potato curry (alu dum), alongside traditional local Himalayan cheese (churpee).',
        },
      ],
    },
    travellerNotes: [
      {
        title: 'Toy Train reservation & safety',
        body: 'DHR steam joyrides between Darjeeling and Ghum book out weeks in advance during peak spring and autumn seasons; reserve early via IRCTC. Never lean out of open doorways or attempt to board while the train is in motion along hill roads.',
      },
      {
        title: 'Protected area rules & trekking permits',
        body: 'While Darjeeling town has open entry, high-altitude treks into Singalila National Park (Sandakphu route) require official entry permits at Manebhanjan, mandatory local guides, and foreigner passport registration at border checkpoints.',
      },
      {
        title: 'Strict plastic ban in the hills',
        body: 'Single-use plastic carry bags and non-biodegradable disposable plastics are strictly prohibited across Darjeeling municipality and hill areas. Carry reusable cloth bags and refillable water bottles to protect the fragile hill ecology.',
      },
      {
        title: 'Mountain packing & altitude essentials',
        body: 'Situated at 2,042 metres, mountain weather changes rapidly. Pack fleece jackets, warm thermal layers for cold mornings and nights (especially at Tiger Hill), a windproof rain jacket, sturdy walking shoes for steep cobblestone streets, and high-SPF sunscreen.',
      },
    ],
    nearby: ['kurseong', 'mirik', 'kalimpong'],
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
