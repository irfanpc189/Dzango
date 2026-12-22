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
  altName?: string;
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
    heritage?: VerifiedFact<{ summary: string }>;
    agriculture?: VerifiedFact<{ summary: string }>;
    culture?: VerifiedFact<{ summary: string }>;
    ecology?: VerifiedFact<{ summary: string }>;
    cuisine?: VerifiedFact<{ summary: string }>;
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
  permits:{value:{summary:'Inner areas such as Nubra Valley, Pangong Tso and Tso Moriri need a tourist fee receipt from the Leh administration (foreign nationals need a Protected Area Permit). Fees and rules change, so confirm on the official portal before you travel.'},note:'Entry fees, permit categories and online portal procedures vary by circuit and citizenship; confirm current requirements directly on the official Leh portal before travel.',sources:[{label:'Leh District Tourists Management System (official portal)',url:'https://www.lahdclehpermit.in/'},{label:'Leh district administration - green fee notice',url:'https://leh.nic.in/green-fee-shall-continue-to-remain-in-effect-for-domestic-tourists-visiting-leh/'}],lastVerified:'2026-11-09'},
  altitude:{value:{base:{label:'Leh base elevation',elevation:'about 3,500 m'},highPoint:{label:'Khardung La',elevation:'5,359 m'},advice:'Plan at least two days of rest in Leh before going higher. For symptoms and medical guidance, follow official health advice.'},sources:[{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-11-09'},
  heritage:{value:{summary:'Leh Palace is a nine-storey 17th-century royal residence completed under King Sengge Namgyal of the Namgyal dynasty; Alchi preserves 11th–13th century Kashmiri-Buddhist murals and woodwork.'},sources:[{label:'Wikipedia - Leh Palace',url:'https://en.wikipedia.org/wiki/Leh_Palace'},{label:'Wikipedia - Alchi Monastery',url:'https://en.wikipedia.org/wiki/Alchi_Monastery'}],lastVerified:'2026-12-14'},
  agriculture:{value:{summary:'Irrigated mountain oases cultivate naked barley (nas) and apricots (chuli) as seasonal staples.'},sources:[{label:'Wikipedia - Ladakh',url:'https://en.wikipedia.org/wiki/Ladakh'}],lastVerified:'2026-12-14'},
  ecology:{value:{summary:'Hanle in the Changthang plateau hosts the Indian Astronomical Observatory and India’s first Dark Sky Reserve.'},sources:[{label:'Wikipedia - Hanle, Ladakh',url:'https://en.wikipedia.org/wiki/Hanle,_Ladakh'}],lastVerified:'2026-12-14'},
  cuisine:{value:{summary:'Traditional Ladakhi fare includes Skyu (thumb-pressed dough stew), Chhutagi, Thukpa, Momos with chhurpi cheese, khambir sourdough, and salted butter tea (gur-gur chai).'},sources:[{label:'Wikipedia - Ladakhi cuisine',url:'https://en.wikipedia.org/wiki/Ladakhi_cuisine'}],lastVerified:'2026-12-14'}}, images:['ladakh-pangong-tso-ladakh'], gallery:['ladakh-nubra-valley-landscape-59732962','ladakh-thikse-monastery-leh-jammu-and-kashmir-han004-94619069'], treasureTags:['places','culture','nature'], whyVisit:['Ladakh is a high-altitude cold desert where the Indus carves through bare ochre ranges, white chortens mark mountain passes, and centuries-old monasteries cling to ridgelines above irrigated oases of barley (nas) and apricot (chuli) orchards. From the 17th-century nine-storey Leh Palace built under King Sengge Namgyal of the Namgyal dynasty to the riverside murals of Alchi and the monastic courtyards of Thiksey and Hemis, architectural heritage here is inseparable from Buddhist daily life.','The thin air above 3,500 metres sets a deliberate pace. Mornings begin with butter tea and prayer flags snapping over stone lanes; afternoons open onto stark glacial valleys, high passes such as Khardung La (5,359 m), and lakes like Pangong Tso whose mineral waters shift from slate to cobalt as clouds cross the Changthang plateau.'], editorial:{thingsToDo:[{title:"Wander Leh's old town & palace.",body:'Climb to the 17th-century Leh Palace overlooking the old bazaar, linger in mud-brick lanes below Namgyal Tsemo, and let your first two days stay unhurried while acclimatising.'},{title:'Visit a monastery at dawn.',body:'Hear morning prayers echo through Thiksey above the Indus, study Alchi’s early Kashmiri-Buddhist woodwork and frescoes, or attend mask-dance heritage at Hemis.'},{title:'Cross Khardung La into Nubra.',body:'Ascend the 5,359-metre pass to enter the Shyok and Nubra river valleys, where Diskit Monastery looks down over irrigated willow and seabuckthorn groves.'},{title:"Spend an evening in Hunder's dunes.",body:'Walk the high-altitude silver sand dunes of Nubra where river gravel, Bactrian camel pasture, and glaciated Karakoram peaks sit in one frame.'},{title:'Sit by Pangong Tso.',body:'Watch the trans-Himalayan saltwater lake shift from turquoise to deep indigo under moving cloud shadow along its barren shorelines.'},{title:'Look up at Changthang.',body:'Minimal light pollution and dry high-altitude air make the eastern plateau around Hanle one of India’s clearest dark-sky sanctuaries.'}],nearby:[{id:'leh',blurb:'The historic capital of the Namgyal kingdom. Prayer flags, a hilltop palace and bakeries in the old bazaar make it an essential base for acclimatising before venturing into the Indus Valley monasteries.'},{id:'nubra-valley',blurb:'Reached over Khardung La, Nubra is greener and lower than Leh. Villages, Diskit Monastery, and Hunder’s silver sand dunes lie along the Shyok River beneath snow-covered peaks.'},{id:'pangong-lake',blurb:'A long, narrow high-altitude lake whose colour shifts between blues and greens through the day. Go for the light, the silence and the sense of scale.'}],stayAndEat:{stay:[{title:'Homestays',body:'Village homestays in Sham, Nubra, and along trekking valleys offer warm Ladakhi kitchens, solar-heated rooms, and a direct window into seasonal agricultural life.'},{title:'Guesthouses',body:'Family-run guesthouses in Leh and Choglamsar provide apricot-shaded courtyard gardens, local hospitality, and a quiet base during acclimatisation.'}],eat:[{title:'Skyu & Chhutagi',body:'Traditional Ladakhi comfort dishes: Skyu is thumb-pressed wheat or barley dough simmered in a rich root-vegetable stew, while Chhutagi pairs bow-tie pasta with hearty broth.'},{title:'Thukpa & Momos',body:'Steaming Himalayan noodle soup and hand-pleated dumplings filled with local greens, vegetables, or chhurpi (aged yak or dzo milk cheese) served with fiery chili paste.'},{title:'Gur-gur chai & Khambir',body:'Salted Ladakhi butter tea churned in a wooden cylinder with milk and butter, paired with crusty sourdough khambir bread and sun-dried apricot jam.'}]},travellerNotes:[{title:'Plastic ban',body:'Leh district strictly discourages single-use plastic water bottles. Carry a reusable bottle and refill at purified water stations across town and homestays.'},{title:'Monastery etiquette',body:'Dress respectfully covering shoulders and knees. Walk clockwise around stupas and prayer wheels, remove shoes before entering prayer halls, and always ask before photographing resident monks or prayer rituals.'},{title:'Layering clothing',body:'Temperatures fluctuate drastically between direct sun and shade, and drop sharply at night or on mountain passes. Pack thermal base layers, a warm mid-layer, and a windproof, waterproof outer jacket.'}]}, nearby:['leh','nubra-valley','pangong-lake']}];
destinations.push(
  { id: 'alleppey', status: 'published', tier: 'standard', title: 'Alleppey', state: 'kerala', region: 'South', treasures: ['places', 'nature', 'food'], moods: ['Backwaters', 'Green'], tagline: 'Backwaters, paddy canals and quiet village mornings in Kerala.', lastVerified: '2026-11-11', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'October to March is the best time, when the weather is cool and pleasant. The monsoon (June to September) brings heavy rain that may limit some activities.', months: [10,11,12,1,2,3] }, sources: [{ label: 'Kerala Tourism - Alappuzha', url: 'https://www.keralatourism.org/destination/alappuzha-beach/60' }], lastVerified: '2026-11-11' }, nearestAirport: { value: { name: 'Cochin International Airport', iata: 'COK', city: 'Alappuzha', summary: 'Roughly 85 km north of Alappuzha; pre-paid taxis and highway coaches connect the airport directly to the backwaters.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11', note: 'Roughly 85 km from Alappuzha.' }, nearestRailway: { value: { station: 'Alappuzha (APL / ALLP)', summary: 'Direct rail connections connect Alappuzha station directly to Kochi, Trivandrum, and major South Indian junctions.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11' }, agriculture: { value: { summary: 'Kuttanad Below Sea Level Farming System (FAO GIAHS, 2013) cultivates Puncha Vayal paddy polders 0.6 to 2.2 metres below Mean Sea Level.' }, sources: [{ label: 'FAO GIAHS - Kuttanad Below Sea Level Farming System', url: 'https://www.fao.org/giahs/giahsaroundtheworld/designated-sites/asia-and-the-pacific/kuttanad-below-sea-level-farming-system/en/' }], lastVerified: '2026-12-14' }, heritage: { value: { summary: 'Alappuzha Lighthouse dates to 1862; traditional kettuvallam cargo barges were stitched with coir rope without iron nails, and the International Coir Museum documents Kerala coir heritage.' }, sources: [{ label: 'Directorate General of Lighthouses and Lightships · Alappuzha Lighthouse', url: 'https://www.dgll.nic.in/DGLL-light-house-location/about-kochi/alappuzha-lighthouse' }, { label: 'Kerala Tourism · Houseboat making', url: 'https://www.keralatourism.org/kerala-article/2012/houseboat-making-kerala/191' }, { label: 'Coir Board · International Coir Museum', url: 'https://coirboard.gov.in/?page_id=1731' }], lastVerified: '2026-12-14' }, culture: { value: { summary: 'Punnamada Lake hosts the annual Nehru Trophy Boat Race (Vallam Kali), instituted in 1952 with Chundan Vallam snake boats.' }, sources: [{ label: 'Wikipedia - Nehru Trophy Boat Race', url: 'https://en.wikipedia.org/wiki/Nehru_Trophy_Boat_Race' }], lastVerified: '2026-12-14' }, cuisine: { value: { summary: 'Backwater dishes include karimeen pollichathu, appam, puttu and kadala, kappa (tapioca), Kuttanad duck curry, and palm toddy.' }, sources: [{ label: 'Kerala Tourism · Kuttanadan cuisine', url: 'https://www.keralatourism.org/kerala-article/2019/kuttanadan-cuisine/972' }, { label: 'Kerala Tourism · Breakfast recipes', url: 'https://www.keralatourism.org/kerala-food/breakfast-recipes/' }, { label: 'Kerala Tourism · Kuttanad and local toddy', url: 'https://www.keralatourism.org/destination/kuttanad-alappuzha/59/' }], lastVerified: '2026-12-14' } }, images:['kerala-alleppey-backwaters'], gallery:['kerala-alleppey-alleppey-boat-houses-90449257','kerala-alleppey-kuttanad-beauty-68898630'], treasureTags:['places','nature','food'], whyVisit: ['Alleppey (Alappuzha) moves at the speed of water. Canals, lagoons, and Vembanad Lake thread past the below-sea-level polders of Kuttanad—recognized as a Globally Important Agricultural Heritage System for farming rice 0.6 to 2.2 metres below sea level behind earthen bunds. Here, waterways serve as the primary road: children board wooden ferries for school, coir workers ret coconut husks along shaded banks, and fishermen cast nets before dawn.', 'Historically a coastal hub for Kerala’s “Golden Fiber” coir trade and still the home of Punnamada Lake’s Nehru Trophy Boat Race (Vallam Kali, instituted in 1952 with 100-foot Chundan Vallam snake boats), Alleppey rewards travellers who slow down. Step off the main jetty onto a narrow shikara canoe or walk a village bund at dusk to feel the living rhythm between rice, water, and sky.'], editorial: { thingsToDo: [{ title: 'Drift narrow backwater canals', body: 'Pair a classic kettuvallam cruise across Vembanad Lake with an early-morning wooden canoe or shikara into quiet Kuttanad tributaries.' }, { title: 'Walk a Kuttanad paddy bund', body: 'Follow raised earthen footpaths separating emerald Puncha Vayal rice fields from the canal network and watch daily water-bus commutes.' }, { title: 'Trace the coir heritage', body: 'Visit the International Coir Museum or village spinning yards around Alappuzha to see how retted coconut husk is spun into golden yarn and matting.' }, { title: 'Watch dusk at Alappuzha Beach', body: 'Walk along the weathered 19th-century pier pillars and historic 1862 lighthouse as Arabian Sea light fades over the coast.' }, { title: 'Ride a public SWTD ferry', body: 'Join local commuters on a State Water Transport Department wooden boat from Alleppey jetty for an unhurried, unscripted view of lakeside life.' }], nearby: [{ id: 'kumarakom', blurb: 'Birdlife and quiet lake edges across Vembanad Lake, a softer extension of the same backwater world.' }, { id: 'marari-beach', blurb: 'A calmer stretch of palm-fringed coast north of town, for unhurried sand after days on the water.' }, { id: 'kochi', blurb: 'Where many journeys begin or end, with historic Fort Kochi lanes, spice warehouses and harbour views.' }], practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges—historically stitched with coir rope without iron nails—now outfitted with private viewing decks and dedicated on-board cooks.' }, { title: 'Waterside homestays', body: 'Family-run homes along Kuttanad canal banks and paddy borders offering serene verandas, home-cooked Keralan breakfasts, and direct canoe access.' }], eat: [{ title: 'Karimeen pollichathu', body: 'Fresh backwater pearl spot fish marinated in shallots, curry leaves, and black pepper, wrapped in banana leaf and slow-seared over coconut oil.' }, { title: 'Appam & Kuttanad duck curry', body: 'Lacy fermented rice-and-coconut hoppers paired with gently spiced vegetable stew or slow-simmered Kuttanad duck roast.' }, { title: 'Puttu, kadala & palm toddy', body: 'Steamed rice-flour cylinders with black chickpea curry for breakfast, or traditional toddy-parlour plates of kappa (tapioca) and freshwater fish.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }] }, practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges—historically stitched with coir rope without iron nails—now outfitted with private viewing decks and dedicated on-board cooks.' }, { title: 'Waterside homestays', body: 'Family-run homes along Kuttanad canal banks and paddy borders offering serene verandas, home-cooked Keralan breakfasts, and direct canoe access.' }], eat: [{ title: 'Karimeen pollichathu', body: 'Fresh backwater pearl spot fish marinated in shallots, curry leaves, and black pepper, wrapped in banana leaf and slow-seared over coconut oil.' }, { title: 'Appam & Kuttanad duck curry', body: 'Lacy fermented rice-and-coconut hoppers paired with gently spiced vegetable stew or slow-simmered Kuttanad duck roast.' }, { title: 'Puttu, kadala & palm toddy', body: 'Steamed rice-flour cylinders with black chickpea curry for breakfast, or traditional toddy-parlour plates of kappa (tapioca) and freshwater fish.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }], nearby: [] },
  { id: 'cherrapunji', status: 'published', tier: 'standard', title: 'Cherrapunji', altName: 'Sohra', state: 'meghalaya', region: 'Northeast', treasures: ['places', 'nature', 'culture'], moods: ['Rain', 'Living roots'], tagline: 'Plateau waterfalls, cloud valleys and Khasi living root bridges.', lastVerified: '2026-11-11', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'November to February is the driest and clearest season, good for views, treks and caves. June to September brings the waterfalls to full flow, with heavy rain, possible delays and cloud-hidden views.', months: [11,12,1,2,6,7,8,9] }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }, { label: 'WanderOn - Best time to visit Cherrapunji', url: 'https://wanderon.in/india-trips/meghalaya/best-time-to-visit-cherrapunji' }], lastVerified: '2026-11-11', note: 'The best season depends on whether you want clear views or full waterfalls.' }, nearestAirport: { value: { name: 'Shillong Airport', iata: 'SHL', alternative: { name: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati', iata: 'GAU' }, city: 'Shillong' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }, { label: 'India Guide - Cherrapunji', url: 'https://notify.india-guide.in/plan-a-trip/cherrapunji' }], lastVerified: '2026-11-11', note: "Shillong's airport is small with limited flights; many travellers fly into Guwahati. Cherrapunji is about 55 km from Shillong by road. Confirm flight availability before booking." }, nearestRailway: { value: { station: 'Guwahati (GHY)', summary: 'There is no railway station in Meghalaya; Guwahati is the nearest major railhead, followed by a road journey via Shillong.' }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/content/incredible-india/en/destinations/meghalaya/cherrapunjee.html' }], lastVerified: '2026-11-11' }, permits: { value: { summary: 'Meghalaya visitor registration rules are changing. Check Meghalaya Tourism for current requirements before travel.' }, sources: [{ label: 'The Shillong Times - virtual ILP (11 Jul 2026)', url: 'https://theshillongtimes.com/2026/07/11/meghalaya-all-set-to-introduce-virtual-ilp-for-tourists-visitors/' }, { label: 'Discover with Dheeraj - Meghalaya travel guide 2026', url: 'https://discoverwithdheeraj.com/meghalaya-travel-guide-2026/' }], lastVerified: '2026-11-11', note: 'Rules are in flux; this does not state whether a permit is required.' }, heritage: { value: { summary: 'Known indigenously as Sohra; Khasi communities grow Jingkieng Jri living root bridges by guiding Ficus elastica aerial roots through hollowed betel-nut trunks over 10 to 30 years.' }, sources: [{ label: 'UNESCO Tentative List - Jingkieng Jri', url: 'https://whc.unesco.org/en/tentativelists/6606/' }, { label: 'Wikipedia - Cherrapunji', url: 'https://en.wikipedia.org/wiki/Cherrapunji' }], lastVerified: '2026-12-14' }, culture: { value: { summary: 'Khasi society follows a matrilineal lineage (Ka Khadduh) and preserves Law Kyntang sacred forest groves.' }, sources: [{ label: 'Wikipedia - Khasi people', url: 'https://en.wikipedia.org/wiki/Khasi_people' }], lastVerified: '2026-12-14' }, ecology: { value: { summary: 'East Khasi Hills escarpment hosts karst limestone caves (Mawsmai, Arwah) and plateau waterfalls (Nohkalikai, Wei Sawdong).' }, sources: [{ label: 'Wikipedia - Cherrapunji', url: 'https://en.wikipedia.org/wiki/Cherrapunji' }], lastVerified: '2026-12-14' }, cuisine: { value: { summary: 'Traditional Khasi cuisine features Jadoh (rice cooked in meat stock), Dohneiiong (pork with black sesame), Tungrymbai (fermented soybeans), Pumaloi, and Pu Tharo.' }, sources: [{ label: 'Wikipedia - Khasi people', url: 'https://en.wikipedia.org/wiki/Khasi_people' }], lastVerified: '2026-12-14' } }, images:['meghalaya-cherrapunji-powerful-nohkalikai-waterfall-106143241'], gallery:['meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901','meghalaya-cherrapunji-nohkalikai-falls-v2-wiki-103764866'], treasureTags:['places','nature','culture'], whyVisit: ['Known locally as Sohra (“land of oranges”), Cherrapunji sits along the southern escarpment of the East Khasi Hills where monsoon clouds rising from the Bangladesh plains collide with sheer sandstone cliffs. Waterfalls such as Nohkalikai and Wei Sawdong plunge into deep emerald gorges, while centuries-old Khasi communities safeguard sacred groves (Law Kyntang) and pass heritage down through a matrilineal lineage led by the youngest daughter (Ka Khadduh).', 'Across the valleys below Sohra, Khasi villagers have spent generations practising living bio-engineering: guiding aerial roots of Ficus elastica rubber figs through hollowed betel-nut trunks over 10 to 30 years to grow Jingkieng Jri—living root bridges that strengthen with every monsoon flood. Walk these stone staircases at an unhurried pace, listen to the mist move across the canyon, and let the weather set the day.'], editorial: { thingsToDo: [{ title: 'Stand at Nohkalikai & Wei Sawdong', body: 'Watch monsoon mist part and close around Nohkalikai’s plunge pool and the multi-tiered limestone cascades tucked beneath Sohra’s rim.' }, { title: 'Walk to Nongriat’s Jingkieng Jri', body: 'Descend thousands of stone steps from Tyrna to cross the Umshiang Double-Decker Living Root Bridge, woven from living Ficus elastica roots over decades.' }, { title: 'Explore karst limestone caves', body: 'Walk illuminated and natural fossil-bearing chambers inside Mawsmai and Arwah caves carved through ancient marine limestone.' }, { title: 'Visit Sohra village markets', body: 'Browse weekly Khasi stalls for wild Sohra honey, cinnamon bark, betel leaf, and seasonal Khasi mandarin oranges.' }, { title: 'Pause at Mawkdok & plateau overlooks', body: 'On clear winter mornings, cliffside viewpoints open across deep green canyons toward the distant plains of Bangladesh.' }], nearby: [{ id: 'shillong', blurb: 'The hill capital 55 km north, known for pine ridges, Police Bazar markets, Khasi cafés and a vibrant live music scene.' }, { id: 'nongriat', blurb: 'A forested valley village reached on foot from Tyrna, home to the celebrated double-decker living root bridge.' }, { id: 'mawsmai', blurb: 'A plateau village surrounded by limestone caves, sacred forest groves and seasonal cliff waterfalls.' }], stayAndEat: { stay: [{ title: 'Village homestays', body: 'Simple, welcoming family-run guesthouses in Sohra, Tyrna, and Nongriat that put you within walking distance of trailheads and local kitchens.' }, { title: 'Plateau lodges', body: 'Stone-and-timber retreats perched along the Cherrapunji escarpment with wide canyon views when the clouds clear.' }], eat: [{ title: 'Jadoh', body: 'The signature Khasi meal of aromatic short-grain red or white rice cooked with turmeric, onions, ginger, and seasoned pork or chicken stock.' }, { title: 'Dohneiiong & Tungrymbai', body: 'Slow-cooked pork in nutty roasted black sesame paste (dohneiiong), alongside tungrymbai—fermented soybeans stir-fried with herbs and ginger.' }, { title: 'Pumaloi & Pu Tharo', body: 'Warm steamed powdered-rice cakes served from roadside stalls and village hearths with sweet black tea after wet valley climbs.' }] }, travellerNotes: [{ title: 'Sacred groves & root stewardship', body: 'Respect Law Kyntang sacred forest boundaries and village council notices. Never step off marked bridge planks, carve bark, or pull at aerial Ficus elastica roots.' }, { title: 'Plastic-free trails & local guides', body: 'Carry every wrapper back up from Nongriat and waterfall gorges; hiring certified local Khasi village guides directly supports trail and bridge maintenance.' }, { title: 'Monsoon & mist readiness', body: 'From June to September, expect sudden downpours, dense fog, and slick moss-covered stone steps. Pack high-grip trekking shoes, a breathable rain shell, and dry bags for electronics.' }] }, nearby: [] },
  {
    id: "varanasi",
    status: "published",
    tier: "standard",
    title: "Varanasi",
    name: "Varanasi",
    state: "uttar-pradesh",
    region: "North",
    treasures: [
      "culture",
      "stories",
      "food"
    ],
    treasureTags: [
      "culture",
      "stories",
      "food"
    ],
    moods: [
      "River Ghats",
      "Spirituality",
      "Silk Craft"
    ],
    tagline: "Dawn oars on the Ganga, layered sandstone ghats, and handloom alleys behind the river.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "October to March",
      nearestAirport: "Lal Bahadur Shastri International Airport (VNS)",
      nearestRailway: "Varanasi Junction (BSB)",
      languages: [
        "Hindi",
        "Bhojpuri",
        "Urdu",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings cool, dry walking weather suited to dawn river outings and exploring the ghats and Sarnath. December–January mornings can see heavy fog affecting flights and trains. Summer is very hot, and monsoon swells submerge lower ghat steps and restrict boats.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Incredible India · Varanasi",
            url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi"
          },
          {
            label: "Varanasi District · How to Reach",
            url: "https://varanasi.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Lal Bahadur Shastri International Airport",
          iata: "VNS",
          city: "Babatpur, Varanasi",
          summary: "Located ~22 to 25 km northwest of the city center and ~30 km from Sarnath, with regular domestic flights to major Indian hubs."
        },
        sources: [
          {
            label: "Varanasi District · How to Reach",
            url: "https://varanasi.nic.in/how-to-reach/"
          },
          {
            label: "UP Tourism · Varanasi",
            url: "https://upstdc.co.in/website/varanasi_tourism.aspx"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Varanasi Junction (BSB)",
          summary: "Main Cantonment railhead (~5–6 km from the central ghats), supplemented by Banaras (BSBS) and Pandit Deen Dayal Upadhyaya Junction (DDU) across the river."
        },
        sources: [
          {
            label: "Varanasi District · How to Reach",
            url: "https://varanasi.nic.in/how-to-reach/"
          },
          {
            label: "Incredible India · Varanasi",
            url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Taxis and auto-rickshaws stop at perimeter drop points such as Godowlia and Maidagin because pedestrian lanes surround the ghats and Kashi Vishwanath Dham. Continue on foot from the drop point."
        },
        sources: [
          {
            label: "Varanasi District · How to Reach",
            url: "https://varanasi.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Boat operations follow local river-safety and monsoon water-level notices. Check current ASI hours for Sarnath ruins and museum (historically closed Fridays for the museum)."
        },
        sources: [
          {
            label: "Varanasi District · Sarnath",
            url: "https://varanasi.nic.in/tourist-place/sarnath/"
          },
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Over eighty stone ghats line the western bank of the Ganga, linking residences, akharas, and shrines. Ten kilometres northeast lies Sarnath, where the monumental Dhamek Stupa marks the Buddha’s first sermon."
        },
        sources: [
          {
            label: "Varanasi District · Sarnath",
            url: "https://varanasi.nic.in/tourist-place/sarnath/"
          },
          {
            label: "Incredible India · Varanasi",
            url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Banaras Brocades and Sarees hold Geographical Indication registration (GI #99, certified 2009), recognizing silk handloom weaving with intricate zari motifs practiced across family workshops in and around Varanasi and Sarnath."
        },
        sources: [
          {
            label: "IP India · GI #99 Banaras Brocades & Sarees",
            url: "https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/99"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "River levels swing dramatically between dry winter months and peak monsoon floods when lower steps go underwater. Avoid single-use plastics along the steps and follow river-safety advisories on licensed boats."
        },
        sources: [
          {
            label: "Incredible India · Varanasi",
            url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Old-city kitchens specialize in crisp kachori sabzi mornings, sweet milk-based malaiyyo in deep winter, spiced chaats, lassi poured in clay kulhads, and traditional Banarasi paan."
        },
        sources: [
          {
            label: "Incredible India · Varanasi",
            url: "https://www.incredibleindia.gov.in/en/uttar-pradesh/varanasi"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "uttar-pradesh-varanasi-varanasi-2010-ghats3-14647377"
    ],
    gallery: [
      "uttar-pradesh-varanasi-varanasi-munshi-ghat3-14647396",
      "uttar-pradesh-varanasi-morning-aarti-at-assi-ghat-varanasi-1-146311170",
      "uttar-pradesh-varanasi-14-dhamek-stupa-sarnath-73246669",
      "uttar-pradesh-varanasi-dashashwamedh-ghat-varanasi-76575567"
    ],
    whyVisit: [
      "Varanasi is understood best from the curve of the Ganga. Stone ghats rise in continuous tiers along the western bank, shaping every hour of the day—morning bathing and quiet oars at Assi, palaces and pavilions catching amber light at Munshi Ghat, and brass lamps gathered at Dashashwamedh as dusk settles over the river.",
      "Step behind those stairs and the mood turns inward into narrow galis threaded with shrines, tea stalls, music schools, and wooden jacquard looms weaving GI-registered Banarasi silk. Ten kilometres beyond the dense riverfront, Sarnath opens into lawns, carved brick ruins, and the serene mass of Dhamek Stupa—a quiet counterpoint to the living city."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Trace the riverfront by boat at dawn",
          body: "Hire a licensed rowboat or walk south-to-north along the ghats as soft daylight picks out stone balconies and morning bathers."
        },
        {
          title: "Spend a quiet morning at Assi & Munshi Ghats",
          body: "Compare the calmer southern steps and morning music at Assi with the dramatic riverfront masonry of Darbhanga and Munshi Ghats."
        },
        {
          title: "Witness evening lamps at Dashashwamedh Ghat",
          body: "Arrive early to sit respectfully back from the ritual platforms as synchronized lamp ceremonies light the riverfront."
        },
        {
          title: "Travel out to Sarnath & Dhamek Stupa",
          body: "Set aside half a day for the monumental stupa, excavated monastery ruins, and ASI museum holding the polished Ashokan Lion Capital."
        },
        {
          title: "Visit a registered Banarasi handloom workshop",
          body: "Where invited, learn how silk warps and zari jacquards sustain family weaving traditions; check GI authenticity marks when purchasing textiles."
        }
      ],
      nearby: [
        {
          id: "sarnath",
          blurb: "Buddhist pilgrimage precinct and ASI archaeological museum ~10 km northeast."
        },
        {
          id: "ramnagar-fort",
          blurb: "Eighteenth-century sandstone fort palace across the river from Tulsi Ghat."
        },
        {
          id: "bodh-gaya",
          blurb: "Mahabodhi Temple and enlightenment precinct further east across the Gangetic plain."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Riverfront heritage houses or Assi / Cantt stays",
            body: "Staying near Assi offers calmer morning access to the ghats, while heritage mansions near central ghats require walking from vehicle drop points."
          }
        ],
        eat: [
          {
            title: "Morning kachori, winter malaiyyo & chaats",
            body: "Eat where turnover is steady—steaming kachori sabzi early, clay-cup lassi midday, and crisp tamatar chaat after sunset."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Photograph with dignity along the ghats",
          body: "Never photograph cremation rituals, private bathing, or grieving families. Treat every ghat and shrine as a working place of worship and grief rather than a stage set."
        },
        {
          title: "Follow water-level & licensed-boat guidance",
          body: "Use licensed boats with lifejackets and respect seasonal flood restrictions during the monsoon, when strong currents submerge lower steps."
        },
        {
          title: "Allow pedestrian buffer times",
          body: "Vehicles stop at perimeter points like Godowlia and Maidagin; keep footwear comfortable and allow extra time during winter fog or major festivals like Dev Deepawali."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Vehicles drop visitors at Godowlia, Maidagin, or Assi crossings; lanes to central ghats and Kashi Vishwanath Dham are traversed on foot.",
        ferryRoutes: "Verify live river-boat rules, lifejacket availability, and flight/rail winter-fog advisories before dawn departures.",
        acclimatisation: "Pace central ghat walks in early mornings and late afternoons, balancing dense old-city energy with half a quiet day at Sarnath."
      }
    },
    nearby: [
      "sarnath",
      "ramnagar-fort",
      "bodh-gaya"
    ]
  },
  {
    id: "jaipur",
    status: "published",
    tier: "standard",
    title: "Jaipur",
    name: "Jaipur",
    state: "rajasthan",
    region: "North",
    treasures: [
      "places",
      "culture",
      "food"
    ],
    treasureTags: [
      "places",
      "culture",
      "food"
    ],
    moods: [
      "Palaces",
      "Observatory",
      "Craft"
    ],
    tagline: "Pink-lime geometric bazaars, hilltop sandstone forts, and monumental stone astronomy.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 days",
      bestSeason: "October to March",
      nearestAirport: "Jaipur International Airport (JAI)",
      nearestRailway: "Jaipur Junction (JP)",
      languages: [
        "Hindi",
        "Rajasthani (Dhundhari)",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings clear sunny days ideal for hilltop forts, courtyards, and bazaar walks, with cool winter evenings. April to June brings intense desert-fringe heat; monsoon greens the surrounding Aravalli ridges.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          },
          {
            label: "Incredible India · Jaipur",
            url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Jaipur International Airport",
          iata: "JAI",
          city: "Jaipur (Sanganer)",
          summary: "Situated in Sanganer (~12 km south of the old walled city) with regular domestic and regional international routes."
        },
        sources: [
          {
            label: "Incredible India · Jaipur",
            url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur"
          },
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Jaipur Junction (JP)",
          summary: "Major North Western Railway hub linked by superfast and Shatabdi/Vande Bharat corridors to Delhi, Agra, Jodhpur, Udaipur, and Mumbai."
        },
        sources: [
          {
            label: "Incredible India · Jaipur",
            url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Connected to Delhi and western Rajasthan via multi-lane highways. Inside the walled city, Jaipur Metro and auto-rickshaws navigate crowded bazaars more easily than large private cars."
        },
        sources: [
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. State-run monuments (Amber Fort, Hawa Mahal, Jantar Mantar) use separate or composite Rajasthan Department of Archaeology tickets; confirm current schedules and City Palace admission online."
        },
        sources: [
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Jaipur anchors three distinct UNESCO World Heritage inscriptions: the walled Jaipur City plan (#1605), the 18th-century astronomical instruments of Jantar Mantar (#1338), and Amber Fort within the Hill Forts of Rajasthan (#247)."
        },
        sources: [
          {
            label: "UNESCO · Jaipur City",
            url: "https://whc.unesco.org/en/list/1605/"
          },
          {
            label: "UNESCO · The Jantar Mantar, Jaipur",
            url: "https://whc.unesco.org/en/list/1338/"
          },
          {
            label: "UNESCO · Hill Forts of Rajasthan",
            url: "https://whc.unesco.org/en/list/247/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Planned along a Vedic-inspired grid by Maharaja Sawai Jai Singh II in 1727, the walled city still groups artisans by bazaar—block-printing, gem cutting, lacquer bangles, blue pottery, and brassware."
        },
        sources: [
          {
            label: "UNESCO · Jaipur City",
            url: "https://whc.unesco.org/en/list/1605/"
          },
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Aravalli hill ridges and historic stepwells/lakes such as Maota and Man Sagar buffer the semi-arid basin; carry reusable water bottles and stay on marked fort rampart trails."
        },
        sources: [
          {
            label: "Incredible India · Jaipur",
            url: "https://www.incredibleindia.gov.in/en/rajasthan/jaipur"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Dhundhari and broader Rajasthani cooking highlights dal baati churma, ker sangri, pyaz kachori, slow-cooked regional curries, and cardamom-rich ghevar sweets."
        },
        sources: [
          {
            label: "Rajasthan Tourism · Jaipur",
            url: "https://www.tourism.rajasthan.gov.in/jaipur.html"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "rajasthan-jaipur-water-palace-jaipur-62587209"
    ],
    gallery: [
      "rajasthan-jaipur-hawa-mahal-in-jaipur-india-140798068",
      "rajasthan-jaipur-20191219-fort-amber-amer-jaipur-0955-9481-87589351",
      "rajasthan-jaipur-doors-of-jantar-mantar-123141114",
      "rajasthan-jaipur-courtyard-city-palace-jaipur-21573228"
    ],
    whyVisit: [
      "Few Indian cities announce their geometry as unmistakably as Jaipur. Founded in 1727 by Sawai Jai Singh II, its walled grid pairs uniform terracotta-pink colonnades with three UNESCO World Heritage layers: the planned city itself, the sandstone astronomical instruments of Jantar Mantar, and Amber Fort stepping down the Aravalli hills above Maota Lake.",
      "Between sunrise across Man Sagar Lake at Jal Mahal and afternoon shadows inside City Palace courtyards, the city stays unmistakably alive. Artisans cut gemstones, carve woodblocks, and glaze blue pottery just lanes away from Hawa Mahal’s breezy latticework. Give Jaipur three unhurried days to read both its monumental precision and its neighborhood craft workshops."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Catch sunrise light over Jal Mahal & Hawa Mahal",
          body: "View Man Sagar Lake at first light before heading into the walled city as east-facing sun illuminates Hawa Mahal’s honeycomb facade."
        },
        {
          title: "Walk Amber Fort above Maota Lake",
          body: "Start early to explore the courtyards, mirrored Sheesh Mahal, and ramparts rising above the Aravalli ridge; opt for walking or authorized shuttles rather than animal rides."
        },
        {
          title: "Study the stone instruments of Jantar Mantar",
          body: "Hire an accredited guide to see how the Samrat Yantra and companion masonry devices track solar time and planetary angles."
        },
        {
          title: "Step through City Palace courtyards",
          body: "Read the blend of Rajput and Mughal stonework across Mubarak Mahal, Pitam Niwas Chowk, and museum galleries."
        },
        {
          title: "Browse Sanganeri textiles & walled-city bazaars",
          body: "Ask workshops about natural dyes, hand-carved wooden blocks, and craft provenance rather than rushed commission stops."
        }
      ],
      nearby: [
        {
          id: "sariska",
          blurb: "Aravalli dry-deciduous forest reserve northeast toward Alwar."
        },
        {
          id: "sambhar-lake",
          blurb: "Broad inland saline wetland west of Jaipur attracting migratory waterbirds."
        },
        {
          id: "alwar",
          blurb: "Historic Aravalli fort town midway toward Delhi."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Heritage havelis & quiet residential areas",
            body: "Restored family mansions in Bani Park, Civil Lines, and near the walled city balance architectural character with calm evenings."
          }
        ],
        eat: [
          {
            title: "Dal baati churma, kachoris & ghevar",
            body: "Seek out busy family-run kitchens for spiced pyaz kachori mornings, traditional Rajasthani thalis, and seasonal sweets."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Skip elephant rides at Amber Fort",
          body: "For animal welfare and visitor safety, walk the paved ramparts or use licensed battery/shuttle vehicles instead of elephant rides up the fort incline."
        },
        {
          title: "Confirm composite tickets & museum hours",
          body: "Rajasthan’s official portal publishes consolidated monument packages and occasional free-entry heritage days; verify live rates and night-viewing timings before travel."
        },
        {
          title: "Plan shaded breaks inside the grid",
          body: "Courtyards and fort ramps absorb strong sun from late morning onward; carry water, head protection, and footwear with grip on polished sandstone."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Use Jaipur Metro, app-cabs, or metered auto-rickshaws between the walled city, railway station, and Sanganer; allow extra travel time for Amber Road peak traffic.",
        ferryRoutes: "Daily flights (JAI) and frequent trains (JP) make Jaipur an easy rail link to Delhi, Jodhpur, and Agra.",
        acclimatisation: "Pair early hilltop Amber Fort climbs with flatter afternoon museum and bazaar circuits inside the old city grid."
      }
    },
    nearby: [
      "sariska",
      "sambhar-lake",
      "alwar"
    ]
  },
  {
    id: 'hampi',
    status: 'published',
    tier: 'standard',
    title: 'Hampi',
    altName: 'Vijayanagara',
    name: 'Hampi',
    state: 'karnataka',
    region: 'South',
    treasures: ['places', 'culture', 'stories'],
    treasureTags: ['places', 'culture', 'stories'],
    moods: ['Temple Ruins', 'Granite Hills', 'River Valley'],
    tagline: 'Boulder-strewn Vijayanagara ruins beside emerald Tungabhadra canals.',
    lastVerified: '2026-12-16',
    quickFacts: {
      idealDuration: '2 to 4 days',
      bestSeason: 'October to February',
      nearestAirport: 'Jindal Vijayanagar (VDY) / Hubballi (HBX)',
      nearestRailway: 'Hosapete Junction (HPT)',
      languages: ['Kannada', 'Telugu', 'Hindi', 'English'],
      budget: { budget: '1300', mid: '3000', comfort: '7000' },
    },
    images: ['karnataka-hampi-hampi-hemakuta-hill-virupaksha-temple-130632953'],
    gallery: [
      'karnataka-hampi-hampi-tungabhadra-river-india-122687260',
      'karnataka-hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690',
      'karnataka-hampi-hampi-india-lotus-mahal-95960667',
      'karnataka-hampi-hampi-india-view-of-hampi-bazaar-from-matanga-hill-106322434',
    ],
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February brings dry mornings and manageable midday stone heat (16°C to 30°C) ideal for cycling and hill climbs. March to June grows starkly hot across open granite boulders (36°C to 41°C), while June to September monsoons green the Tungabhadra plains and swell river currents.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Karnataka Tourism · Hampi', url: 'https://karnatakatourism.org/en/destinations/hampi/' },
          { label: 'Vijayanagara District Administration · Tourism', url: 'https://vijayanagara.nic.in/en/tourism/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestAirport: {
        value: {
          name: 'Jindal Vijayanagar Airport',
          city: 'Toranagallu',
          iata: 'VDY',
          alternative: { name: 'Hubballi Airport', iata: 'HBX' },
          summary: 'Located ~37 km southeast of Hampi with select regional flights; Hubballi Airport (HBX, ~160 km west) offers broader domestic frequency, while Bengaluru (BLR) sits ~350 km south.',
        },
        note: 'Confirm direct regional flight schedules into Toranagallu before booking.',
        sources: [
          { label: 'Vijayanagara District Administration · How to Reach', url: 'https://vijayanagara.nic.in/en/how-to-reach/' },
          { label: 'Karnataka Tourism · Hampi', url: 'https://karnatakatourism.org/en/destinations/hampi/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestRailway: {
        value: {
          station: 'Hosapete Junction (HPT)',
          summary: 'Use Hosapete Junction as the railhead and confirm the onward bus or auto-rickshaw locally.',
        },
        sources: [
          { label: 'Vijayanagara District Administration · How to Reach', url: 'https://vijayanagara.nic.in/en/how-to-reach/' },
          { label: 'Karnataka Tourism · Hampi', url: 'https://karnatakatourism.org/en/destinations/hampi/' },
        ],
        lastVerified: '2026-12-21',
      },
      roads: {
        value: {
          summary: 'Arrange transport between monument clusters and ask locally which paths and shuttle services are operating.',
        },
        sources: [
          { label: 'Vijayanagara District Administration · How to Reach', url: 'https://vijayanagara.nic.in/en/how-to-reach/' },
          { label: 'Karnataka Tourism · Hampi', url: 'https://karnatakatourism.org/en/destinations/hampi/' },
        ],
        lastVerified: '2026-12-21',
      },
      permits: {
        value: {
          summary: 'ASI lists sunrise-to-sunset access for the protected Hampi complex and publishes its admission categories. Check the site notice for the ticket and last entry before setting out.',
        },
        note: 'Respect footwear and sanctum photography rules inside active shrines such as Virupaksha Temple.',
        sources: [
          { label: 'ASI visitor information', url: 'https://www.asi.nic.in/pages/WorldHeritageHampi' },
          { label: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
          { label: 'UNESCO World Heritage Centre · Hampi', url: 'https://whc.unesco.org/en/list/241/' },
        ],
        lastVerified: '2026-12-21',
      },
      heritage: {
        value: {
          summary: 'Inscribed as a UNESCO World Heritage property in 1986, the Group of Monuments at Hampi preserves over 1,600 surviving structures from the Vijayanagara Empire (founded 1336 CE)—from Dravidian Virupaksha and musical-pillared Vitthala complexes to Indo-Islamic arched pavilions in the Zenana Enclosure.',
        },
        sources: [
          { label: 'UNESCO World Heritage Centre · Group of Monuments at Hampi', url: 'https://whc.unesco.org/en/list/241/' },
          { label: 'Vijayanagara District Administration · Tourist Places', url: 'https://vijayanagara.nic.in/en/tourist-places/' },
        ],
        lastVerified: '2026-12-16',
      },
      agriculture: {
        value: {
          summary: 'Historic Vijayanagara-era river anicuts and irrigation channels off the Tungabhadra continue to sustain green banana groves, sugarcane fields, and paddy plots tucked right inside the arid granite boulder valley.',
        },
        sources: [
          { label: 'UNESCO World Heritage Centre · Hampi', url: 'https://whc.unesco.org/en/list/241/' },
          { label: 'Karnataka Tourism · Hampi', url: 'https://karnatakatourism.org/en/destinations/hampi/' },
        ],
        lastVerified: '2026-12-16',
      },
      culture: {
        value: {
          summary: 'Sacred associations along the Tungabhadra connect Hampi with saint-composer Purandara Dasa at the 16th-century Purandara Mandapam and ongoing pujas inside Virupaksha Temple.',
        },
        sources: [
          { label: 'Vijayanagara District Administration · Tourist Places', url: 'https://vijayanagara.nic.in/en/tourist-places/' },
        ],
        lastVerified: '2026-12-16',
      },
      ecology: {
        value: {
          summary: 'Daroji Sloth Bear Sanctuary lies ~15 km southeast of Hampi near Kamalapura, conserving dry deciduous Deccan scrub boulders inhabited by Indian sloth bears, leopards, star tortoises, and resident plateau birds.',
        },
        sources: [
          { label: 'Karnataka Tourism · Daroji Sloth Bear Sanctuary', url: 'https://karnatakatourism.org/en/destinations/daroji-sloth-bear-sanctuary/' },
          { label: 'Vijayanagara District Administration · Tourist Places', url: 'https://vijayanagara.nic.in/en/tourist-places/' },
        ],
        lastVerified: '2026-12-16',
      },
      cuisine: {
        value: {
          summary: 'North Karnataka daily tables pair unleavened jolada rotti (sorghum flatbread) with roasted peanut chutney powder, stuffed brinjal curry (yennegai), bisi bele bath, and sweet jaggery obbattu, alongside banana-grove fruit stalls in Virupapur Gadde.',
        },
        sources: [
          { label: 'Karnataka State Tourism Development Corporation · Karnataka Cuisine', url: 'https://kstdc.co/wp-content/uploads/2024/09/Food_Hi_RES_compressed.pdf#page=6' },
        ],
        lastVerified: '2026-12-16',
      },
    },
    whyVisit: [
      'Hampi reads as geology before it reads as empire. Golden-grey granite boulders tumbled like monoliths by ancient weathering frame the bending Tungabhadra River, where irrigation canals carved five hundred years ago still feed bright ribbons of banana and sugarcane between temple precincts. Founded in 1336 CE by Harihara and Bukka Raya, Vijayanagara’s final royal capital unfolded across fortified ridges, colonnaded bazaar streets, bathing tanks, and more than 1,600 stone structures—Dravidian gopurams at Virupaksha and Vijaya Vitthala standing alongside pointed Indo-Islamic arches in the Lotus Mahal and Elephant Stables.',
      'Unlike fenced archeological parks cut off from daily life, Hampi remains an active sacred town and river valley. Walk up Hemakuta or Matanga Hill before sunrise while cool air settles over the plains, pause by Purandara Mandapam along the riverbanks where Bhakti saint-composer Purandara Dasa taught, and cross toward Kamalapura and Daroji’s dry scrub hills by late afternoon when sloth bears emerge across the boulders.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk Hemakuta Hill at first light', body: 'Move along granite sheet-rock scattered with open pillared mandapas and stepped shrines overlooking Virupaksha Temple before daytime sun warms the stone.' },
        { title: 'Trace Vitthala’s stone chariot & river path', body: 'Walk the Tungabhadra footpath past Purandara Mandapam to Vijaya Vitthala Temple to study its carved stone chariot and resonant granite colonnades.' },
        { title: 'Cycle the Royal Enclosure & Zenana axis', body: 'Follow quiet shaded lanes connecting Mahanavami Dibba, Queen’s Bath, octagonal water channels, the ribbed dome of Lotus Mahal, and the symmetrical Elephant Stables.' },
        { title: 'Climb Matanga Hill over Hampi Bazaar', body: 'Take the stone staircase above Achyutaraya’s colonnade for a full topographic reading of how boulder fortifications, temples, and river fields interlock.' },
        { title: 'Spend an afternoon above Daroji scrub', body: 'Visit the watchtower at Daroji Sloth Bear Sanctuary (~15 km southeast, afternoon entry windows) to observe wild sloth bears in Deccan boulder habitat.' },
      ],
      nearby: [
        { id: 'anegundi', blurb: 'Pre-Vijayanagara village on the northern Tungabhadra bank with banana estates, coracle ghats, and quiet granite lanes.' },
        { id: 'daroji-sloth-bear-sanctuary', blurb: 'Protected Deccan scrub sanctuary ~15 km from Kamalapura safeguarding Indian sloth bears and boulder-hill wildlife.' },
        { id: 'hosapete', blurb: 'Administrative hub and main railhead 13 km southwest, anchoring Tungabhadra Dam evenings and intercity buses.' },
      ],
      practicalGuide: {
        houseboatAccess: 'Arrange transport between monument clusters and ask locally which paths and shuttle services are operating.',
        ferryRoutes: 'Arrange transport between monument clusters and ask locally which paths and shuttle services are operating.',
        acclimatisation: 'Recommended pace: Plan 3 full days so mornings and late afternoons remain unhurried on foot and bicycle while midday heat (12–3 PM) is kept for shaded museum halls or rest.',
      },
      stayAndEat: {
        stay: [
          { title: 'Kamalapura & Hosapete heritage retreats', body: 'Garden lodges and stone bungalows on the edge of Daroji or near Kamalapura Tank offering shady verandas, museum proximity, and easy cycle access to the ruins.' },
          { title: 'Guesthouses around Hampi & Sanapur', body: 'Small family-run rooms in Kamalapur or along agrarian village lanes beyond the northern river crossing for quiet dawn starts on foot.' },
        ],
        eat: [
          { title: 'Jolada Rotti & Yennegai', body: 'Crisp hand-patted North Karnataka sorghum rotis served with smoky stuffed-brinjal curry, spicy peanut chutney powder, and cooling buttermilk.' },
          { title: 'Bisi Bele Bath & Udupi tiffins', body: 'Hot lentil-rice simmered in tamarind and Byadgi chillies alongside crisp dosas, idlis, and filter coffee in Hospet and Bazaar kitchens.' },
          { title: 'Banana-grove thalis & temple prasad', body: 'Simple vegetarian banana-leaf lunches near Virupaksha Bazaar featuring locally irrigated valley plantains, jaggery sweets, and kosambari salads.' },
        ],
      },
      travellerNotes: [
        { title: 'No climbing or carving on stone masonry', body: 'Many Vijayanagara structures remain unbarricaded across rough boulders. Keep strictly to pathways, never climb carved parapets, and carry all wrappers out of ruins.' },
        { title: 'Active shrine & river safety rules', body: 'Cover shoulders and remove shoes before entering Virupaksha courtyard; confirm current water levels before crossing river channels or boarding traditional coracles in monsoon months.' },
        { title: 'Dry heat & rock grip gear', body: 'Carry at least 2 litres of water, sun hat, thick socks for scorching temple stone floors, and high-grip footwear for smooth, rounded granite boulders on Matanga and Hemakuta hills.' },
      ],
    },
    nearby: ['anegundi', 'daroji-sloth-bear-sanctuary', 'hosapete'],
  },
  {
    id: "amritsar",
    status: "published",
    tier: "standard",
    title: "Amritsar",
    name: "Amritsar",
    state: "punjab",
    treasureTags: [
      "culture",
      "food"
    ],
    images: [
      "punjab-amritsar-golden-temple-amritsar-india-123532267"
    ],
    gallery: [
      "punjab-amritsar-photograph-of-the-golden-temple-at-night-amritsar-punjab-india-april-202-170975730",
      "punjab-amritsar-panorama-of-jallianwala-bagh-img-6348-50663447",
      "punjab-amritsar-amritsar-s-town-hall-now-houses-the-partition-museum-171011232",
      "punjab-amritsar-durgiana-temple-amritsar-7693707"
    ],
    facts: {
      bestSeason: {
        value: {
          summary: "October to March is the most comfortable season. Winter nights can be cold.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Amritsar district · Weather conditions",
            url: "https://amritsar.nic.in/weather-conditions/"
          },
          {
            label: "Incredible India - Amritsar",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Sri Guru Ram Dass Jee International Airport",
          iata: "ATQ",
          summary: "About 10 to 13 km from the city centre."
        },
        sources: [
          {
            label: "Incredible India - Amritsar",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar"
          },
          {
            label: "Punjab Tourism listing",
            url: "https://utsav.gov.in/view-event/diwali-1"
          }
        ],
        lastVerified: "2026-11-24"
      },
      nearestRailway: {
        value: {
          station: "Amritsar (ASR)",
          summary: "Listed as Amritsar Central by Incredible India and as Amritsar Junction by other sources."
        },
        sources: [
          {
            label: "Incredible India - Amritsar",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar"
          },
          {
            label: "Punjab Tourism listing",
            url: "https://utsav.gov.in/view-event/diwali-1"
          }
        ],
        lastVerified: "2026-11-24"
      },
      heritage: {
        value: {
          summary: "Guru Ram Das established the pool associated with the founding of Amritsar. Jallianwala Bagh commemorates the massacre of 1919; the Partition Museum is housed in Town Hall."
        },
        sources: [
          {
            label: "Amritsar district · Places of interest",
            url: "https://amritsar.nic.in/places-of-interest/"
          },
          {
            label: "Ministry of Tourism · Partition Museum",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/partition-museum"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Sri Harmandir Sahib is a Sikh place of worship. Its langar is a community meal prepared and served by volunteers."
        },
        sources: [
          {
            label: "Incredible India · Sri Harmandir Sahib",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/sri-harmandir-sahib-golden-temple"
          },
          {
            label: "Incredible India · Amritsar food guide",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/amritsar-travel-and-food-guide"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Amritsari kulcha is a stuffed bread often served with chickpeas. Langar is a religious and community practice, distinct from the old-city restaurant circuit."
        },
        sources: [
          {
            label: "Incredible India · Amritsar food guide",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/amritsar-travel-and-food-guide"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "South of Amritsar, Harike Lake is a Ramsar-listed wetland at the Beas and Sutlej confluence. It supports resident and migratory waterbirds. Check sanctuary access before making a separate visit and use designated viewing areas."
        },
        sources: [
          {
            label: "Ramsar Sites Information Service · Harike Lake",
            url: "https://rsis.ramsar.org/RISapp/files/RISrep/IN462RIS.pdf"
          },
          {
            label: "Ferozepur district · Harike Wildlife Sanctuary",
            url: "https://ferozepur.nic.in/tourist-place/harike-wild-life-sanctuary-harike/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      roads: {
        value: {
          summary: "Use the railway station or airport for arrival and allow for a transfer to the walled city. Consider walking the closely grouped shrine, memorial and museum once there."
        },
        sources: [
          {
            label: "Amritsar district · Places of interest",
            url: "https://amritsar.nic.in/places-of-interest/"
          },
          {
            label: "Ministry of Tourism · Partition Museum",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/partition-museum"
          }
        ],
        lastVerified: "2026-12-21"
      },
      permits: {
        value: {
          summary: "Check current shrine visitor rules and museum admission separately. The Ministry of Tourism lists the Partition Museum as closed on Mondays and public holidays; confirm same-day opening before setting out."
        },
        sources: [
          {
            label: "Ministry of Tourism · Partition Museum",
            url: "https://www.incredibleindia.gov.in/en/punjab/amritsar/partition-museum"
          },
          {
            label: "Amritsar district · Places of interest",
            url: "https://amritsar.nic.in/places-of-interest/"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    whyVisit: [
      "Amritsar’s centre is organised around the sarovar associated with Guru Ram Das and the shrine of Sri Harmandir Sahib. The water, causeway and arcades shape the visit, while the langar shows the everyday work of volunteers preparing and sharing a meal. The surrounding lanes lead into the markets and residential quarters of the old city.",
      "Nearby Jallianwala Bagh and the Partition Museum ask for a different pace. One marks the massacre of 1919; the other gathers testimony and everyday objects through which families remember the upheaval of 1947. Allow time for both, then follow the old city through its bazaars, fort and kitchens without treating its memorials as quick photo stops."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Learn how the sarovar shapes the precinct",
          body: "Move around the pool where permitted and follow the volunteers’ guidance for entering the shrine."
        },
        {
          title: "Visit Jallianwala Bagh",
          body: "Give yourself time to read the memorial’s accounts before moving on."
        },
        {
          title: "Hear the Partition Museum’s oral histories",
          body: "Check opening and admission, then allow time for testimony as well as objects."
        },
        {
          title: "Compare a second sacred precinct",
          body: "If open, visit Durgiana Temple and observe its own visitor rules."
        },
        {
          title: "Follow the food lanes",
          body: "Try kulcha with chickpeas in the old city, independently of the shrine visit."
        }
      ],
      nearby: [
        {
          id: "jallianwala-bagh",
          blurb: "A memorial garden close to the Golden Temple."
        },
        {
          id: "durgiana-temple",
          blurb: "A temple set in the old city."
        },
        {
          id: "gobindgarh-fort",
          blurb: "A fort in the city, open to visitors."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Plan the walled city on foot where practical; ask ahead about accessible approaches and queues.",
        ferryRoutes: "Verify rail and airport departures directly with operators. Allow time for the transfer to your accommodation.",
        acclimatisation: "Put the shrine and museums in separate blocks so queues or a closure do not determine the whole day."
      },
      stayAndEat: {
        stay: [
          {
            title: "Old city",
            body: "Choose a stay near the walled city for short walks. Ask about luggage drop-off and vehicle access."
          },
          {
            title: "Station-side base",
            body: "Useful for a rail arrival if you prefer to arrange a separate transfer into the old city."
          }
        ],
        eat: [
          {
            title: "Kulcha and chickpeas",
            body: "Try stuffed kulcha with chole and ask what fillings are available."
          },
          {
            title: "A shared meal",
            body: "If you join the langar, follow the volunteers’ guidance about seating and serving."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Respect worship",
          body: "Cover your head, remove shoes where directed and follow photography and queue instructions."
        },
        {
          title: "Give the memorials time",
          body: "Read exhibits and respect restrictions on photography or conduct."
        },
        {
          title: "Plan for hot and crowded periods",
          body: "Check opening and conditions on the day and build in water and breaks."
        }
      ]
    },
    nearby: [
      "jallianwala-bagh",
      "durgiana-temple",
      "gobindgarh-fort"
    ],
    lastVerified: "2026-12-21",
    region: "North",
    tagline: "A sacred pool, a walled city and the records of Partition.",
    quickFacts: {
      idealDuration: "2 to 3 days",
      nearestAirport: "Sri Guru Ram Dass Jee International Airport (ATQ)",
      nearestRailway: "Amritsar Junction",
      languages: [
        "Punjabi",
        "Hindi",
        "English"
      ]
    }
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
    status: 'published',
    tier: 'standard',
    title: 'Araku Valley',
    name: 'Araku Valley',
    state: 'andhra-pradesh',
    region: 'South',
    treasures: ['places', 'nature'],
    treasureTags: ['places', 'nature'],
    moods: ['Hills', 'Nature'],
    tagline: 'Mist-shrouded coffee hills and quiet tribal rhythms in the Eastern Ghats.',
    lastVerified: '2026-12-16',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Visakhapatnam (VTZ)',
      nearestRailway: 'Araku (ARK)',
      languages: ['Telugu', 'Kuvi', 'Oriya', 'Hindi', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime season, offering crisp valley mornings (10°C to 24°C), winter mist over Ananthagiri ridges, and harvest-time blooms across shade-grown coffee plots. April to June warms gently by day, while July to September monsoon rains swell Eastern Ghats waterfalls.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration · Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
          { label: 'Incredible India · Araku Valley', url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/araku-valley' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestAirport: {
        value: {
          name: 'Visakhapatnam International Airport',
          iata: 'VTZ',
          city: 'Visakhapatnam',
          summary: 'Located ~115 km southeast of Araku Valley via SH 39 / Ananthagiri ghat curves; confirm current flights with the airline.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District · Tourism', url: 'https://allurisitharamaraju.ap.gov.in/tourism/' },
          { label: 'Incredible India · Araku Valley', url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/araku-valley' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestRailway: {
        value: {
          station: 'Araku Railway Station (ARK)',
          summary: 'Araku has a railway station on the hill line from Visakhapatnam. Check the booked train and coach before departure.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration · Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
        ],
        lastVerified: '2026-12-21',
      },
      roads: {
        value: {
          summary: 'The district describes both the ghat road and the rail route into Araku. Confirm return transport separately.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District · Tourism', url: 'https://allurisitharamaraju.ap.gov.in/tourism/' },
        ],
        lastVerified: '2026-12-21',
      },
      permits: {
        value: {
          summary: 'Check the Borra Caves ticket counter for admission and ask about stair access. Confirm waterfall trail access locally before setting out, especially after rain.',
        },
        sources: [
          { label: 'District tourism and access', url: 'https://allurisitharamaraju.ap.gov.in/tourism-2/' },
          { label: 'Alluri Sitharama Raju District Administration · Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
        ],
        lastVerified: '2026-12-21',
      },
      agriculture: {
        value: {
          summary: 'Araku Valley Arabica Coffee holds a registered Geographical Indication (Application No. 607), cultivated organically by indigenous Adivasi smallholders beneath silver-oak and native shade canopies at roughly 900 to 1,100 metres across the Eastern Ghats.',
        },
        sources: [
          { label: 'Intellectual Property India · Araku Valley Arabica Coffee (GI 607)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/607' },
          { label: 'Coffee Board of India · Coffee-Growing Regions', url: 'https://coffeeboard.gov.in/coffee-regions-india.html' },
        ],
        lastVerified: '2026-12-16',
      },
      ecology: {
        value: {
          summary: 'Seated at ~705 metres inside the Ananthagiri hills, Borra Caves open up ancient karstic limestone chambers carved to ~80 m depths by Gosthani River percolation amid Eastern Ghats deciduous forest corridors.',
        },
        sources: [
          { label: 'Visakhapatnam District Administration · Borra Caves', url: 'https://visakhapatnam.ap.gov.in/' },
          { label: 'Alluri Sitharama Raju District Administration · Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
        ],
        lastVerified: '2026-12-16',
      },
      culture: {
        value: {
          summary: 'Indigenous Adivasi communities of Alluri Sitharama Raju district maintain Dhimsa circular folk dance traditions, terracotta and bamboo livelihoods, and seasonal weekly haats (shandies) showcased in the Araku Tribal Museum.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District Administration · Araku Valley', url: 'https://allurisitharamaraju.ap.gov.in/tourist-place/araku-valley/' },
          { label: 'Andhra Pradesh Tourism · Araku Valley', url: 'https://tourism.ap.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      cuisine: {
        value: {
          summary: 'Highland specialties centre on bongu chicken roasted inside hollow green bamboo sections over embers without added oil, ragi sangati millet balls with natu kodi stew, and freshly brewed GI Araku Arabica coffee.',
        },
        sources: [
          { label: 'Alluri Sitharama Raju District · Tourism', url: 'https://allurisitharamaraju.ap.gov.in/tourism/' },
          { label: 'Coffee Board of India · Araku Valley', url: 'https://coffeeboard.gov.in/coffee-regions-india.html' },
        ],
        lastVerified: '2026-12-16',
      },
    },
    images: ['andhra-pradesh-araku-valley-araku-agricultural-fields-49752177'],
    gallery: [
      'andhra-pradesh-araku-valley-katiki-waterfall-49237260',
      'andhra-pradesh-araku-valley-the-borra-caves-or-borra-guhalu-at-ananthagiri-hills-of-the-araku-valley-147129165',
      'andhra-pradesh-araku-valley-araku-valley-coffee-plantations-in-ananthagiri-hills-in-andhra-pradesh-0-147183739',
      'andhra-pradesh-araku-valley-tribal-museum-at-araku-24891136',
    ],
    whyVisit: [
      'Sitting roughly 900 metres above the Bay of Bengal in the Eastern Ghats of Alluri Sitharama Raju district, Araku Valley unfolds as terraced red-earth fields, silver-oak shade groves, and wooded ridge lines leading toward the Odisha border. Unlike plantation towns shaped by large estates, Araku’s Geographical Indication Arabica coffee is grown predominantly by tribal smallholders across organic forest slopes where shade canopy, monsoon rain, and cool altitude yield clean floral beans.',
      'Reaching Araku through Ananthagiri’s curves or aboard the Visakhapatnam–Kirandul rail climb sets an unhurried tempo. Descend into Gosthani-carved limestone caverns at Borra (~705 m), walk beside misted jungle streams at Katiki, browse terracotta crafts and tribal heritage dioramas at the Araku Tribal Museum, and taste oil-free bamboo-roasted chicken alongside single-origin estate brews.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Ride the hill railway from Visakhapatnam',
          body: 'The Kothavalasa–Kirandul line climbs through tunnels and forested hills to Araku Station. Verify the train, departure and available coaches for your travel date.',
        },
        {
          title: 'Enter the karst caverns of Borra Caves',
          body: 'Step ~80 metres down into the sunlit limestone mouth and sculpted stalactite formations hollowed out by the Gosthani River beneath Ananthagiri hills.',
        },
        {
          title: 'Walk shade-grown GI coffee slopes & Coffee Museum',
          body: 'Study how Bagata and Khond smallholder growers tend organic Arabica bushes beneath taller forest canopy trees before tasting freshly roasted valley brews.',
        },
        {
          title: 'Visit the Araku Tribal Museum & weekly haats',
          body: 'Explore traditional hut architecture, earthen pottery, bamboo implements, and Dhimsa dance heritage showcasing communities across the Eastern Ghats.',
        },
        {
          title: 'Explore Katiki Waterfall and the Chaparai cascades',
          body: 'Katiki and Dumbriguda (Chaparai) are waterfall and stream stops around Araku. Ask locally about trail conditions and access before setting out.',
        },
      ],
      nearby: [
        {
          id: 'borra-caves',
          blurb: 'Karstic limestone caverns at ~705 m elevation inside the Ananthagiri range 30 km before Araku Valley.',
        },
        {
          id: 'katiki-waterfalls',
          blurb: 'Forested 50-foot plunge waterfall near Borra Caves reached by 4×4 jeep track and a short woodland trail.',
        },
        {
          id: 'ananthagiri-hills',
          blurb: 'Misty ridgeline viewpoints and silver-oak coffee slopes linking Vizag plains to the Araku plateau.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Hiring local station cabs or hiring a jeep for half-day loops works smoothly between Araku town, Padmapuram Gardens, Tribal Museum, and Borra/Katiki trailheads.',
        ferryRoutes: 'The district describes both the ghat road and the rail route into Araku. Confirm return transport separately.',
        acclimatisation: 'Recommended pace: Spend 2 to 3 relaxed nights so the mountain rail ascent, Borra Caves loop, coffee plantation walk, and tribal museum visit never rush.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'Haritha Valley & Hill Resorts (APTDC)',
            body: 'State-run APTDC landscaped cottages in Araku and Ananthagiri offering easy rail-station access and tranquil hill lawns.',
          },
          {
            title: 'Ananthagiri forest & coffee estate cottages',
            body: 'Timber and stone lodges near Tyda and coffee estates surrounded by shaded silver-oak trees and crisp dawn birdcall.',
          },
        ],
        eat: [
          {
            title: 'Bongu Chicken (Bamboo Chicken)',
            body: 'The valley’s signature tribal dish: spiced country chicken packed into fresh green bamboo hollows and slow-roasted directly over glowing wood embers without oil.',
          },
          {
            title: 'Single-Origin GI Araku Arabica',
            body: 'Mild, citrus-bright estate filter brews poured fresh at local smallholder coffee houses alongside dark coffee-nib truffles.',
          },
          {
            title: 'Ragi Sangati & Madugula Halwa',
            body: 'Warm finger-millet rounds paired with fiery country-chicken gravy, followed on the ghat descent by slow-cooked Madugula wheat-milk jaggery halwa.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Tribal community respect & haat etiquette',
          body: 'Araku is home to diverse indigenous Adivasi communities. Always seek consent before photographing residents or weekly tribal haats (shandies), and purchase local honey, spices, and coffee at fair prices.',
        },
        {
          title: 'Check rail bookings and ghat-road conditions',
          body: 'Check ghat-road and trail conditions after rain and confirm rail bookings before travel.',
        },
        {
          title: 'Caverns & forest trail preparedness',
          body: 'Borra Caves limestone stairs stay damp year-round and winter plateau mornings dip toward 10°C. Carry high-grip walking shoes, a fleece layer, and zero single-use plastics.',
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
    id: "bodh-gaya",
    status: "published",
    tier: "standard",
    title: "Bodh Gaya",
    name: "Bodh Gaya",
    state: "bihar",
    region: "East",
    treasures: [
      "culture",
      "stories"
    ],
    treasureTags: [
      "culture",
      "stories"
    ],
    moods: [
      "Pilgrimage",
      "Architecture",
      "Stillness"
    ],
    tagline: "Pyramidal brickwork, the living Bodhi canopy, and quiet pilgrim pathways across Magadha.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Gaya International Airport (GAY) / Patna (PAT)",
      nearestRailway: "Gaya Junction (GAYA)",
      languages: [
        "Hindi",
        "Magahi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March offers mild, dry weather suited to meditation gardens, outdoor votive stupas, and monastic walks, coinciding with major prayer assemblies. December–January mornings can be chilly. April to June brings intense dry heat; July–September is humid monsoon.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Gaya District Administration",
            url: "https://gaya.nic.in/"
          },
          {
            label: "Bihar Tourism",
            url: "https://tourism.bihar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Gaya International Airport",
          iata: "GAY",
          city: "Gaya",
          summary: "Roughly 10–12 km north of Bodh Gaya with domestic and seasonal international pilgrim flights; Patna (PAT, ~115 km north) offers wider year-round domestic frequency."
        },
        sources: [
          {
            label: "Gaya District Administration · How to Reach",
            url: "https://gaya.nic.in/how-to-reach/"
          },
          {
            label: "Bihar Tourism",
            url: "https://tourism.bihar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Gaya Junction (GAYA)",
          summary: "Major Grand Chord railhead ~16 km north of Bodh Gaya, connecting directly to New Delhi, Varanasi, Kolkata, and Patna."
        },
        sources: [
          {
            label: "Gaya District Administration · How to Reach",
            url: "https://gaya.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Connected to Patna (~115 km) and Gaya Junction via four-lane highway corridors (NH 22 / NH 19). Pre-paid taxis, state buses, and local auto-rickshaws serve the temple town."
        },
        sources: [
          {
            label: "Gaya District Administration · How to Reach",
            url: "https://gaya.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Entry to the UNESCO-inscribed Mahabodhi Temple precinct is free, with strict security screening: mobile phones and electronics must be deposited at entrance cloakrooms. Confirm current camera-fee rules on arrival."
        },
        sources: [
          {
            label: "UNESCO · Mahabodhi Temple Complex (1056)",
            url: "https://whc.unesco.org/en/list/1056/"
          },
          {
            label: "Bodhgaya Temple Management Committee",
            url: "https://www.bodhgayatemple.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Inscribed as UNESCO World Heritage Site #1056 in 2002, the Mahabodhi Temple Complex marks the enlightenment seat of the Buddha; first founded by Emperor Ashoka in the 3rd century BCE, its principal brick tower largely reflects the Gupta era (5th–6th century CE)."
        },
        sources: [
          {
            label: "UNESCO · Mahabodhi Temple Complex (1056)",
            url: "https://whc.unesco.org/en/list/1056/"
          },
          {
            label: "Ministry of Culture · Mahabodhi",
            url: "https://www.asi.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Alongside the ancient stone railings and votive stupas, national Buddhist monasteries built by Tibetan, Thai, Bhutanese, Japanese, Sri Lankan, and other communities make Bodh Gaya a living cross-cultural sanctuary."
        },
        sources: [
          {
            label: "Bodhgaya Temple Management Committee",
            url: "https://www.bodhgayatemple.com/"
          },
          {
            label: "Gaya District Administration",
            url: "https://gaya.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "The sacred Bodhi Tree is a living peepal protected inside the walled precinct; never pluck leaves or disturb nesting birds, and keep the Niranjana (Phalgu) riverbed free of litter."
        },
        sources: [
          {
            label: "Bodhgaya Temple Management Committee",
            url: "https://www.bodhgayatemple.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Local Bihar tables feature roasted-flour litti chokha, steamed dal pitha, cooling sattu sharbat, and nearby Silao khaja alongside vegetarian Tibetan momos and noodle soups around the monastery quarter."
        },
        sources: [
          {
            label: "Bihar Tourism",
            url: "https://tourism.bihar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "bihar-bodh-gaya-mahabodhi-temple-complex-bodhgaya-23-138059160"
    ],
    gallery: [
      "bihar-bodh-gaya-mahabodhi-temple-south-wall-2-153202578",
      "bihar-bodh-gaya-votive-stupas-mahabodhi-temple-complex-bodh-gaya-13-153188870",
      "bihar-bodh-gaya-great-buddha-statue-bodh-gaya-38723428",
      "bihar-bodh-gaya-sujata-stupa-3-137997800"
    ],
    whyVisit: [
      "Bodh Gaya holds an unusual stillness for a town visited by pilgrims from across the world. Inside the walled precinct of the Mahabodhi Temple, centuries-old brick architecture and carved votive stupas gather around the Vajrasana and the living canopy of the Bodhi Tree—where chanting moves softly between stone walkways and quiet meditation lawns.",
      "Step outward and the town opens into a living atlas of Buddhist traditions: the 80-foot seated Great Buddha Statue facing east down a stone promenade, international monasteries built in distinct Himalayan, Southeast Asian, and Japanese idioms, and across the wide sandy channel of the Niranjana River, the brick mound of Sujata Stupa rising beside rural Bakraur."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Sit in stillness beneath the Bodhi Tree",
          body: "Visit at dawn or dusk when chanting settles across the lower courtyard around the Vajrasana and living peepal canopy."
        },
        {
          title: "Study the Mahabodhi tower & carved votive stupas",
          body: "Walk the outer circumambulation path noting the Gupta-era pyramidal shikhara, carved southern reliefs, and clusters of miniature stone stupas."
        },
        {
          title: "Walk up to the 80-Foot Great Buddha Statue",
          body: "Follow the axial walkway flanked by sculpted disciple statues, keeping voices low around active prayer visitors."
        },
        {
          title: "Cross the Niranjana River to Sujata Stupa",
          body: "Take a morning excursion to Bakraur to see the ancient terraced red-brick stupa commemorating Sujata’s offering."
        },
        {
          title: "Visit neighboring international monasteries",
          body: "Compare painted timber, gilded roofs, and mural traditions across the Thai, Bhutanese, Japanese, and Tibetan temples along the quiet town lanes."
        }
      ],
      nearby: [
        {
          id: "rajgir",
          blurb: "Ancient Magadha hill capital with Gridhakuta (Vulture’s Peak) and hot springs."
        },
        {
          id: "nalanda",
          blurb: "UNESCO archaeological ruins of the ancient monastic university northeast of Gaya."
        },
        {
          id: "varanasi",
          blurb: "Companion Buddhist and river heritage destination linking naturally to Sarnath."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Monastery guesthouses & quiet town hotels",
            body: "Choose serene Pilgrim/monastic guestrooms (confirming simple quiet-hour expectations) or modern hotels along the Gaya–Bodh Gaya road."
          }
        ],
        eat: [
          {
            title: "Bihari staples & monastic vegetarian cafés",
            body: "Pair roasted litti chokha and sattu drinks with warming bowls of vegetable thukpa and steamed momos around the monastery lanes."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Leave phones & smartwatches at the cloakroom",
          body: "Mobile phones, wireless devices, and smartwatches are prohibited inside the Mahabodhi Temple security perimeter. Deposit them at official free cloakrooms before joining the queue."
        },
        {
          title: "Dress modestly & protect the sacred tree",
          body: "Cover shoulders and knees, remove footwear at designated counters, keep voices low around meditating groups, and never pluck leaves directly from the Bodhi Tree."
        },
        {
          title: "Pack for sharp winter dawns",
          body: "Early morning meditation temperatures fall sharply in December and January; carry warm shawls or fleece layers even when midday sun feels mild."
        }
      ],
      practicalGuide: {
        houseboatAccess: "E-rickshaws and bicycles connect the Mahabodhi complex, Great Buddha Statue, and monastery lanes effortlessly; hire a local taxi for Sujata Stupa and Rajgir/Nalanda day trips.",
        ferryRoutes: "Gaya Junction (GAYA) offers fast nationwide rail links; verify seasonal winter-fog advisories when booking GAY or PAT flights.",
        acclimatisation: "Give the Mahabodhi complex both a quiet dawn and an evening visit, spacing international monasteries and Bakraur across a calm two-to-three-day stay."
      }
    },
    nearby: [
      "rajgir",
      "nalanda",
      "varanasi"
    ]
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
    name: 'Old Goa',
    state: 'goa',
    region: 'West',
    treasures: ['culture', 'stories'],
    treasureTags: ['culture', 'stories'],
    moods: ['Heritage', 'Architecture'],
    tagline: 'Laterite cathedrals and cloistered ruins beside the Mandovi.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '1 to 2 days',
      bestSeason: 'November to February',
      nearestAirport: 'Goa Dabolim (GOI) / Manohar Mopa (GOX)',
      nearestRailway: 'Karmali (KRMI) / Madgaon (MAO)',
      languages: ['Konkani', 'English', 'Marathi', 'Hindi'],
      budget: { budget: '1400', mid: '3200', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'November to February is the ideal window, offering dry sunshine, comfortable breezes, and lower humidity for walking the open heritage lawns between churches. Early December coincides with the annual Feast of St. Francis Xavier on December 3, drawing large pilgrim crowds. June to October brings lush monsoon greenery over the laterite ruins with heavy rain, while March to May turns hot and humid.',
          months: [11, 12, 1, 2],
        },
        sources: [
          { label: 'UNESCO World Heritage Centre - Churches and Convents of Goa', url: 'https://whc.unesco.org/en/list/234/' },
          { label: 'Goa Tourism', url: 'https://goa-tourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Goa International Airport (Dabolim) / Manohar International Airport (Mopa)',
          iata: 'GOI',
          city: 'Dabolim / Mopa',
          summary: 'Goa International Airport at Dabolim (GOI, ~26 km southwest) is the closest terminal, about 35 to 45 minutes by taxi. Manohar International Airport at Mopa (GOX, ~42 km north) also handles major domestic and international flights (~45 to 60 minutes drive).',
        },
        sources: [
          { label: 'North Goa District Administration', url: 'https://northgoa.gov.in/' },
          { label: 'Goa Tourism', url: 'https://goa-tourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Karmali Railway Station (KRMI)',
          summary: 'Karmali station on the Konkan Railway sits just 3 to 5 km from Old Goa, a 10-minute auto-rickshaw ride from the Basilica of Bom Jesus. Major express trains also halt at Madgaon Junction (MAO, ~33 km) and Thivim (THVM, ~36 km).',
        },
        sources: [
          { label: 'North Goa District Administration', url: 'https://northgoa.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Located roughly 9 km east of Panaji along the Mandovi River corridor. Frequent Kadamba Transport buses, taxis, and rented two-wheelers connect Panaji and coastal North and South Goa to the Old Goa heritage precinct in 15 to 25 minutes.',
        },
        sources: [
          { label: 'North Goa District Administration', url: 'https://northgoa.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'No travel permits are required. Entry to the Basilica of Bom Jesus, Se Cathedral, and Church of St. Cajetan is free during visiting hours (avoid service times for quiet sightseeing); modest attire is expected inside active churches. The ASI Archaeological Museum next to St. Francis of Assisi charges a nominal entry ticket and closes on Fridays.',
        },
        sources: [
          { label: 'UNESCO World Heritage Centre - Churches and Convents of Goa', url: 'https://whc.unesco.org/en/list/234/' },
          { label: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['goa-old-goa-front-elevation-of-basilica-of-bom-jesus-152249538'],
    gallery: [
      'goa-old-goa-old-goa-se-cathedral-2-101265562',
      'goa-old-goa-old-goa-church-of-st-augustine-101265568',
    ],
    whyVisit: [
      'A short drive upriver from Panaji, the former 16th-century capital of Portuguese India opens into a serene, palm-shaded parkland of monumental whitewashed and raw laterite churches. Here, the Baroque facade of the Basilica of Bom Jesus stands opposite the vast Manueline-Tuscan Se Cathedral and the ruined belfry of St. Augustine rising out of green lawns. Beyond Goa’s beaches, Old Goa preserves five centuries of Indo-Portuguese stonecraft, gilded altars, and quiet monastic cloisters.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Step inside the Basilica of Bom Jesus', body: 'Admire the unplastered red laterite facade and the ornate silver casket and marble mausoleum holding the relics of St. Francis Xavier.' },
        { title: 'Walk the vast nave of Se Cathedral', body: 'One of the largest churches in Asia, housing the famous Golden Bell and vaulted whitewashed chapels across the green square.' },
        { title: 'Climb to the ruins of St. Augustine Tower', body: 'Stroll up Monte Santo to see the dramatic 46-metre laterite belfry standing alone above excavated convent walls.' },
        { title: 'Visit the ASI Archaeological Museum & St. Francis of Assisi', body: 'Explore carved hero stones, Indo-Portuguese portraits, and gilded woodwork inside the adjacent convent galleries.' },
      ],
      nearby: [
        { id: 'panaji', blurb: 'Goa’s riverside capital, 9 km west, known for the Latin Quarter of Fontainhas.' },
        { id: 'divar-island', blurb: 'A quiet river island across the Mandovi ferry, 4 km north, lined with old villas and paddy bunds.' },
      ],
      stayAndEat: {
        stay: [
          { title: 'Panaji & Fontainhas heritage stays', body: 'Restored Indo-Portuguese boutique houses 15 minutes west give easy morning access to Old Goa before tour buses arrive.' },
          { title: 'Mandovi riverside retreats', body: 'Quiet villas around Ribandar and Divar Island offer breezy river views close to the heritage precinct.' },
        ],
        eat: [
          { title: 'Goan fish curry & Poi bakeries', body: 'Pair crisp wood-fired Goan poi bread with xitt-kodi, sorpotel, or prawn balchao in nearby Panaji and Ribandar.' },
          { title: 'Bebinca & local confections', body: 'Look for layered coconut-jaggery bebinca and dodol from traditional Catholic bakeries around Old Goa and Panaji.' },
        ],
      },
      travellerNotes: [
        { title: 'Arrive early at 9:00 AM', body: 'The heritage lawns and churches are calmest between 9:00 and 10:30 AM before midday heat and coach groups.' },
        { title: 'Dress respectfully for active churches', body: 'Cover shoulders and knees when entering the Basilica of Bom Jesus and Se Cathedral, and keep voices low during Mass.' },
      ],
    },
    nearby: ['panaji', 'divar-island'],
  },
  {
    id: "kurukshetra",
    status: "published",
    tier: "standard",
    title: "Kurukshetra",
    name: "Kurukshetra",
    state: "haryana",
    region: "North",
    treasures: [
      "culture",
      "stories"
    ],
    treasureTags: [
      "culture",
      "stories"
    ],
    moods: [
      "Sacred Tanks",
      "Heritage",
      "Plains"
    ],
    tagline: "Red-sandstone bathing ghats, ancient banyans, and Mughal domes across the plains of Thanesar.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "1 to 2 days",
      bestSeason: "October to March",
      nearestAirport: "Shaheed Bhagat Singh International Airport, Chandigarh (IXC)",
      nearestRailway: "Kurukshetra Junction (KKDE)",
      languages: [
        "Hindi",
        "Haryanvi",
        "Punjabi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings mild sunny days suited to walking Brahma Sarovar and Thanesar’s open-air heritage grounds. Late November to December hosts the annual International Gita Mahotsav. April to June brings intense northern-plains heat.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          },
          {
            label: "Haryana Government Portal",
            url: "https://haryana.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Shaheed Bhagat Singh International Airport",
          iata: "IXC",
          city: "Chandigarh",
          summary: "Nearest commercial airport (~95 km north), with wider domestic and international connections through New Delhi (DEL, ~170 km south)."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Kurukshetra Junction (KKDE)",
          summary: "Sits on the main Delhi–Ambala rail corridor (~3 km from Brahma Sarovar), served by regular express and intercity trains."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Lies directly off NH 44 (Grand Trunk Road) between New Delhi and Chandigarh, with frequent state bus services stopping at Pipli and Kurukshetra city stands."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Brahma Sarovar, Sannihit Sarovar, and Jyotisar grounds welcome visitors daily; confirm current ASI ticketed entry rules for Sheikh Chilli’s Tomb and museum timings locally."
        },
        sources: [
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          },
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Revered in epic tradition as the setting of the Bhagavad Gita discourse at Jyotisar, Kurukshetra and neighbouring Thanesar also preserve the ASI-protected 17th-century Mughal tomb of Abd-ur-Rahim (Sheikh Chilli), adjacent madrasa courtyards, and historic brick mansions."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          },
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Sacred water tanks—Brahma Sarovar and Sannihit Sarovar—anchor regional pilgrimage observances on new-moon days, solar eclipses, and the annual International Gita Mahotsav gathering."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "The broad open basins of Brahma Sarovar and neighbouring wetlands sit within fertile Doab alluvial plains; keep plastics, offerings, and soap away from tank waters."
        },
        sources: [
          {
            label: "Kurukshetra District Administration",
            url: "https://kurukshetra.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Local kitchens serve classic Haryanvi and northern-plains vegetarian fare—millet (bajra) and whole-wheat breads, slow-simmered lentils, kadhi pakora, seasonal greens, and thick dairy lassi."
        },
        sources: [
          {
            label: "Haryana Government Portal",
            url: "https://haryana.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "haryana-kurukshetra-brahma-sarovar-kurukshetra-2-66384330"
    ],
    gallery: [
      "haryana-kurukshetra-banyan-tree-at-jyotisar-34604121",
      "haryana-kurukshetra-sheikh-chilli-tomb-kurukshetra-haryana-india-40162544",
      "haryana-kurukshetra-nabha-house-inside-view-27978422",
      "haryana-kurukshetra-sthaneshwar-mahadev-temple-thanesar-175344461"
    ],
    whyVisit: [
      "Spread calmly across the flat alluvial plains of Haryana, Kurukshetra moves at a reflective pace built around stone water tanks and shaded shrines. Its emotional centre is Brahma Sarovar, a vast stepped basin framed by red sandstone colonnades where dusk lamps reflect across quiet water, paired with Jyotisar—the ancient banyan grove revered as the place where the Bhagavad Gita was spoken.",
      "Look past the pilgrimage circuit and Thanesar reveals layered centuries in close proximity. The Persian-inspired marble dome of Sheikh Chilli’s Tomb rises beside a brick madrasa and archaeological mounds managed by the ASI, while Sthaneshwar Mahadev Temple and historic brick courtyards like Nabha House give the town an understated architectural depth."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk Brahma Sarovar’s sandstone perimeter at dusk",
          body: "Circle the stepped bathing ghats in late afternoon light as temple lamps and quiet evening prayers gather along the central causeway."
        },
        {
          title: "Pause beneath the banyan grove at Jyotisar",
          body: "Visit the sacred tank and banyan tree west of town; verify evening sound-and-light timings locally on arrival."
        },
        {
          title: "Explore Sheikh Chilli’s Tomb & Thanesar heritage",
          body: "Pair the white-marble Mughal dome and madrasa courtyard with the adjacent archaeological museum and Sthaneshwar Mahadev Temple."
        },
        {
          title: "See Nabha House and old Thanesar lanes",
          body: "Step away from the main highway to read the regional arched brickwork and quiet lawns of Kurukshetra’s princely-era architecture."
        },
        {
          title: "Observe festival craft at International Gita Mahotsav",
          body: "If visiting in late November or December, allow extra time for regional crafts, book fairs, and classical performances along the tank."
        }
      ],
      nearby: [
        {
          id: "pehowa",
          blurb: "Historic Saraswati pilgrimage town with older ghats west of Kurukshetra."
        },
        {
          id: "rock-garden",
          blurb: "Chandigarh’s planned sectors and Nek Chand’s reclaimed sculpture gardens along NH 44 north."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Pipli highway stays & city hotels",
            body: "Choose quiet city guesthouses near Brahma Sarovar for walking access to dusk prayers, or transit-friendly hotels beside NH 44 at Pipli."
          }
        ],
        eat: [
          {
            title: "Haryanvi thalis & dairy stops",
            body: "Look for simple vegetarian dhabas serving seasonal millet rotis, spiced curd curries, pickles, and freshly churned sweet or salted lassi."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Respect sacred water & temple rules",
          body: "Remove footwear before inner shrine walkways, keep leather items outside designated sanctums, and keep plastic waste and offerings out of the tank basins."
        },
        {
          title: "Plan around major pilgrimage days",
          body: "Solar eclipses, new-moon gatherings, and the Gita Mahotsav bring large crowds and road diversions around Brahma Sarovar and Sannihit Sarovar; confirm local traffic advisories."
        },
        {
          title: "Dress for bright plains sun & winter chill",
          body: "Carry sun protection across exposed marble terraces and warm layers during foggy December–January mornings and evenings."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Auto-rickshaws and local taxis link Kurukshetra Junction, Brahma Sarovar, Jyotisar, and Thanesar easily. Confirm fares beforehand on short hops.",
        ferryRoutes: "Frequent trains on the Delhi–Ambala route and NH 44 buses connect Kurukshetra cleanly to Chandigarh and New Delhi.",
        acclimatisation: "Allow a half-day each for the sacred tanks and Thanesar’s Mughal and temple precinct; check museum and ASI monument opening hours on arrival."
      }
    },
    nearby: [
      "pehowa",
      "rock-garden"
    ]
  },
  {
    id: "spiti-valley",
    status: "published",
    tier: "standard",
    title: "Spiti Valley",
    name: "Spiti Valley",
    state: "himachal-pradesh",
    region: "North",
    treasures: [
      "places",
      "nature",
      "culture"
    ],
    treasureTags: [
      "places",
      "nature",
      "culture"
    ],
    moods: [
      "Mountains",
      "Offbeat"
    ],
    tagline: "A middle land of high desert, prayer, and silence.",
    lastVerified: "2026-12-21",
    quickFacts: {
      idealDuration: "7 to 10 days",
      bestSeason: "Route and weather dependent",
      nearestAirport: "Bhuntar Airport (KUU)",
      nearestRailway: "Shimla / Chandigarh",
      languages: [
        "Spiti Bhoti",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "The main travel window varies by route and weather. The Manali approach depends on Kunzum access; the Kinnaur road can also be interrupted. Check district updates immediately before travel.",
          months: [
            5,
            6,
            7,
            8,
            9,
            10
          ]
        },
        sources: [
          {
            label: "Himachal Tourism - Lahaul and Spiti",
            url: "https://himachaltourism.gov.in/destination/lahaul-spiti/"
          },
          {
            label: "District Lahaul and Spiti Administration",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Bhuntar Airport (Kullu-Manali Airport)",
          iata: "KUU",
          city: "Kullu",
          summary: "Verify current flights with the airline and confirm onward ground transport before booking."
        },
        sources: [
          {
            label: "Himachal Tourism - How to Reach Lahaul & Spiti",
            url: "https://himachaltourism.gov.in/"
          },
          {
            label: "District Lahaul and Spiti - Transport",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-11-24"
      },
      nearestRailway: {
        value: {
          station: "Shimla Railway Station / Chandigarh Junction (CDG)",
          summary: "Shimla (~412 km) has a narrow-gauge toy train station from Kalka. Chandigarh Junction (~440 km) is the nearest major broad-gauge railhead connecting to all major Indian cities."
        },
        sources: [
          {
            label: "Himachal Tourism - Accessibility",
            url: "https://himachaltourism.gov.in/"
          },
          {
            label: "District Lahaul and Spiti Administration",
            url: "https://lahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-11-24"
      },
      roads: {
        value: {
          summary: "Approaches run via Shimla and Kinnaur or via Manali and Kunzum. Kunzum access depends on snow, maintenance and road orders. Check the district road-status page and confirm the complete intended route before departing."
        },
        sources: [
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          },
          {
            label: "Lahaul and Spiti district · Road status",
            url: "https://hplahaulspiti.nic.in/road-status/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      permits: {
        value: {
          summary: "Himachal Tourism identifies permit requirements for foreign travellers on the Shimla–Kinnaur approach. Confirm requirements for your passport and exact route with the district administration before booking."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          },
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      altitude: {
        value: {
          base: {
            label: "Kaza base elevation",
            elevation: "~3,800 m"
          },
          highPoint: {
            label: "Kunzum Pass",
            elevation: "4,551 m"
          },
          advice: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
        },
        sources: [
          {
            label: "CDC Yellow Book · High-altitude travel",
            url: "https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html"
          },
          {
            label: "Lahaul and Spiti district · How to reach",
            url: "https://hplahaulspiti.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      heritage: {
        value: {
          summary: "Key, Dhankar and Tabo are distinct monastic sites. Dhankar was the historic capital of Spiti and stands above the left bank of the Spiti River."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          },
          {
            label: "District Lahaul and Spiti",
            url: "https://hplahaulspiti.nic.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Himachal Tourism documents Stod Bhoti in Spiti and describes masked chham dances in the monastic festival calendar. Attendance depends on the host monastery and date."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Himachal Tourism describes Tibetan-style thukpa and momos among the foods available in Spiti."
        },
        sources: [
          {
            label: "Himachal Tourism · Spiti Valley",
            url: "https://himachaltourism.gov.in/destination/spiti-valley/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "The Pin Valley excursion branches off the main Spiti corridor and enters a high-altitude landscape. Confirm park access and avoid disturbing wildlife or collecting natural material."
        },
        sources: [
          {
            label: "Himachal Pradesh regional plan · Spiti",
            url: "https://tcp.hp.gov.in/Application/uploadDocuments/news/News20250205_123842.pdf"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    images: [
      "himachal-pradesh-spiti-valley-nh505-spiti-kaza-losar-jun18-d72-7800-94174827"
    ],
    gallery: [
      "himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169",
      "himachal-pradesh-spiti-valley-dhankar-gompa-14-gje-66655426",
      "himachal-pradesh-spiti-valley-buddha-statue-at-langza-village-spiti-valley-49809881",
      "himachal-pradesh-spiti-valley-horses-in-a-field-in-mudh-himachal-pradesh-india-82677912"
    ],
    whyVisit: [
      "The Spiti River cuts across a high, dry valley where fields and settlements occupy the relatively level ground between steep slopes. Kaza is a service centre for exploring this dispersed landscape. From the road, terraces and ribbons of green make the small scale of cultivable land visible against the bare rock.",
      "Key, Dhankar and Tabo tell different stories through their settings and buildings. Key climbs a spur above the river; Dhankar stands above eroded cliffs; Tabo is low and close to the valley floor. Visit with the permission of caretakers, and leave time in the itinerary for acclimatisation, weather and road closures."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Read the valley from Kaza",
          body: "Start with a short outing at the elevation you have already reached and notice how cultivated plots follow the water."
        },
        {
          title: "Visit Key Monastery respectfully",
          body: "Ask which courtyards are open. Give worshippers space and follow photography restrictions."
        },
        {
          title: "Compare Dhankar and Tabo",
          body: "Allow separate visits for the cliffside settlement and the valley-floor monastery. Confirm road and heritage access ahead."
        },
        {
          title: "Look across Langza’s uplands",
          body: "From public paths, observe the village, statue and open mountain slopes. Leave fossils and stones in place."
        },
        {
          title: "Explore Pin Valley when access permits",
          body: "Check the road and any park rules before travelling toward Mudh. Stay on established roads and paths."
        }
      ],
      nearby: [
        {
          id: "kaza",
          blurb: "The administrative heart of Spiti Valley, home to a bustling market, local bakeries, fuel pumps, and the starting point for high village loops."
        },
        {
          id: "tabo",
          blurb: "A quiet valley village centered on the ancient mud monastery founded in 996 CE, famous for its historic meditation caves."
        },
        {
          id: "chandratal",
          blurb: "A spectacular crescent-shaped glacial lake at 4,300 metres along the Kunzum-Manali route, known for striking color changes throughout the day."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Overland access is strictly mountain-road based. Enter via Shimla and Kinnaur for gradual altitude adjustment, or take the shorter, seasonal Manali-Kunzum highway during summer months.",
        ferryRoutes: "HRTC (Himachal Road Transport Corporation) runs regular mountain buses connecting Shimla, Reckong Peo, Kaza, and Manali during the summer window.",
        acclimatisation: "Pacing advisory: Spend at least 2 nights ascending through Kinnaur (Kalpa/Nako) before reaching Kaza (3,800 m) to ensure safe physiological acclimatisation to thin mountain air."
      },
      stayAndEat: {
        stay: [
          {
            title: "Village homestays",
            body: "Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals."
          },
          {
            title: "Guesthouses & small hotels",
            body: "Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets."
          },
          {
            title: "Seasonal camps",
            body: "Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness."
          }
        ],
        eat: [
          {
            title: "Tsampa & Barley dishes",
            body: "Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple."
          },
          {
            title: "Thukpa & Thenthuk",
            body: "Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings."
          },
          {
            title: "Butter tea & Seabuckthorn",
            body: "Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Responsible travel & waste rules",
          body: "Spiti is an ecologically fragile cold desert. Single-use plastic bottles should be strictly avoided; carry refillable flasks and pack out all non-biodegradable waste to major road junctions."
        },
        {
          title: "Monastery & village etiquette",
          body: "Dress modestly, remove footwear before entering prayer halls, circumambulate stupas and mani walls clockwise, and always request permission before taking photos of monks or inside shrines."
        },
        {
          title: "What to pack & seasonal care",
          body: "Bring thermal layers, windproof and fleece jackets, high-SPF sunscreen, UV-rated sunglasses, lip balm, broad-spectrum cold medication, and sturdy hiking shoes."
        }
      ]
    },
    practicalGuide: {
      houseboatAccess: "Use Kaza as a service base and plan short day trips only after acclimatising. Seek current road and fuel information locally.",
      ferryRoutes: "Confirm road status and permits for the full itinerary. Do not assume a through-route via Kunzum.",
      acclimatisation: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
    },
    stayAndEat: {
      stay: [
        {
          title: "Village homestays",
          body: "Traditional rammed-earth homes in villages like Kibber, Langza, and Demul, offering family hospitality, warm hearths, dry eco-toilets, and home-cooked meals."
        },
        {
          title: "Guesthouses & small hotels",
          body: "Locally run guesthouses centered around Kaza and Tabo providing private rooms, hot water on solar setups, and easy access to local markets."
        },
        {
          title: "Seasonal camps",
          body: "Eco-camps and tented sites operating around Chandratal and valley meadows from June to September, providing comfortable bedding amidst raw wilderness."
        }
      ],
      eat: [
        {
          title: "Tsampa & Barley dishes",
          body: "Nutrient-rich roasted barley flour mixed with butter tea or warm milk into a dense porridge, forming the fundamental high-altitude mountain staple."
        },
        {
          title: "Thukpa & Thenthuk",
          body: "Steaming Tibetan noodle broths with seasonal vegetables or meat, spiced with garlic and ginger to warm travellers against cold Himalayan evenings."
        },
        {
          title: "Butter tea & Seabuckthorn",
          body: "Savory salted butter tea (po cha) for hydration, alongside tangy hot herbal tea brewed from wild seabuckthorn berries (chharma) rich in Vitamin C."
        }
      ]
    },
    travellerNotes: [
      {
        title: "Allow time for acclimatisation",
        body: "Plan a gradual ascent with time to acclimatise. Above 3,000 metres, CDC recommends limiting sleeping altitude gain to 500 metres per day and adding a rest day per 1,000 metres gained. Do not ascend with altitude symptoms. Seek urgent medical help and descend if symptoms worsen."
      },
      {
        title: "Follow monastery guidance",
        body: "Ask before entering prayer halls or photographing interiors, and avoid interrupting worship."
      },
      {
        title: "Leave the landscape intact",
        body: "Pack out waste. Avoid off-track driving and do not collect fossils or disturb wildlife."
      }
    ],
    nearby: [
      "kaza",
      "tabo",
      "chandratal"
    ]
  },
  {
    id: 'netarhat',
    status: 'draft',
    tier: 'standard',
    title: 'Netarhat',
    name: 'Netarhat',
    state: 'jharkhand',
    region: 'East',
    treasures: ['nature', 'places'],
    treasureTags: ['nature', 'places'],
    moods: ['Hills', 'Offbeat'],
    tagline: 'Pine-scented plateau ridges and amber sunsets over the Chotanagpur hills.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Birsa Munda Airport, Ranchi (IXR)',
      nearestRailway: 'Ranchi (RNC) / Lohardaga (LAD)',
      languages: ['Hindi', 'Nagpuri', 'Kurukh', 'English'],
      budget: { budget: '1100', mid: '2500', comfort: '5500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime season, offering crisp plateau air, clear sunrise and sunset horizons, and cool winter nights at ~1,100 m elevation. July to September turns the surrounding forests and Upper Ghaghri and Lodh waterfalls lush green, though ghat roads require caution.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Jharkhand Tourism - Netarhat', url: 'https://tourism.jharkhand.gov.in/' },
          { label: 'Latehar District Administration', url: 'https://latehar.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Birsa Munda Airport',
          iata: 'IXR',
          city: 'Ranchi',
          summary: 'Located in Ranchi ~155 km southeast of Netarhat (~4 to 5 hours by road via Lohardaga or Gumla), with regular flights connecting to New Delhi, Mumbai, Bengaluru, and Kolkata.',
        },
        sources: [
          { label: 'Latehar District Administration', url: 'https://latehar.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Ranchi Junction (RNC) / Lohardaga (LAD)',
          summary: 'Ranchi Junction (~153 km) is the main broad-gauge hub; Lohardaga (~85 km) and Tori (~70 km) are closer regional railheads with limited passenger services.',
        },
        sources: [
          { label: 'Latehar District Administration', url: 'https://latehar.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Reached via Ranchi–Lohardaga–Ghaghra–Netarhat (~155 km) climbing forested ghat bends onto the Pat plateau. JTDC coaches and private taxis ply from Ranchi daily.',
        },
        sources: [
          { label: 'Jharkhand Tourism', url: 'https://tourism.jharkhand.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'No travel permits are required for Indian or international visitors to visit Netarhat, Magnolia Point, or Upper Ghaghri Falls.',
        },
        sources: [
          { label: 'Latehar District Administration', url: 'https://latehar.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['jharkhand-netarhat-netarhat-pine-forest-197728550'],
    gallery: [
      'jharkhand-netarhat-sunset-in-netarhatt-jharkhand-51928531',
      'jharkhand-netarhat-beautyfull-scene-of-betla-park-jharkhand-51928529',
    ],
    whyVisit: [
      'Known across eastern India as the Queen of Chotanagpur, Netarhat crowns a forested laterite plateau at 1,100 metres where sal groves meet quiet, colonial-era pine avenues. Travellers come for unhurried dawn views over valley mist, glowing amber evenings at Magnolia Sunset Point, and short forest walks to Upper Ghaghri and Lodh Falls—far from crowded Himalayan hill stations.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Watch sunset from Magnolia Point', body: 'Look out 10 km west of town across unbroken forested ridges bathed in evening light.' },
        { title: 'Sunrise & pine forest walk', body: 'Greet early light near Hotel Prabhat Vihar before wandering quiet planted pine trails.' },
        { title: 'Visit Upper Ghaghri & Lodh Falls', body: 'Combine the nearby 4 km woodland stream at Upper Ghaghri with a day excursion to Lodh Falls (~60 km).' },
      ],
      nearby: [
        { id: 'betla-national-park', blurb: 'Palamau tiger reserve and forest trails ~95 km north in Latehar district.' },
      ],
      stayAndEat: {
        stay: [{ title: 'JTDC Prabhat Vihar & plateau cottages', body: 'Stay along the eastern rim for direct sunrise access and quiet forest air.' }],
        eat: [{ title: 'Jharkhandi homestyle thalis & rugra', body: 'Try local seasonal forest mushrooms (rugra), dhuska, and wood-fired rotis at plateau lodges.' }],
      },
      travellerNotes: [
        { title: 'Pack warm layers even in autumn', body: 'Plateau nights drop sharply after sunset compared to Ranchi and the plains below.' },
      ],
    },
    nearby: ['betla-national-park'],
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
    name: 'Ajanta and Ellora',
    state: 'maharashtra',
    region: 'West',
    treasures: ['culture', 'stories', 'places'],
    treasureTags: ['culture', 'stories', 'places'],
    moods: ['Heritage', 'Architecture'],
    tagline: 'Monolithic basalt cliffs carved into living sanctuaries of faith and frescoes.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Chhatrapati Sambhajinagar / Aurangabad (IXU)',
      nearestRailway: 'Aurangabad (AWB) / Jalgaon (JL)',
      languages: ['Marathi', 'Hindi', 'Urdu', 'English'],
      budget: { budget: '1400', mid: '3200', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is ideal, with pleasant daytime temperatures (15°C to 28°C) for walking the exposed basalt amphitheatres. July to September turns the Waghora gorge at Ajanta emerald green with cascading seasonal waterfalls, though stone paths can be slick. April to June brings intense Deccan heat above 40°C.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'UNESCO World Heritage Centre - Ajanta Caves', url: 'https://whc.unesco.org/en/list/242/' },
          { label: 'UNESCO World Heritage Centre - Ellora Caves', url: 'https://whc.unesco.org/en/list/243/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Chhatrapati Sambhajinagar (Aurangabad) Airport',
          iata: 'IXU',
          city: 'Chhatrapati Sambhajinagar',
          summary: 'Aurangabad Airport (IXU) serves as the primary base, situated ~35 km southeast of Ellora and ~100 km southwest of Ajanta, with daily flights from Mumbai, New Delhi, and Hyderabad.',
        },
        sources: [
          { label: 'Maharashtra Tourism (MTDC)', url: 'https://www.maharashtratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Aurangabad (AWB) / Jalgaon Junction (JL)',
          summary: 'Aurangabad station (AWB, ~30 km from Ellora) connects smoothly with Mumbai, Pune, and Hyderabad. For Ajanta alone, Jalgaon Junction (JL, ~58 km north) is the closest broad-gauge main-line railhead.',
        },
        sources: [
          { label: 'Maharashtra Tourism (MTDC)', url: 'https://www.maharashtratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Ajanta and Ellora sit in opposite directions roughly 100 km apart via Chhatrapati Sambhajinagar. Ellora lies ~30 km northwest on the Daulatabad road, while Ajanta lies ~100 km northeast along NH 753F; MSRTC buses and day taxis run regularly from the city.',
        },
        sources: [
          { label: 'Maharashtra Tourism (MTDC)', url: 'https://www.maharashtratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Both UNESCO complexes are ticketed by the Archaeological Survey of India (ASI): ₹40 for Indian/SAARC/BIMSTEC visitors and ₹600 for foreign nationals (free under age 15). Note weekly closures: Ajanta is closed on Mondays; Ellora is closed on Tuesdays. At Ajanta, private vehicles stop at Fardapur/T-Point and visitors take an official green shuttle bus to the caves.',
        },
        sources: [
          { label: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
          { label: 'UNESCO World Heritage Centre - Ellora Caves', url: 'https://whc.unesco.org/en/list/243/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['maharashtra-ajanta-ellora-courtyard-and-mahabharata-reliefs-at-the-kailasa-temple-ellora-01-175855418'],
    gallery: [
      'maharashtra-ajanta-ellora-cave-26-ajanta-25862598',
      'maharashtra-ajanta-ellora-ellora-caves-india-rock-cut-monastery-temple-caves-97156050',
    ],
    whyVisit: [
      'Nowhere else on earth is human devotion carved into volcanic stone on the scale of Ajanta and Ellora. In Ajanta’s horseshoe river gorge, Buddhist monks painted glowing narrative murals of Bodhisattvas and courtly life across 30 caves dating from the 2nd century BCE to 6th century CE. Across the Deccan plateau at Ellora, Hindu, Buddhist, and Jain shrines stand side by side—culminating in Cave 16, the astonishing Kailasa Temple, chiselled downward from a single living basalt mountain.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Stand before the Kailasa Temple (Cave 16) at Ellora', body: 'Explore the multi-storey monolithic temple carved top-down from solid basalt, then climb the cliff rim above for the full aerial perspective.' },
        { title: 'View the Bodhisattva murals in Ajanta Caves 1, 2 & 17', body: 'Use soft ambient lighting inside the viharas and chaitya halls to study Padmapani, Vajrapani, and Jataka tales.' },
        { title: 'Walk the Jain and Buddhist caves of Ellora', body: 'Pair Cave 10 (Vishvakarma carpenter’s cave) with the finely detailed Indra Sabha (Cave 32) at the quiet northern end.' },
        { title: 'Stop at Daulatabad Fort & Bibi Ka Maqbara en route', body: 'Visit the hilltop Devagiri fortress on the drive back from Ellora for sweeping Deccan views.' },
      ],
      nearby: [
        { id: 'daulatabad-fort', blurb: 'Formidable medieval hilltop citadel 15 km from Chhatrapati Sambhajinagar on the Ellora road.' },
        { id: 'lonar-crater', blurb: 'Ancient meteorite impact lake in Buldhana district, ~140 km east of Ajanta.' },
      ],
      stayAndEat: {
        stay: [
          { title: 'Chhatrapati Sambhajinagar city hotels', body: 'Basing in the city splits the 30 km Ellora run and 100 km Ajanta day trip comfortably.' },
          { title: 'MTDC Fardapur near Ajanta', body: 'Staying near the Ajanta T-Point lets you catch the very first morning shuttle into the quiet canyon.' },
        ],
        eat: [
          { title: 'Naan Qalia & Deccani Mughlai', body: 'Try Chhatrapati Sambhajinagar’s signature slow-cooked mutton qalia with tandoori naan, alongside local Maharashtrian thalis.' },
        ],
      },
      travellerNotes: [
        { title: 'Plan around Monday/Tuesday closures', body: 'Ajanta is closed every Monday and Ellora every Tuesday; dedicate separate days to each complex.' },
        { title: 'No flash photography inside Ajanta', body: 'Flash is strictly prohibited to protect the delicate natural-pigment murals; carry a small torch or use regulated cave lighting.' },
      ],
    },
    nearby: ['daulatabad-fort', 'lonar-crater'],
  },
  {
    id: 'loktak-lake',
    status: 'draft',
    tier: 'standard',
    title: 'Loktak Lake',
    name: 'Loktak Lake',
    state: 'manipur',
    region: 'Northeast',
    treasures: ['nature', 'places'],
    treasureTags: ['nature', 'places'],
    moods: ['Lakes', 'Offbeat'],
    tagline: 'Floating phumdi meadows and misty hills across Northeast India’s largest lake.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Imphal (IMF)',
      nearestRailway: 'Jiribam (JRBM) / Dimapur (DMV)',
      languages: ['Meiteilon (Manipuri)', 'Hindi', 'English'],
      budget: { budget: '1300', mid: '3000', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime season, offering cool dry mornings, clear reflections over the phumdis, and migrating waterfowl between November and March. June to September brings heavy monsoon rains.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Manipur Tourism - Loktak Lake', url: 'https://manipurtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Bir Tikendrajit International Airport',
          iata: 'IMF',
          city: 'Imphal',
          summary: 'Located ~45 km north of Moirang and Sendra Island (around 1.5 hours by taxi along Tiddim Road), with domestic flights connecting to Guwahati, Kolkata, and New Delhi.',
        },
        sources: [
          { label: 'Manipur Tourism', url: 'https://manipurtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Jiribam (JRBM) / Dimapur (DMV)',
          summary: 'Imphal does not yet have a passenger terminal inside the city; Jiribam (~225 km west) and Dimapur in Nagaland (~215 km north) serve as regional railheads before road transit.',
        },
        sources: [
          { label: 'Manipur Tourism', url: 'https://manipurtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Connected to Imphal via NH 2 (Tiddim Road) through Bishnupur to Moirang and Sendra Island (~45 km). Check local road and security advisories before overland inter-district travel.',
        },
        sources: [
          { label: 'Manipur Tourism', url: 'https://manipurtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Non-resident Indian citizens require an Inner Line Permit (ILP), obtainable online via the Manipur ILP portal or at Imphal Airport counters. Foreign nationals must check current Protected Area Permit (PAP) regulations and verify local travel advisories prior to arrival.',
        },
        sources: [
          { label: 'Manipur ILP Official Portal', url: 'https://manipurilponline.mn.gov.in/' },
          { label: 'Manipur Tourism', url: 'https://manipurtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['manipur-loktak-lake-loktak-lake-manipur-01-104414504'],
    gallery: [
      'manipur-loktak-lake-loktak-lake-manipur-04-104414517',
      'manipur-loktak-lake-loktak-lake-manipur-07-104414527',
    ],
    whyVisit: [
      'Stretching across the Manipur valley near Moirang, Loktak is India’s largest freshwater lake in the Northeast and one of the most singular landscapes on the subcontinent. Circular islands of woven reeds and organic earth—known locally as phumdis—drift slowly across glassy water, supporting bamboo fishermen’s huts and sheltering Keibul Lamjao National Park, the world’s only floating wildlife sanctuary and last refuge of the endangered Sangai brow-antlered deer.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Watch sunrise from Sendra Island ridge', body: 'Look out over hundreds of ring-shaped phumdi fish farms and distant blue hills at dawn.' },
        { title: 'Explore Keibul Lamjao National Park at dawn', body: 'Spot the rare Sangai deer grazing on floating vegetative mats from watchtowers near Phubala.' },
        { title: 'Visit the INA Memorial at Moirang', body: 'See the historic site where the Indian National Army hoisted its tricolour in 1944.' },
      ],
      nearby: [
        { id: 'imphal', blurb: 'Manipur’s capital 45 km north, home to Kangla Fort and Ima Keithel women’s market.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Sendra & Imphal homestays', body: 'Stay at Sendra Park & Resort overlooking the lake or base in Imphal for day excursions.' }],
        eat: [{ title: 'Manipuri eromba & chak-hao', body: 'Sample fermented bamboo-shoot eromba, steamed lake fish, and purple black-rice kheer.' }],
      },
      travellerNotes: [
        { title: 'Verify current advisories & ILP beforehand', body: 'Check local Manipur travel advisories and secure your ILP online ahead of flying into Imphal.' },
      ],
    },
    nearby: ['imphal'],
  },
  {
    id: 'aizawl',
    status: 'draft',
    tier: 'standard',
    title: 'Aizawl',
    name: 'Aizawl',
    state: 'mizoram',
    region: 'Northeast',
    treasures: ['culture', 'places'],
    treasureTags: ['culture', 'places'],
    moods: ['Mountains', 'Offbeat'],
    tagline: 'Steep ridge-top streets, choral hills, and sweeping views over the Lushai valleys.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'October to March',
      nearestAirport: 'Lengpui Airport (AJL)',
      nearestRailway: 'Sairang / Bairabi (BRB)',
      languages: ['Mizo', 'English', 'Hindi'],
      budget: { budget: '1400', mid: '3200', comfort: '7000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March brings crisp mountain skies (15°C to 25°C) with clear views across Mizoram’s forested ridges, culminating in festive Christmas choirs in December and Chapchar Kut in early March. June to August sees heavy monsoon rain and hillside landslides.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Mizoram Tourism', url: 'https://mizoramtourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Lengpui Airport',
          iata: 'AJL',
          city: 'Aizawl',
          summary: 'Situated ~32 km northwest of Aizawl (~1 hour winding hill drive), operating direct domestic flights to Kolkata, Guwahati, Imphal, and Shillong.',
        },
        sources: [
          { label: 'Mizoram Tourism', url: 'https://mizoramtourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Sairang / Bairabi (BRB)',
          summary: 'The Bairabi–Sairang broad-gauge rail corridor brings passenger trains closer to Aizawl near Sairang (~20 km); Silchar in Assam (~170 km north) also serves as a road-rail transit hub.',
        },
        sources: [
          { label: 'Mizoram Tourism', url: 'https://mizoramtourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Linked north to Silchar via NH 306 / NH 6 (~5 to 6 hours by Sumo shared cab). Within Aizawl’s steep ridge, taxis and two-wheelers navigate vertical stair-linked neighbourhoods.',
        },
        sources: [
          { label: 'Mizoram Tourism', url: 'https://mizoramtourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Indian citizens from outside Mizoram require an Inner Line Permit (ILP) under the Bengal Eastern Frontier Regulation, obtainable online via ilp.mizoram.gov.in or on arrival at Lengpui Airport and state entry gates (valid 15 days). Foreign nationals require a Protected Area Permit (PAP) and must register within 24 hours in Aizawl.',
        },
        sources: [
          { label: 'Mizoram ILP Official Portal', url: 'https://ilp.mizoram.gov.in/' },
          { label: 'Mizoram District Administration', url: 'https://mizoram.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['mizoram-aizawl-chaltlang-veng-view-aizawl-city-mizoram-panoramio-57271075'],
    gallery: [
      'mizoram-aizawl-reiek-31019826',
      'mizoram-aizawl-on-the-heart-of-the-serene-land-58631096',
    ],
    whyVisit: [
      'Clinging to a knife-edge ridge at 1,132 metres above sea level, Aizawl feels unlike any other state capital in India. Colourful timber-and-concrete houses cascade down misty slopes above the Tlawng valley, connected by steep stairways, zero-honking traffic discipline, and bustling hillside markets. Beyond the city’s museums and panoramic Durtlang cliffs, Reiek Tlang and nearby tribal villages open onto undisturbed blue hills.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Climb Reiek Tlang heritage village & peak', body: 'Drive 29 km west for mist-swept cliffs, traditional Mizo huts, and sweeping valley vistas.' },
        { title: 'Visit Solomon’s Temple & Mizoram State Museum', body: 'Explore Aizawl’s landmark white marble sanctuary and ethnography galleries.' },
        { title: 'Sunset from Durtlang Hills', body: 'Watch city lights flicker along the spinal ridge as valley fog rises at dusk.' },
      ],
      nearby: [
        { id: 'reiek', blurb: 'Scenic heritage peak and Mizo village 29 km west of Aizawl.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Aizawl ridge guesthouses & Tourist Lodge', body: 'Stay near Chaltlang or Zarkawt for walkable market access and ridge views.' }],
        eat: [{ title: 'Bai, Sawhchiar & bamboo shoot dishes', body: 'Enjoy comforting Mizo vegetable stew (bai), spiced rice porridge, and smoked local greens.' }],
      },
      travellerNotes: [
        { title: 'Apply for ILP online ahead of arrival', body: 'Securing the e-ILP before boarding avoids counter queues at Lengpui Airport.' },
        { title: 'Sundays are quiet', body: 'Most shops, restaurants, and markets close on Sundays across Aizawl; plan logistics accordingly.' },
      ],
    },
    nearby: ['reiek'],
  },
  {
    id: 'kohima',
    status: 'draft',
    tier: 'standard',
    title: 'Kohima',
    name: 'Kohima',
    state: 'nagaland',
    region: 'Northeast',
    treasures: ['culture', 'stories'],
    treasureTags: ['culture', 'stories'],
    moods: ['Mountains', 'Heritage', 'Offbeat'],
    tagline: 'Terraced Angami hills, wartime memory, and the Hornbill crossroads.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'October to May (Hornbill Dec 1–10)',
      nearestAirport: 'Dimapur (DMU)',
      nearestRailway: 'Dimapur (DMV)',
      languages: ['Tenyidie', 'Nagamese', 'English', 'Hindi'],
      budget: { budget: '1400', mid: '3200', comfort: '7000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to May brings dry mountain weather and crisp mornings at ~1,440 m elevation (nights turn chilly from November to February). December 1 to 10 hosts the famed Hornbill Festival at Kisama Heritage Village. June to September brings lush Dzukou lilies but heavy monsoon rains and potential road slips.',
          months: [10, 11, 12, 1, 2, 3, 4, 5],
        },
        sources: [
          { label: 'Nagaland Tourism', url: 'https://tourism.nagaland.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Dimapur Airport',
          iata: 'DMU',
          city: 'Dimapur',
          summary: 'Nagaland’s sole civil airport, ~70 km northwest of Kohima (~2.5 to 3.5 hours uphill via NH 29), with flights connecting to Kolkata and Guwahati.',
        },
        sources: [
          { label: 'Dimapur District Administration', url: 'https://dimapur.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Dimapur Railway Station (DMV)',
          summary: 'Major broad-gauge railhead ~70 km from Kohima, connected directly to Guwahati, Kolkata, and New Delhi; shared taxis and buses depart outside the station.',
        },
        sources: [
          { label: 'Dimapur District Administration', url: 'https://dimapur.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Connected to Dimapur via NH 29 (~70 km, 2.5 to 3.5 hours) and south toward Imphal via NH 2. Local taxis link Kohima to Khonoma (~20 km) and Kisama (~12 km).',
        },
        sources: [
          { label: 'Nagaland Tourism', url: 'https://tourism.nagaland.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Non-indigenous Indian citizens require an Inner Line Permit (ILP), issued online at ilp.nagaland.gov.in or via facilitation desks (typically 15-day validity). Foreign nationals should verify current Protected/Restricted Area rules and register with the Foreigners Registration Officer on arrival.',
        },
        sources: [
          { label: 'Nagaland ILP Official Portal', url: 'https://ilp.nagaland.gov.in/' },
          { label: 'Nagaland Tourism', url: 'https://tourism.nagaland.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['nagaland-kohima-kohima-city-30017139'],
    gallery: [
      'nagaland-kohima-kohima-war-cemetery-34-142911937',
      'nagaland-kohima-breathtaking-beauty-of-dzukou-valley-in-manipur-nagaland-border-edit-167262514',
    ],
    whyVisit: [
      'Set along high ridges overlooking terraced Angami rice fields, Kohima carries both deep tribal heritage and poignant 20th-century history. Walk the serene terraced lawns of the 1944 Kohima War Cemetery, explore living conservation traditions in nearby Khonoma—Asia’s first green village—and trek into the bamboo-carpeted amphitheatre of Dzukou Valley.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk the Kohima War Cemetery', body: 'Pay respects at Garrison Hill’s manicured terraces and read the famous Kohima Epitaph overlooking the ridge.' },
        { title: 'Visit Khonoma Green Village & Kisama Heritage Village', body: 'Explore centuries-old alder farming in Khonoma (20 km) and Naga tribal morungs at Kisama (12 km).' },
        { title: 'Trek into Dzukou Valley', body: 'Hike from Viswema or Jakhama trailheads to 2,450 m rolling alpine meadows and winding streams.' },
      ],
      nearby: [
        { id: 'khonoma', blurb: 'Historic Angami warrior and conservation village 20 km west of Kohima.' },
        { id: 'dzukou-valley', blurb: 'High-altitude valley of rolling bamboo and seasonal lilies on the Nagaland–Manipur border.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Kohima & Khonoma homestays', body: 'Stay in central Kohima or community-run heritage homestays in Khonoma.' }],
        eat: [{ title: 'Naga smoked pork, axone & galho', body: 'Try traditional Angami rice porridge (galho), fermented soybean (axone), and bamboo-shoot stews.' }],
      },
      travellerNotes: [
        { title: 'Secure ILP and book December early', body: 'Hornbill Festival weeks sell out months ahead; apply for your e-ILP before travelling.' },
      ],
    },
    nearby: ['khonoma', 'dzukou-valley'],
  },
  {
    id: 'konark',
    status: 'draft',
    tier: 'standard',
    title: 'Konark',
    name: 'Konark',
    state: 'odisha',
    region: 'East',
    treasures: ['culture', 'stories', 'places'],
    treasureTags: ['culture', 'stories', 'places'],
    moods: ['Heritage', 'Architecture'],
    tagline: 'A colossal stone chariot of the sun poised beside the Bay of Bengal.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '1 to 2 days',
      bestSeason: 'October to February',
      nearestAirport: 'Bhubaneswar (BBI)',
      nearestRailway: 'Puri (PURI) / Bhubaneswar (BBS)',
      languages: ['Odia', 'Hindi', 'English'],
      budget: { budget: '1200', mid: '2800', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February is the prime season, bringing dry coastal breezes and mild days (15°C to 28°C) ideal for exploring the open khondalite stone complex. Early December hosts the open-air Konark Dance Festival against the illuminated temple backdrop. April to June is very hot and humid, while monsoon cyclones can affect coastal Odisha between July and October.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Odisha Tourism - Konark Sun Temple', url: 'https://odishatourism.gov.in/' },
          { label: 'UNESCO World Heritage Centre - Sun Temple, Konârak', url: 'https://whc.unesco.org/en/list/246/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Biju Patnaik International Airport',
          iata: 'BBI',
          city: 'Bhubaneswar',
          summary: 'Located in Bhubaneswar approximately 65 km northwest of Konark (about 1.5 hours by taxi via Pipili and Gop), with direct domestic flights across major Indian cities.',
        },
        sources: [
          { label: 'Odisha Tourism - Konark', url: 'https://odishatourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Puri Railway Station (PURI)',
          summary: 'Puri (35 km southwest) is the closest major railhead, connected by scenic coastal Marine Drive buses and taxis in 45 to 60 minutes. Bhubaneswar Junction (BBS, ~65 km) handles wider express and Vande Bharat connections.',
        },
        sources: [
          { label: 'Odisha Tourism - Konark', url: 'https://odishatourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Connected smoothly to Puri via the 35 km Puri–Konark Marine Drive and to Bhubaneswar via NH 316 and State Highway 13 (~65 km). Regular OSRTC buses and tourist cabs complete Odisha’s Golden Triangle circuit daily.',
        },
        sources: [
          { label: 'Odisha Tourism - Konark', url: 'https://odishatourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'No special permits are needed. The ASI-managed Sun Temple opens daily from 6:00 AM to 8:00 PM; entry is ₹40 for Indian/SAARC/BIMSTEC visitors (₹35 online) and ₹600 for foreign nationals (₹550 online), free under age 15. The nearby ASI Museum closes on Fridays.',
        },
        sources: [
          { label: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
          { label: 'UNESCO World Heritage Centre - Sun Temple, Konârak', url: 'https://whc.unesco.org/en/list/246/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['odisha-konark-konark-sun-temple-puri-district-odisha-india-178873944'],
    gallery: [
      'odisha-konark-wheel-engraved-in-the-13th-century-built-konark-sun-temple-in-orissa-ind-178874997',
      'odisha-konark-13th-century-stone-curvings-at-konark-sun-temple-puri-district-odisha-in-187732649',
    ],
    whyVisit: [
      'Raised in the 13th century by King Narasimhadeva I, the Sun Temple of Konark was conceived as a cosmic stone chariot for Surya, rolling on twenty-four intricately carved wheels pulled by seven galloping horses. Even without its collapsed main sanctum tower, the soaring Jagamohana porch, Natamandira dance pavilion, and crisp sandstone reliefs of musicians, celestial dancers, and solar sundials rank among the supreme achievements of Kalinga architecture.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Arrive at sunrise over the eastern Natamandira', body: 'Watch first light strike the eastern axis of the chariot temple as the carved wheels cast sharp diagonal shadows.' },
        { title: 'Decode the twenty-four chariot wheels', body: 'Examine the spoke-and-axle sundials, seasonal medallions, and delicate stone lacework along the plinth.' },
        { title: 'Walk Chandrabhaga Beach at dawn', body: 'Just 3 km from the temple, the quiet sandy shore marks the traditional coastal sunrise and Magha Saptami pilgrimage site.' },
        { title: 'Visit the ASI Archaeological Museum & Raghurajpur', body: 'See recovered chlorite sculptures at the museum before stopping at Raghurajpur’s pattachitra craft village toward Puri.' },
      ],
      nearby: [
        { id: 'puri', blurb: 'Sacred coastal town 35 km southwest along Marine Drive, home to the Jagannath Temple.' },
        { id: 'bhubaneswar', blurb: 'Odisha’s temple city 65 km northwest, anchored by Lingaraja and Mukteswar temples.' },
      ],
      stayAndEat: {
        stay: [
          { title: 'Konark & Marine Drive eco-camps / OTDC', body: 'Stay near Chandrabhaga or along Marine Drive for sunrise temple access, or base in Puri or Bhubaneswar.' },
        ],
        eat: [
          { title: 'Odia coastal thalis & chhena poda', body: 'Sample dalma, mustard-spiced Macha Besara, and caramelised baked cottage cheese chhena poda.' },
        ],
      },
      travellerNotes: [
        { title: 'Pair early morning visit with evening illumination', body: 'Midday sun reflects harshly off the stone plaza; dawn offers the best photography and cool air.' },
      ],
    },
    nearby: ['puri', 'bhubaneswar'],
  },
  {
    id: 'gangtok',
    status: 'draft',
    tier: 'standard',
    title: 'Gangtok',
    name: 'Gangtok',
    state: 'sikkim',
    region: 'Northeast',
    treasures: ['places', 'nature', 'food'],
    treasureTags: ['places', 'nature', 'food'],
    moods: ['Mountains', 'Spiritual'],
    tagline: 'Cloud-draped monastery ridges beneath the distant crest of Kangchenjunga.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '4 to 5 days',
      bestSeason: 'March to May & October to December',
      nearestAirport: 'Bagdogra (IXB) / Pakyong (PYG)',
      nearestRailway: 'New Jalpaiguri (NJP)',
      languages: ['Nepali', 'Sikkimese (Bhutia)', 'Lepcha', 'Hindi', 'English'],
      budget: { budget: '1400', mid: '3200', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'March to May (spring rhododendron blooms, 10°C to 22°C) and October to mid-December (crisp autumn skies with the clearest Kangchenjunga views) are the prime windows. Late December to February brings snow at Tsomgo Lake and Nathula Pass; June to September brings heavy monsoon rain and landslides.',
          months: [3, 4, 5, 10, 11, 12],
        },
        sources: [
          { label: 'Sikkim Tourism', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Bagdogra Airport (IXB) / Pakyong Airport (PYG)',
          iata: 'IXB',
          city: 'Siliguri / Pakyong',
          summary: 'Bagdogra Airport (IXB, ~124 km south in West Bengal, 4 to 5 hours by road) is the main reliable hub. Pakyong Airport (PYG, ~31 km from Gangtok) handles regional flights subject to mountain weather.',
        },
        sources: [
          { label: 'Sikkim Tourism', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'New Jalpaiguri Junction (NJP)',
          summary: 'Located in Siliguri (~120 km south, 4 to 5 hours uphill via NH 10 along the Teesta River), offering direct broad-gauge trains from Kolkata, New Delhi, Guwahati, and Mumbai.',
        },
        sources: [
          { label: 'Sikkim Tourism', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Connected to Siliguri/NJP via NH 10 along the scenic Teesta gorge. Shared Sumos and private taxis operate daily between Siliguri, Gangtok, Rumtek, and Tsomgo.',
        },
        sources: [
          { label: 'Sikkim Tourism', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Indian nationals do not need a permit for Gangtok town, but require a Protected Area Permit (PAP) arranged at least a day ahead through a registered Sikkim tour operator for Tsomgo Lake, Baba Mandir, and Nathula Pass (carry Voter ID, Passport, or Driving Licence + photos; Aadhaar/PAN are not accepted for Nathula). Foreign nationals require an Inner Line Permit (ILP) to enter Sikkim and a Restricted Area Permit (RAP) for Tsomgo Lake; Nathula Pass is restricted to Indian citizens only.',
        },
        sources: [
          { label: 'Sikkim Tourism - Permits', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      altitude: {
        value: {
          base: { label: 'Gangtok town', elevation: '1,650 m' },
          highPoint: { label: 'Nathula Pass', elevation: '4,310 m' },
          advice: 'Gangtok sits at ~1,650 m (5,500 ft), while day trips climb steeply to Tsomgo Lake (3,750 m / 12,300 ft) and Nathula Pass (4,310 m / 14,140 ft). Spend at least one restful night in Gangtok before ascending, hydrate well, and carry warm layers.',
        },
        sources: [
          { label: 'Sikkim Tourism', url: 'https://sikkimtourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['sikkim-gangtok-view-of-gangtok-city-from-ropeway-74942168'],
    gallery: [
      'sikkim-gangtok-rumtek-monastery-05-77581213',
      'sikkim-gangtok-tsomgo-lake-alias-tsongmo-lake-or-changgu-lake-in-east-sikkim-02-148880563',
    ],
    whyVisit: [
      'Spilling across a misty eastern Himalayan ridge at 1,650 metres, Gangtok blends cosmopolitan hill-town warmth with centuries-old Sikkimese Buddhist tradition. Spend mornings at Rumtek Monastery and the Namgyal Institute of Tibetology, catch sunrise over Kangchenjunga from Tashi View Point, and follow winding mountain roads up to glacial Tsomgo Lake.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Visit Rumtek Monastery & Enchey Monastery', body: 'Explore one of Tibetan Buddhism’s great Karma Kagyu seats across the valley and Gangtok’s 19th-century hilltop gompa.' },
        { title: 'Sunrise at Tashi View Point & MG Marg evenings', body: 'Catch early alpine light on Kangchenjunga before strolling the pedestrian-only MG Marg promenade.' },
        { title: 'Excursion to Tsomgo Lake & Nathula', body: 'Ascend to the sacred glacial lake at 3,750 m with a pre-arranged permit through a registered operator.' },
      ],
      nearby: [
        { id: 'rumtek', blurb: 'Historic Karma Kagyu monastery 23 km across the valley from Gangtok.' },
        { id: 'darjeeling', blurb: 'Historic Himalayan tea town ~100 km southwest across the Teesta valley.' },
      ],
      stayAndEat: {
        stay: [{ title: 'MG Marg & Development Area ridge stays', body: 'Choose walkable central hotels or hillside homestays overlooking the Rumtek ridge.' }],
        eat: [{ title: 'Phagshapa, thukpa & Sikkimese momos', body: 'Warm up with steamed Tibetan momos, nettle soup, gundruk, and fermented millet tongba.' }],
      },
      travellerNotes: [
        { title: 'Carry non-Aadhaar ID for high-altitude permits', body: 'Bring original Passport, Voter ID, or Driving Licence plus passport photos for Tsomgo and Nathula permits; Nathula is closed on Mondays and Tuesdays.' },
      ],
    },
    nearby: ['rumtek', 'darjeeling'],
  },
  {
    id: 'madurai',
    status: 'published',
    tier: 'standard',
    title: 'Madurai',
    name: 'Madurai',
    state: 'tamil-nadu',
    region: 'South',
    treasures: ['culture', 'food', 'stories'],
    treasureTags: ['culture', 'food', 'stories'],
    moods: ['Heritage', 'Spiritual', 'Culinary'],
    tagline: 'The temple city that never sleeps, carved in living devotion.',
    lastVerified: '2026-12-16',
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
          summary: 'October to March is the most pleasant travel season with daytime temperatures between 20°C and 30°C, ideal for walking temple streets, Thirumalai Nayakkar Mahal, and Keeladi; April to June reaches intense summer heat (38°C+), while northeast monsoon showers arrive October to December.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Tamil Nadu Tourism · Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
          { label: 'District Administration Madurai · How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestAirport: {
        value: {
          name: 'Madurai Airport',
          iata: 'IXM',
          city: 'Madurai',
          summary: 'Situated at Avaniyapuram (~12 km south of the Meenakshi Temple precinct) with direct domestic flights to Chennai, Bengaluru, Mumbai, Delhi, and Hyderabad plus regional links to Colombo, Dubai, and Singapore.',
        },
        sources: [
          { label: 'District Administration Madurai · How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Incredible India · Madurai', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestRailway: {
        value: {
          station: 'Madurai Junction (MDU)',
          summary: 'Use Madurai Junction for rail access. Check live services before booking.',
        },
        sources: [
          { label: 'District Administration Madurai · How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Tamil Nadu Tourism · Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
        ],
        lastVerified: '2026-12-21',
      },
      roads: {
        value: {
          summary: 'Check current departures at the appropriate Madurai bus terminal rather than relying on a fixed frequency.',
        },
        sources: [
          { label: 'District Administration Madurai · How to Reach', url: 'https://madurai.nic.in/how-to-reach/' },
          { label: 'Tamil Nadu Tourism · Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
        ],
        lastVerified: '2026-12-21',
      },
      permits: {
        value: {
          summary: 'Check the temple authority’s current darshan hours, access and device rules before visiting. Ask at the gate before photographing or joining a queue.',
        },
        sources: [
          { label: 'Meenakshi Temple visitor information', url: 'https://maduraimeenakshi.hrce.tn.gov.in/' },
          { label: 'District Administration Madurai · Tourist Places', url: 'https://madurai.nic.in/tourist-places/' },
          { label: 'Incredible India · Madurai', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai' },
        ],
        lastVerified: '2026-12-21',
      },
      heritage: {
        value: {
          summary: 'Constructed in 1636 CE under King Thirumalai Nayak (~2 km southeast of Meenakshi Temple), Thirumalai Nayakkar Mahal pairs monumental 20-metre brick-and-stucco pillars around the Sorgavilasam courtyard in a regional Nayak synthesis protected by the Tamil Nadu State Department of Archaeology.',
        },
        sources: [
          { label: 'District Administration Madurai · Thirumalai Nayakkar Mahal', url: 'https://madurai.nic.in/tourist-places/' },
          { label: 'Tamil Nadu State Department of Archaeology', url: 'https://www.tnarch.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      culture: {
        value: {
          summary: 'Excavations led by ASI and Tamil Nadu State Archaeology at Keezhadi (~12 km southeast along the Vaigai River) uncover brick urban structures and Tamil-Brahmi pottery sherds dated back to around the 6th century BCE alongside Sangam-era settlement continuity.',
        },
        sources: [
          { label: 'Tamil Nadu State Department of Archaeology · Keezhadi', url: 'https://www.tnarch.gov.in/' },
          { label: 'Tamil Virtual Academy', url: 'https://www.tamilvu.org/en/about-tva' },
        ],
        lastVerified: '2026-12-16',
      },
      agriculture: {
        value: {
          summary: 'Madurai Malli (Jasminum sambac) holds Geographical Indication registration (Application No. 238) across Madurai and adjoining Vaigai tracts for thick fragrant petals harvested pre-dawn for temple garlands and flower auctions.',
        },
        sources: [
          { label: 'Intellectual Property India · Madurai Malli (GI 238)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/238' },
          { label: 'District Administration Madurai · Tourist Places', url: 'https://madurai.nic.in/tourist-places/' },
        ],
        lastVerified: '2026-12-16',
      },
      cuisine: {
        value: {
          summary: 'Late-night Madurai street kitchens pair flaky iron-griddle bun parotta and layered kari dosa with cold almond-gum Jigarthanda made from reduced milk, badam pisin, sarsaparilla root syrup, and local ice cream.',
        },
        sources: [
          { label: 'Incredible India · Madurai', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai' },
          { label: 'Tamil Nadu Tourism · Madurai Destination Guide', url: 'https://www.tamilnadutourism.tn.gov.in/destinations/madurai' },
        ],
        lastVerified: '2026-12-16',
      },
    },
    images: ['tamil-nadu-madurai-meenakshi-temple-gopuram-madurai-india-194228255'],
    gallery: [
      'tamil-nadu-madurai-nayakkar-mahal-madurai-79962764',
      'tamil-nadu-madurai-meenakshi-temple-pillars-madurai-india-194228263',
      'tamil-nadu-madurai-a-panoramic-view-of-vandiyur-mariamman-teppakulam-48107972',
      'tamil-nadu-madurai-s-tn-34-meenakshi-amman-temple-south-gopuram-enriched-with-delicate-stuc-51779947',
    ],
    whyVisit: [
      'Madurai turns in concentric avenues around the twin sanctums of the Meenakshi Sundareswarar Temple, anchored along the Vaigai River for more than two millennia. Excavations downstream at Keezhadi reveal sixth-century BCE Sangam-era brick settlements and Tamil-Brahmi sherds, placing the living temple city inside an unbroken urban corridor of Tamil literacy, poetry, and stonework. Four polychrome gopurams and the 985-columned Aayiram Kaal Mandapam anchor the skyline alongside the 1636 CE Thirumalai Nayakkar Mahal and the quiet island tank of Vandiyur Mariamman Teppakulam.',
      'Beyond stone architecture, Madurai wakes before dawn to fragrance and food. Whole wholesale stalls near Mattuthavani sort GI-tagged Madurai Malli jasmine garlands before first light, weavers in adjoining towns spin Madurai Sungudi resist-dyed cottons, and late-night street kitchens keep glowing well past midnight as Thoonga Nagaram—the city that never sleeps—pouring almond-gum Jigarthanda beside iron-tava bun parotta.',
    ],
    editorial: {
      thingsToDo: [
        {
          title: 'Walk the Golden Lotus Tank & Thousand Pillar Hall',
          body: 'Enter Meenakshi Amman Temple without electronics to wander Potramarai Kulam reflections and the 16th-century Aayiram Kaal Mandapam musical granite pillars.',
        },
        {
          title: 'Step beneath Thirumalai Nayakkar Mahal’s stucco arches',
          body: 'Built in 1636 CE by King Thirumalai Nayak, the grand Sorgavilasam colonnade lifts towering shell-lime plastered columns and pointed arcades in warm late-afternoon light.',
        },
        {
          title: 'Trace Sangam urban history at the Keezhadi Museum',
          body: 'Drive ~12 km southeast along the Vaigai plain to examine ancient brick wells, terracotta crafts, and Tamil-Brahmi pottery unearthed beside Keezhadi’s excavation trenches.',
        },
        {
          title: 'Pause by Vandiyur Mariamman Teppakulam & Alagar Hills',
          body: 'Spend a quiet dusk walking the stone embankment around the vast sacred float tank centered on Maiya Mandapam before heading toward Alagar Kovil hills.',
        },
        {
          title: 'Taste midnight bun parotta & cold Jigarthanda',
          body: 'Join late-evening crowds around East Marret Street and Town Hall lanes for caramelised milk Jigarthanda chilled with badam pisin almond gum alongside sizzling parotta.',
        },
      ],
      nearby: [
        {
          id: 'keeladi',
          blurb: 'Sangam-era archaeological complex and state museum 12 km southeast displaying ancient Vaigai-valley urban artifacts.',
        },
        {
          id: 'alagar-kovil',
          blurb: 'Sculpted foothill Vishnu temple set beside the scrub slopes of Alagar Hills 21 km northeast of Madurai.',
        },
        {
          id: 'thirupparankundram',
          blurb: 'One of the six rock-cut Arupadaiveedu abodes of Murugan carved directly into granite 8 km southwest of town.',
        },
      ],
      practicalGuide: {
        houseboatAccess: 'Compact concentric Masi, Avani, and Chithirai bazaar streets make walking or quick auto-rickshaw hops ideal around Meenakshi Temple and Thirumalai Nayakkar Mahal.',
        ferryRoutes: 'Check current departures at the appropriate Madurai bus terminal rather than relying on a fixed frequency.',
        acclimatisation: 'Recommended pace: Allow 2 to 3 full days so morning jasmine markets, unhurried museum hours at Keezhadi and Nayakkar Mahal, and night street food trails stay distinct from temple queues.',
      },
      stayAndEat: {
        stay: [
          {
            title: 'West Veli & Temple Quarter inns',
            body: 'Heritage courtyard lodges and mid-range hotels standing minutes on foot from West and South Gopuram gates, easing pre-dawn darshan walks.',
          },
          {
            title: 'Pasumalai hilltop & Alagar Road retreats',
            body: 'Bungalow-style garden hotels set across low rocky slopes outside old town noise, overlooking Madurai’s distant gopuram skyline.',
          },
        ],
        eat: [
          {
            title: 'Madurai Jigarthanda',
            body: 'Chilled beverage built from slow-reduced milk, soaked badam pisin (almond tree gum), earthy nannari sarsaparilla syrup, and hand-churned local kulfi-style cream.',
          },
          {
            title: 'Bun Parotta & Kari Dosa',
            body: 'Round layered wheat parottas crisped soft inside on a hot iron tava, served alongside spiced egg-and-mutton kari dosa and tangy pepper-fennel salna.',
          },
          {
            title: 'Vaigai Banana-Leaf Meals & Mallipu Idli',
            body: 'Cloud-soft fermented rice idlis named after jasmine buds, served from sunrise messes with four stone-ground chutneys and hot sambar.',
          },
        ],
      },
      travellerNotes: [
        {
          title: 'Strict temple dress code',
          body: 'Traditional conservative attire covering shoulders and ankles (dhoti/veshti, saree, salwar-kameez, or formal trousers) is enforced at Meenakshi Amman Temple gates.',
        },
        {
          title: 'Check temple visitor rules',
          body: 'Check the temple authority’s current darshan hours, access and device rules before visiting. Ask at the gate before photographing or joining a queue.',
        },
        {
          title: 'Inner sanctum access & quietude',
          body: 'While outer courtyards and the Thousand Pillar Hall Art Museum welcome all visitors, inner sanctums (garbhagrihas) are restricted to practicing Hindus; move clockwise in respectful quiet.',
        },
      ],
    },
    nearby: ['keeladi', 'alagar-kovil', 'thirupparankundram'],
  },
  {
    id: 'hyderabad',
    status: 'published',
    tier: 'standard',
    title: 'Hyderabad',
    name: 'Hyderabad',
    state: 'telangana',
    region: 'South',
    treasures: ['food', 'culture', 'stories'],
    treasureTags: ['food', 'culture', 'stories'],
    moods: ['Heritage', 'Food', 'City'],
    tagline: 'Granite citadels, Qutb Shahi domes, and slow Deccan kitchens.',
    lastVerified: '2026-12-16',
    quickFacts: {
      idealDuration: '2 to 4 days',
      bestSeason: 'October to February',
      nearestAirport: 'Rajiv Gandhi International Airport (HYD)',
      nearestRailway: 'Secunderabad (SC) / Hyderabad Deccan (HYB)',
      languages: ['Telugu', 'Dakhini Urdu', 'Hindi', 'English'],
      budget: { budget: '1400', mid: '3200', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February brings dry, clear Deccan evenings (13°C to 28°C) well suited to climbing Golconda Fort steps and walking Charminar’s market streets. March to June climbs near 40°C by midday, while July to September rains cool granite tanks across Ibrahim Bagh.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Telangana Tourism · Hyderabad', url: 'https://tourism.telangana.gov.in/' },
          { label: 'Hyderabad District Administration', url: 'https://hyderabad.telangana.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestAirport: {
        value: {
          name: 'Rajiv Gandhi International Airport',
          iata: 'HYD',
          city: 'Hyderabad',
          summary: 'Located at Shamshabad ~25 km south of the Old City via the PVNR Expressway and Outer Ring Road (40 to 60 minutes by Pushpak Airport Liner or taxi) with broad international and domestic routes.',
        },
        sources: [
          { label: 'Hyderabad District Administration · How to Reach', url: 'https://hyderabad.telangana.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestRailway: {
        value: {
          station: 'Hyderabad Deccan / Nampally (HYB) & Secunderabad Junction (SC)',
          summary: 'Hyderabad Deccan, Secunderabad and Kacheguda serve the city. Check the station and departure on your ticket.',
        },
        sources: [
          { label: 'Hyderabad District Administration · How to Reach', url: 'https://hyderabad.telangana.gov.in/' },
        ],
        lastVerified: '2026-12-21',
      },
      roads: {
        value: {
          summary: 'Allow separate travel time between the Old City and the Golconda precinct. Check the venue’s current opening day before travelling.',
        },
        sources: [
          { label: 'Telangana Tourism · Hyderabad', url: 'https://tourism.telangana.gov.in/' },
        ],
        lastVerified: '2026-12-21',
      },
      permits: {
        value: {
          summary: 'Check admission separately at each monument. Chowmahalla publishes its opening hours and ticket-counter cutoff and prohibits filming.',
        },
        note: 'Confirm Friday prayer closures (Chowmahalla Palace closes Fridays; Salar Jung Museum closes Fridays) before planning Old City loops.',
        sources: [
          { label: 'Chowmahalla Palace visitor information', url: 'https://www.chowmahalla.in/visit/' },
          { label: 'Archaeological Survey of India (ASI)', url: 'https://asi.nic.in/' },
          { label: 'Telangana Tourism · Hyderabad', url: 'https://tourism.telangana.gov.in/' },
        ],
        lastVerified: '2026-12-21',
      },
      heritage: {
        value: {
          summary: 'Founded in 1591 CE under Muhammad Quli Qutb Shah around the four-minaret Charminar, Hyderabad preserves Qutb Shahi fortifications at Golconda Fort (acoustic Fateh Darwaza and summit pavilions), vaulted granite mausolea in Ibrahim Bagh, and the Asaf Jahi courtyard complex at Chowmahalla Palace.',
        },
        sources: [
          { label: 'Hyderabad District · History', url: 'https://hyderabad.telangana.gov.in/history/' },
          { label: 'Hyderabad District · Culture and Heritage', url: 'https://hyderabad.telangana.gov.in/culture-heritage/' },
        ],
        lastVerified: '2026-12-16',
      },
      culture: {
        value: {
          summary: 'Artisan quarters around Laad Bazaar continue craft traditions in lac bangles, Attar perfumery, and Deccani Dakhini linguistic and culinary exchange alongside Bonalu summer city processions.',
        },
        sources: [
          { label: 'Hyderabad District · Bonalu', url: 'https://hyderabad.telangana.gov.in/festival/bonalu/' },
          { label: 'Hyderabad District · Culture and Heritage', url: 'https://hyderabad.telangana.gov.in/culture-heritage/' },
        ],
        lastVerified: '2026-12-16',
      },
      ecology: {
        value: {
          summary: 'Scattered Deccan granite tors and historic irrigation lakes across the Golconda–KBR urban plateau preserve weathered boulder formations, parkland canopy, and urban wetland habitats.',
        },
        sources: [
          { label: 'Telangana State Portal · State Profile', url: 'https://www.telangana.gov.in/About/State-Profile/' },
        ],
        lastVerified: '2026-12-16',
      },
      cuisine: {
        value: {
          summary: 'Dakhini-Deccan kitchens centre on saffron-steamed kachchi dum biryani and GI-registered Hyderabad Haleem (GI Application No. 193) slow-cooked with wheat, lentils, spices, and meat, alongside sweet khubani ka meetha and Irani chai with crisp Osmania biscuits.',
        },
        sources: [
          { label: 'Hyderabad District · Culinary Traditions', url: 'https://hyderabad.telangana.gov.in/culinary-delight/culinary-delight/' },
          { label: 'Intellectual Property India · Hyderabad Haleem (GI 193)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/193' },
        ],
        lastVerified: '2026-12-16',
      },
    },
    images: ['telangana-hyderabad-charminar-at-sunset-21814592'],
    gallery: [
      'telangana-hyderabad-view-of-hyderabad-from-golconda-fort-02-201228960',
      'telangana-hyderabad-qutb-shahi-tomb-5-51470189',
      'telangana-hyderabad-chowmahalla-palace-01-35096072',
      'telangana-hyderabad-hyderabadi-biryani-with-raita-mirchi-ka-salan-and-salad-39875216',
    ],
    whyVisit: [
      'Founded in 1591 CE around the four-arched Charminar by Muhammad Quli Qutb Shah, Hyderabad builds a multi-layered metropolis directly onto the granite tors of the Deccan plateau. Eight kilometres west of the old walled axis, the fortified granite ridges of Golconda Fort climb past massive clap-echo gates and ancient terracotta water conduits; directly beneath its northern ramparts, the Qutb Shahi Tombs set arcaded Persian-Deccan domes across serene cypress and neem lawns in Ibrahim Bagh.',
      'Between stone citadels, Hyderabad moves on craftsmanship and table culture. Early mornings reveal quiet palace reflection pools inside Asaf Jahi Chowmahalla Palace and wood-fired bakeries sliding trays of salted-sweet Osmania biscuits beside simmering Irani chai; by nightfall, Laad Bazaar glows with lac-bangle ateliers and Old City dining halls seal slow-cooked saffron kachchi dum biryani in heavy copper handis.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk Charminar & Laad Bazaar early, return at twilight', body: 'Observe the four 48.7-metre stucco minarets at dawn before wholesale stalls crowd the square, then return at sunset for street life and lac-bangle craft.' },
        { title: 'Climb Golconda Fort’s acoustic granite ramparts', body: 'Test the hand-clap echo beneath Fateh Darwaza’s vault and ascend past earthen aqueducts to the summit Bala Hissar pavilion.' },
        { title: 'Wander the Qutb Shahi Tombs at dusk', body: 'Stroll restored grey-granite mausolea in Ibrahim Bagh—built in Persian, Pashtun, and Deccan stone proportions—just north of Golconda.' },
        { title: 'Enter Chowmahalla Palace & Salar Jung Museum', body: 'Pause beside Chowmahalla’s crystal Khilwat Mubarak chandeliers and white reflecting pools before crossing the Musi to the Salar Jung decorative collections.' },
        { title: 'Spend a morning in an Old City Irani café', body: 'Pull up a marble table for milky cinnamon-cardamom Irani chai paired warm out of the oven with crisp Osmania biscuits and lukhmi pastry.' },
      ],
      nearby: [
        { id: 'golconda-fort', blurb: '16th-century granite hill fortress complex 9 km west of Old City famed for hilltop bastions and aqueduct engineering.' },
        { id: 'qutb-shahi-tombs', blurb: 'Restored royal Qutb Shahi necropolis in Ibrahim Bagh 1 km north of Golconda’s Banjara Darwaza.' },
        { id: 'warangal', blurb: 'Older Kakatiya capital 145 km northeast anchoring granite star-plan temples and Ramappa UNESCO brick stonework.' },
      ],
      practicalGuide: {
        houseboatAccess: 'Allow road travel to Golconda and Qutb Shahi Tombs in the cooler western precinct with an Old City walking circuit between Chowmahalla, Charminar, and Salar Jung Museum.',
        ferryRoutes: 'Allow separate travel time between the Old City and the Golconda precinct. Check the venue’s current opening day before travelling.',
        acclimatisation: 'Recommended pace: Dedicate 3 days so Golconda and Ibrahim Bagh take a full unhurried half-day while Old City palaces, markets, and late dining spread out across relaxed evenings.',
      },
      stayAndEat: {
        stay: [
          { title: 'Abids, Saifabad & heritage quarter stays', body: 'Central properties sitting between Nampally station, Chowmahalla, and Hussain Sagar for brisk morning transit into the Old City.' },
          { title: 'Banjara Hills & Jubilee Hills retreats', body: 'Granite-hill residential neighbourhoods preserving leafy cafes, craft boutiques, and quick expressway links toward Golconda Fort.' },
        ],
        eat: [
          { title: 'Hyderabadi Kachchi Dum Biryani', body: 'Long-grain basmati rice layered over raw saffron-and-yogurt marinated meat in wheat-dough-sealed handis with mirchi ka salan and burani raita.' },
          { title: 'GI-Tagged Hyderabad Haleem & Marag', body: 'Pounded wheat and lentils slow-beaten for hours with spices, ghee, and bone broth until silky; traditionally cooked during Ramzan and heritage kitchens.' },
          { title: 'Irani Chai, Osmania Biscuits & Qubani ka Meetha', body: 'Sweet-and-salty shortbread biscuits steeped beside strong reduced-milk tea, finished with stewed dried apricots and fresh malai.' },
        ],
      },
      travellerNotes: [
        { title: 'Check museum and Friday closures', body: 'Chowmahalla Palace and Salar Jung Museum close on Fridays (with Old City lanes growing busy around midday mosque prayers); plan western forts for Friday afternoons.' },
        { title: 'Golconda climb & heat pacing', body: 'Ascend Golconda’s steep open granite steps during open hours when conditions are cooler, carrying water, sun protection, and steady footwear.' },
        { title: 'Market lane courtesy', body: 'Laad Bazaar and Pathergatti lanes narrow cleanly around Charminar; dress modestly when visiting adjoining mosque courtyards and ask artisans before filming workshops.' },
      ],
    },
    nearby: ['golconda-fort', 'qutb-shahi-tombs', 'warangal'],
  },
  {
    id: 'agartala',
    status: 'draft',
    tier: 'standard',
    title: 'Agartala',
    name: 'Agartala',
    state: 'tripura',
    region: 'Northeast',
    treasures: ['culture', 'places'],
    treasureTags: ['culture', 'places'],
    moods: ['Heritage', 'Offbeat'],
    tagline: 'White royal domes, lakeside water palaces, and quiet Tripuri heritage.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to March',
      nearestAirport: 'Maharaja Bir Bikram Airport (IXA)',
      nearestRailway: 'Agartala (AGTL)',
      languages: ['Bengali', 'Kokborok', 'Hindi', 'English'],
      budget: { budget: '1100', mid: '2600', comfort: '5500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is ideal, with pleasant temperatures (10°C to 25°C) for touring Ujjayanta Palace gardens, taking boat rides to Neermahal, and visiting Unakoti’s rock reliefs. June to September brings heavy monsoon showers.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Tripura Tourism', url: 'https://tripuratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Maharaja Bir Bikram Airport',
          iata: 'IXA',
          city: 'Agartala',
          summary: 'Located ~12 km northwest of central Agartala (~25 to 30 minutes by taxi), operating direct flights to Kolkata, Guwahati, Bengaluru, and New Delhi.',
        },
        sources: [
          { label: 'Tripura Tourism', url: 'https://tripuratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Agartala Railway Station (AGTL)',
          summary: 'Broad-gauge terminus ~5 km south of the city centre, running express trains including the Tripura Sundari Express and Rajdhani links to Guwahati, Kolkata, and New Delhi.',
        },
        sources: [
          { label: 'Tripura Tourism', url: 'https://tripuratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Connected to Assam via NH 8 across the hilly Baramura and Atharamura ranges, with smooth state highways linking Neermahal (~53 km south) and Sepahijala.',
        },
        sources: [
          { label: 'Tripura Tourism', url: 'https://tripuratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'No Inner Line Permit is required for Indian or foreign visitors to visit Agartala, Ujjayanta Palace, or Neermahal. Standard museum and boat entry tickets apply at heritage sites.',
        },
        sources: [
          { label: 'Tripura Tourism', url: 'https://tripuratourism.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['tripura-agartala-right-facade-of-ujjayanta-palace-agartala-tripura-06-169021971'],
    gallery: [
      'tripura-agartala-neer-mahal-the-water-palace-of-tripura-06-177638413',
      'tripura-agartala-hindu-dieties-on-unakoti-hills-tripura-india-106572254',
    ],
    whyVisit: [
      'Graceful and unhurried, Agartala preserves the architectural legacy of the Manikya kings against lush Bengal-border plains. The gleaming white domes of Ujjayanta Palace—named by Rabindranath Tagore—anchor Mughal-inspired water gardens and the Tripura State Museum, while an hour south at Melaghar, the red-and-cream water palace of Neermahal floats serenely in the middle of Rudrasagar Lake.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Tour Ujjayanta Palace & Tripura State Museum', body: 'Walk the manicured palace lawns and explore royal silverware, terracotta art, and Kokborok tribal textiles inside.' },
        { title: 'Take a boat to Neermahal Water Palace', body: 'Ride across Rudrasagar Lake (~53 km south) to India’s largest lake palace, blending Hindu and Islamic pavilions.' },
        { title: 'Excursion to Tripura Sundari Temple & Sepahijala', body: 'Combine the historic Udaipur lakeside shrine with forested trails in Sepahijala Wildlife Sanctuary.' },
      ],
      nearby: [
        { id: 'neermahal', blurb: '1930 lakeside water palace on Rudrasagar Lake, 53 km south of Agartala.' },
        { id: 'unakoti', blurb: 'Monumental 7th–9th century cliff-carved Shaivite reliefs in northern Tripura, ~145 km northeast.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Central Agartala & Sagarmahal', body: 'Stay near Ujjayanta Palace or at Sagarmahal Tourist Lodge on the banks of Rudrasagar Lake.' }],
        eat: [{ title: 'Mui Borok & Bengali-Tripuri cuisine', body: 'Taste traditional Tripuri bamboo-shoot dishes (mui borok, wahan mosdeng) alongside local sweets.' }],
      },
      travellerNotes: [
        { title: 'Check museum & Neermahal boat timings', body: 'Ujjayanta Palace Museum closes on Mondays; reach Melaghar before 4:30 PM for Rudrasagar boat crossings.' },
      ],
    },
    nearby: ['neermahal', 'unakoti'],
  },
  {
    id: "rishikesh",
    status: "published",
    tier: "standard",
    title: "Rishikesh",
    name: "Rishikesh",
    state: "uttarakhand",
    region: "North",
    treasures: [
      "places",
      "nature",
      "culture"
    ],
    treasureTags: [
      "places",
      "nature",
      "culture"
    ],
    moods: [
      "Spiritual",
      "Mountains",
      "Adventure"
    ],
    tagline: "Where the Ganges leaves the mountains in prayer and emerald rapids.",
    lastVerified: "2026-12-21",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "Cooler dry months for walking; check river notices separately",
      nearestAirport: "Jolly Grant Airport (DED)",
      nearestRailway: "Haridwar Junction / Yog Nagari Rishikesh",
      languages: [
        "Hindi",
        "Garhwali",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "Conditions differ for walking, ashram visits and river activities. Check river and weather notices before arranging rafting, especially around the monsoon.",
          months: [
            9,
            10,
            11,
            12,
            1,
            2,
            3,
            4,
            5
          ]
        },
        sources: [
          {
            label: "Incredible India - Rishikesh",
            url: "https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh"
          },
          {
            label: "Uttarakhand Tourism - Rishikesh",
            url: "https://uttarakhandtourism.gov.in/destination/rishikesh"
          },
          {
            label: "Uttarakhand Tourism - River Rafting",
            url: "https://uttarakhandtourism.gov.in/feel-thrill/river-rafting"
          },
          {
            label: "District Administration Dehradun - Climate",
            url: "https://dehradun.nic.in/climate/"
          },
          {
            label: "District Administration Dehradun - Rishikesh",
            url: "https://dehradun.nic.in/tourist-place/dehradun/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Dehradun Jolly Grant Airport",
          iata: "DED",
          city: "Dehradun",
          summary: "Verify current flights with the airline and confirm onward ground transport before booking."
        },
        sources: [
          {
            label: "District Administration Dehradun - How to Reach",
            url: "https://dehradun.nic.in/how-to-reach/"
          },
          {
            label: "District Administration Dehradun - Rishikesh",
            url: "https://dehradun.nic.in/tourist-place/rishikesh/"
          }
        ],
        lastVerified: "2026-11-27"
      },
      nearestRailway: {
        value: {
          station: "Haridwar Junction (HW) / Yog Nagari Rishikesh (YNRK)",
          summary: "Check services to Yog Nagari Rishikesh or Haridwar for your travel date, and allow time for onward transport."
        },
        sources: [
          {
            label: "District Administration Dehradun - Tourist Place Rishikesh",
            url: "https://dehradun.nic.in/tourist-place/rishikesh/"
          },
          {
            label: "Incredible India - Rishikesh",
            url: "https://www.incredibleindia.gov.in/en/uttarakhand/rishikesh"
          }
        ],
        lastVerified: "2026-11-27"
      },
      roads: {
        value: {
          summary: "Check current road and bridge access before crossing between the markets, ghats and Swargashram. Historic photographs of Lakshman Jhula do not indicate current crossing access."
        },
        sources: [
          {
            label: "Uttarakhand Tourism · Rishikesh",
            url: "https://www.uttarakhandtourism.gov.in/destination/rishikesh"
          }
        ],
        lastVerified: "2026-12-21"
      },
      permits: {
        value: {
          summary: "Confirm current Chaurasi Kutia admission before visiting. Use a registered rafting operator and confirm current river restrictions and safety requirements before booking."
        },
        sources: [
          {
            label: "Uttarakhand Tourism · Rishikesh",
            url: "https://www.uttarakhandtourism.gov.in/destination/rishikesh"
          },
          {
            label: "Uttarakhand Tourism · Commercial rafting rules",
            url: "https://uttarakhandtourism.gov.in/assets/pdf/rafting_rules_in_english_7sept15-1.pdf"
          }
        ],
        lastVerified: "2026-12-21"
      },
      heritage: {
        value: {
          summary: "Uttarakhand Tourism identifies Bharat Mandir as an old Rishikesh shrine and Chaurasi Kutia as Maharishi Mahesh Yogi’s former ashram, where the Beatles stayed."
        },
        sources: [
          {
            label: "Uttarakhand Tourism · Rishikesh",
            url: "https://www.uttarakhandtourism.gov.in/destination/rishikesh"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Triveni Ghat is a pilgrimage riverfront and Rishikesh is associated with ashrams and yoga practice. Follow each institution’s visitor and photography rules."
        },
        sources: [
          {
            label: "Uttarakhand Tourism · Rishikesh",
            url: "https://www.uttarakhandtourism.gov.in/destination/rishikesh"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "The river remains central to both worship and rafting. Take rubbish away from the ghats and stay out of restricted water or riverbank areas."
        },
        sources: [
          {
            label: "Uttarakhand Tourism · Rishikesh",
            url: "https://www.uttarakhandtourism.gov.in/destination/rishikesh"
          },
          {
            label: "Uttarakhand Tourism · Commercial rafting rules",
            url: "https://uttarakhandtourism.gov.in/assets/pdf/rafting_rules_in_english_7sept15-1.pdf"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Garhwali cooking includes kafuli, a leafy greens preparation, and mandua flatbread made with finger millet. Check local menus for availability."
        },
        sources: [
          {
            label: "Incredible India · Uttarakhand cuisine",
            url: "https://www.incredibleindia.gov.in/en/uttarakhand"
          },
          {
            label: "NITI Aayog · Uttarakhand culinary traditions",
            url: "https://www.niti.gov.in/node/2250"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    images: [
      "uttarakhand-rishikesh-ganges-and-the-shivalik-ranges-near-rishikesh-7317362"
    ],
    gallery: [
      "uttarakhand-rishikesh-rishikesh-lakshman-jhula-by-kaustubh-nayyar-59761668",
      "uttarakhand-rishikesh-aarti-at-triveni-ghat-rishikesh-85637077",
      "uttarakhand-rishikesh-meditation-chambers-at-the-old-maharishi-mahesh-yogi-ashram-now-in-ruins-68492849",
      "uttarakhand-rishikesh-ram-jhoola-rishikesh-uttrakhand-india-26629877"
    ],
    whyVisit: [
      "The Ganga passes from mountain bends into the Shivalik foothills at Rishikesh. The river ties together working ghats, crossings, neighbourhoods and ashrams. At Triveni Ghat, the steps are places of worship and gathering as well as a way down to the water. Around Swargashram, a slower walk reveals a different rhythm from the markets across the river.",
      "Bharat Mandir and Chaurasi Kutia offer two perspectives on the town’s religious history. One is an active shrine near the centre; the other is a former retreat in a wooded setting. Leave room for Garhwali food and the everyday life of the riverfront. Check which bridge approaches and river activities are operating before planning your route."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Spend time at Triveni Ghat",
          body: "Observe the changed pace of the riverfront at dusk and make room for worshippers."
        },
        {
          title: "Visit Bharat Mandir",
          body: "Check visiting arrangements at this active shrine and follow posted guidance."
        },
        {
          title: "Explore Chaurasi Kutia",
          body: "Confirm admission and keep to open paths among the former ashram buildings."
        },
        {
          title: "Walk between neighbourhoods",
          body: "Use an open public crossing and allow extra time if the most direct route is closed."
        },
        {
          title: "Consider a guided river outing",
          body: "Use only registered operators when rafting is permitted and ask about equipment and suitability before booking."
        }
      ],
      nearby: [
        {
          id: "haridwar",
          blurb: "Ancient pilgrimage city where the Ganges enters the plains, 25 km south, famous for Har Ki Pauri and majestic evening rituals."
        },
        {
          id: "rajaji-national-park",
          blurb: "Sprawling Shivalik tiger and elephant reserve along the river foothills, bordering the southern reaches of Rishikesh."
        },
        {
          id: "shivpuri",
          blurb: "A scenic riverside village 16 km upstream, renowned as the primary launch pad for white-water rafting expeditions and beach camps."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Shared auto-rickshaws (Vikrams), e-rickshaws, and walking bridges connect the town centre with Tapovan, Ram Jhula, and Swarg Ashram across the river.",
        ferryRoutes: "State transport buses and regular taxis link Rishikesh to Haridwar, Dehradun, and Char Dham routes; local motorboats ferry passengers across the Ganga near Ram Jhula.",
        acclimatisation: "Pacing advisory: Plan at least 3 to 4 days to balance ashram yoga sessions, river activities, temple visits, and a day trip into the lower Himalayan foothills."
      },
      stayAndEat: {
        stay: [
          {
            title: "Ashrams & spiritual retreats",
            body: "Traditional monastic and residential ashrams such as Parmarth Niketan, Sivananda Ashram, and Geeta Bhawan offering peaceful rooms, daily yoga, guided meditation, and simple vegetarian meals along the riverbanks."
          },
          {
            title: "Boutique yoga resorts & eco-lodges",
            body: "Wellness resorts and ayurvedic spas located in Tapovan and upper hills of Shivpuri, offering panoramic views of forested ridges, wellness therapies, and quiet reading terraces."
          },
          {
            title: "Backpacker hostels & riverside camps",
            body: "Lively riverside camps along the upper Ganges stretch (Shivpuri and Marine Drive) and modern traveler hostels in Tapovan with rooftop cafes overlooking the river valley."
          }
        ],
        eat: [
          {
            title: "Satvik thalis & ashram bhojan",
            body: "Pure vegetarian meals cooked without onion or garlic, centering on seasonal vegetables, yellow dal, kheer, and fresh whole-wheat rotis prepared in traditional ashram kitchens."
          },
          {
            title: "Ayurvedic herbal teas & health cafes",
            body: "Organic cafes in Tapovan and Lakshman Jhula serving cold-pressed juices, kombucha, turmeric-ginger lattes, wholesome smoothie bowls, and gluten-free millet flatbreads."
          },
          {
            title: "Garhwali mountain specialties",
            body: "Local Himalayan cuisine including Kafuli (creamy spiced spinach and fenugreek greens), Chainsu (roasted black gram dal curry), and hot Garhwali jhangora (barnyard millet) kheer."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Ganges current & river safety",
          body: "The Ganga in Rishikesh flows with powerful, deceptive Himalayan undercurrents and glacial temperatures. Never attempt to swim across or bathe unattended outside designated ghats with safety chains. For river rafting, only book through licensed operators providing certified lifejackets and helmets."
        },
        {
          title: "Holy town regulations & etiquette",
          body: "Rishikesh is a designated sacred spiritual center; the sale and consumption of alcohol, meat, and fish are strictly prohibited within town limits. Remove footwear before stepping onto bathing ghats or entering temples, dress modestly covering shoulders and knees, and avoid using soap or shampoo in the river."
        },
        {
          title: "Evening Ganga Aarti at Triveni Ghat & Parmarth",
          body: "Arrive at least 45 minutes before dusk to secure a place on the river steps for the evening prayers. Maintain silent reverence during the conch shell blowing and camphor lamp rituals."
        },
        {
          title: "What to pack & seasonal layers",
          body: "Slip-on sandals for frequent temple visits, modest cotton clothing for yoga and ashram visits, warm layers for winter evenings (temperatures drop sharply after sunset), and refillable water bottles (single-use plastic is banned)."
        }
      ]
    },
    practicalGuide: {
      houseboatAccess: "Confirm bridge access and consider an alternate crossing before booking on the opposite bank.",
      ferryRoutes: "Check current rail and bus schedules directly with the operator. Keep enough time for onward transport from your arrival station.",
      acclimatisation: "Separate a quiet ghat or temple walk from a river-sport day. Confirm registration, operating conditions and safety equipment with the operator."
    },
    stayAndEat: {
      stay: [
        {
          title: "Ashrams & spiritual retreats",
          body: "Traditional monastic and residential ashrams such as Parmarth Niketan, Sivananda Ashram, and Geeta Bhawan offering peaceful rooms, daily yoga, guided meditation, and simple vegetarian meals along the riverbanks."
        },
        {
          title: "Boutique yoga resorts & eco-lodges",
          body: "Wellness resorts and ayurvedic spas located in Tapovan and upper hills of Shivpuri, offering panoramic views of forested ridges, wellness therapies, and quiet reading terraces."
        },
        {
          title: "Backpacker hostels & riverside camps",
          body: "Lively riverside camps along the upper Ganges stretch (Shivpuri and Marine Drive) and modern traveler hostels in Tapovan with rooftop cafes overlooking the river valley."
        }
      ],
      eat: [
        {
          title: "Garhwali cooking",
          body: "Ask about seasonal vegetable dishes, kafuli and mandua roti. Local menus vary with the kitchen and time of year."
        },
        {
          title: "Simple meals near the ghats",
          body: "Choose a cooked meal suited to the day’s schedule and check dining arrangements separately if staying at an ashram."
        }
      ]
    },
    travellerNotes: [
      {
        title: "Verify crossings on the day",
        body: "Use open, designated crossings. The gallery shows Lakshman Jhula as a historic landmark. Check local crossing status."
      },
      {
        title: "Give river rituals room",
        body: "Keep stairs clear, keep your distance from ceremonies and obtain consent before photographing people."
      },
      {
        title: "Keep the river clean",
        body: "Carry waste away. Follow local closure notices and stay back from fast water."
      }
    ],
    nearby: [
      "haridwar",
      "rajaji-national-park",
      "shivpuri"
    ]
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
    name: 'Havelock Island (Swaraj Dweep)',
    state: 'andaman-and-nicobar-islands',
    region: 'Islands',
    treasures: ['places', 'nature'],
    treasureTags: ['places', 'nature'],
    moods: ['Coast', 'Islands'],
    tagline: 'White crescent beaches, mahua rainforests, and coral-fringed Andaman lagoons.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'November to April (window Oct–May)',
      nearestAirport: 'Port Blair / Sri Vijaya Puram (IXZ)',
      nearestRailway: 'None (air & sea only)',
      languages: ['Bengali', 'Hindi', 'Tamil', 'English'],
      budget: { budget: '1800', mid: '4200', comfort: '9500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'November to April is peak season with calm seas, sunny days (24°C to 30°C), clear underwater visibility for scuba diving, and reliable ferry schedules. October and May are warm shoulder months, while June to September brings heavy southwest monsoon swells and frequent ferry disruptions.',
          months: [11, 12, 1, 2, 3, 4],
        },
        sources: [
          { label: 'Andaman & Nicobar Administration - Tourism', url: 'https://www.and.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Veer Savarkar International Airport',
          iata: 'IXZ',
          city: 'Sri Vijaya Puram (Port Blair)',
          summary: 'Located in Port Blair (~55 km southwest across the sea), connected by direct domestic flights to Chennai, Kolkata, New Delhi, Bengaluru, and Hyderabad, followed by a 1.5 to 2.5 hour ferry crossing to Swaraj Dweep.',
        },
        sources: [
          { label: 'Andaman & Nicobar Administration', url: 'https://www.and.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'None on the islands',
          summary: 'The Andaman and Nicobar archipelago has no rail network; all mainland visitors arrive by air into Port Blair (IXZ) or passenger ship before boarding inter-island ferries.',
        },
        sources: [
          { label: 'Andaman & Nicobar Administration', url: 'https://www.and.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'High-speed private catamarans (Makruzz, Nautika, Green Ocean) and government ferries link Haddo/Phoenix Bay jetties in Port Blair with Havelock Jetty in 90 to 150 minutes; book tickets well ahead in winter. On the island, paved roads connect Govind Nagar, Vijaynagar, and Radhanagar by scooter or taxi.',
        },
        sources: [
          { label: 'Andaman & Nicobar Administration', url: 'https://www.and.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Indian citizens do not need a permit for Port Blair, Swaraj Dweep (Havelock), or Shaheed Dweep (Neil), though valid government photo ID (not PAN) is required for ferries. Most foreign nationals are exempt from Restricted Area Permits (RAP) across 30 inhabited tourist islands with a valid passport and Indian visa (nationals of Afghanistan, China, and Pakistan require prior clearance). Entry into designated Tribal Reserves (such as Jarawa and Sentinelese areas and the Nicobar Islands) is strictly prohibited under the Protection of Aboriginal Tribes Regulation.',
        },
        sources: [
          { label: 'Andaman & Nicobar Administration', url: 'https://www.and.nic.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['andaman-and-nicobar-islands-havelock-island-havelock-island-radhanagar-beach-before-sunset-andaman-islands-102119668'],
    gallery: [
      'andaman-and-nicobar-islands-havelock-island-havelock-island-mangrove-tree-on-the-beach-andaman-islands-102119646',
      'andaman-and-nicobar-islands-havelock-island-kalapathar-beach-50667938-71366814',
    ],
    whyVisit: [
      'Officially renamed Swaraj Dweep, Havelock Island pairs towering tropical rainforest canopies with some of the clearest turquoise water in the Bay of Bengal. Watch the sun drop over the wide white arc of Radhanagar Beach, paddle through quiet mangrove creeks at dawn, and dive vibrant hard-coral reefs off Elephant Beach and Nemo Reef.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Sunset walk along Radhanagar Beach', body: 'Stroll two kilometres of powdery sand backed by tall mahua and gurjan forest.' },
        { title: 'Snorkel or dive at Elephant Beach & Nemo Reef', body: 'Explore shallow staghorn coral gardens and clear Andaman reef drop-offs.' },
        { title: 'Sunrise at Kalapathar Beach', body: 'Catch early morning light over black basalt outcrops and quiet palm-lined coves.' },
      ],
      nearby: [
        { id: 'neil-island', blurb: 'Quieter sister island (Shaheed Dweep) 45 minutes south by catamaran, noted for Natural Bridge.' },
        { id: 'port-blair', blurb: 'Capital gateway (Sri Vijaya Puram) 90 minutes southwest, home to Cellular Jail.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Govind Nagar & Vijaynagar beach cottages', body: 'Eco-cottages and dive resorts line the eastern beaches within easy scooter reach of Radhanagar.' }],
        eat: [{ title: 'Island seafood & fresh coconut', body: 'Sample grilled reef fish, crab masala, and fresh tropical fruit at beachside shacks.' }],
      },
      travellerNotes: [
        { title: 'Pre-book ferries & respect tribal reserve laws', body: 'Catamaran seats sell out weeks ahead in December–January; never attempt to enter or photograph restricted tribal territories.' },
      ],
    },
    nearby: ['neil-island', 'port-blair'],
  },
  {
    id: "rock-garden",
    status: "published",
    tier: "standard",
    title: "Rock Garden",
    name: "Rock Garden, Chandigarh",
    state: "chandigarh",
    region: "North",
    treasures: [
      "places",
      "culture"
    ],
    treasureTags: [
      "places",
      "culture"
    ],
    moods: [
      "Architecture",
      "City"
    ],
    tagline: "Labyrinthine mosaics of salvaged porcelain, stone, and Shivalik light.",
    lastVerified: "2026-12-21",
    quickFacts: {
      idealDuration: "1 to 2 days",
      bestSeason: "October to March",
      nearestAirport: "Shaheed Bhagat Singh International Airport (IXC)",
      nearestRailway: "Chandigarh Junction (CDG)",
      languages: [
        "Hindi",
        "Punjabi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "Cooler months are usually more comfortable for the open-air courts. Confirm opening, ticket availability and weather before visiting; individual sections can have different conditions.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Chandigarh Administration - Tourism",
            url: "https://chandigarhtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Shaheed Bhagat Singh International Airport",
          iata: "IXC",
          city: "Chandigarh",
          summary: "Verify current flights with the airline and confirm onward ground transport before booking."
        },
        sources: [
          {
            label: "Chandigarh Administration - Tourism",
            url: "https://chandigarhtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-08"
      },
      nearestRailway: {
        value: {
          station: "Chandigarh Junction (CDG)",
          summary: "Located ~8 km southeast of Sector 1 (~20 minutes by cab or auto), linked to New Delhi in ~3 to 3.5 hours via Shatabdi and Vande Bharat trains."
        },
        sources: [
          {
            label: "Chandigarh Administration - Tourism",
            url: "https://chandigarhtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-08"
      },
      roads: {
        value: {
          summary: "Connected to New Delhi (~250 km) via NH 44 and NH 152, and serves as the main road gateway to Shimla and Himachal Pradesh. Wide grid-sector boulevards make taxis and bicycles easy locally."
        },
        sources: [
          {
            label: "Chandigarh Administration - Tourism",
            url: "https://chandigarhtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-08"
      },
      permits: {
        value: {
          summary: "Check Chandigarh Tourism’s official booking for Rock Garden admission. The Capitol Complex is a separate visit; consult the official booking service for availability and access requirements."
        },
        sources: [
          {
            label: "Chandigarh Tourism · Official ticketing",
            url: "https://chandigarhtourism.gov.in/eticketing"
          },
          {
            label: "Chandigarh Tourism · City itineraries",
            url: "https://chandigarhtourism.gov.in/itineraries"
          },
          {
            label: "Chandigarh Tourism · Rock Garden hours",
            url: "https://www.chandigarhtourism.gov.in/rock-garden"
          }
        ],
        lastVerified: "2026-12-21"
      },
      heritage: {
        value: {
          summary: "Nek Chand began the Rock Garden in 1957. Its linked courts contain sculptures and surfaces made with salvaged materials."
        },
        sources: [
          {
            label: "Incredible India · Nek Chand Rock Garden",
            url: "https://www.incredibleindia.gov.in/en/chandigarh/chandigarh/rock-garden"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Chandigarh Tourism groups the Rock Garden, Sukhna Lake and the UNESCO-listed Capitol Complex in its city itinerary."
        },
        sources: [
          {
            label: "Chandigarh Tourism · City itineraries",
            url: "https://chandigarhtourism.gov.in/itineraries"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "Sukhna Lake is a reservoir at the Shivalik foothills near the garden. Treat the shore as a shared habitat and follow posted lake rules."
        },
        sources: [
          {
            label: "Chandigarh Tourism · Sukhna Lake",
            url: "https://chandigarhtourism.gov.in/itineraries"
          },
          {
            label: "Incredible India · Nek Chand Rock Garden",
            url: "https://www.incredibleindia.gov.in/en/chandigarh/chandigarh/rock-garden"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Chandigarh’s food options include Punjabi dishes such as stuffed kulcha with chole. Sector 17 can be paired with a Sector 1 visit rather than relying on food inside the garden."
        },
        sources: [
          {
            label: "Incredible India · Chandigarh food",
            url: "https://www.incredibleindia.gov.in/en/chandigarh/chandigarh/a-gastronomic-journey-through-must-try-local"
          },
          {
            label: "Chandigarh Tourism · City itineraries",
            url: "https://chandigarhtourism.gov.in/itineraries"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    images: [
      "chandigarh-rock-garden-a-bridge-embellished-with-broken-ceramic-tiles-44223568502-87674220"
    ],
    gallery: [
      "chandigarh-rock-garden-rock-garden-chandigarh-40-52611084",
      "chandigarh-rock-garden-sukhna-lake-chandigarh-evening-98017247",
      "chandigarh-rock-garden-01-statues-at-rock-garden-chandigarh-25338584",
      "chandigarh-rock-garden-waterfall-at-rock-garden-49399174"
    ],
    whyVisit: [
      "Near Sukhna Lake, Nek Chand’s Rock Garden condenses the city into an unfamiliar scale. Narrow passages give way to open courts; fragments of ceramic, stone and salvaged material become surfaces, figures and walls. Look first at how the recycled pieces are joined, then at how each opening changes the height and view of the next court.",
      "The garden can anchor a wider visit to Sector 1. Sukhna Lake opens the horizon after the tight courts, while the Capitol Complex offers another approach to arranging concrete and public space. The garden’s steps and small passages also affect how it can be visited, so ask about current access and choose a route that suits your group."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Trace the garden’s sequence of courts",
          body: "Pause where narrow thresholds open into wider courtyards and notice changes in material and scale."
        },
        {
          title: "Look closely at the mosaic",
          body: "Look for ceramic fragments and reused objects from the path without touching the surfaces."
        },
        {
          title: "Compare the garden with Sukhna Lake",
          body: "Use the lake promenade for a broader view of the foothills after the enclosed courts."
        },
        {
          title: "Arrange a separate Capitol Complex visit",
          body: "Use the official entry instructions for the complex; a Rock Garden ticket does not cover it."
        }
      ],
      nearby: [
        {
          id: "sukhna-lake",
          blurb: "Tree-lined Shivalik reservoir walking distance east of the Rock Garden."
        },
        {
          id: "pinjore-gardens",
          blurb: "17th-century terraced Mughal gardens (Yadavindra Gardens) 20 km northeast toward Kalka."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Central Chandigarh",
            body: "Choose a sector with the transport and accessibility you need, then arrange a separate trip to Sector 1."
          }
        ],
        eat: [
          {
            title: "Punjabi lunch in the city",
            body: "Look for stuffed kulcha and chole or a simpler meal in a market sector. Check opening before relying on a specific stop."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Protect the artwork",
          body: "Leave mosaic fragments and figures untouched, and keep narrow exits clear."
        },
        {
          title: "Ask about access",
          body: "The experience includes changes in level. Confirm the route and support available for visitors with limited mobility."
        },
        {
          title: "Keep the lake edge clean",
          body: "Use designated paths, and follow the lakeside notices on boating and wildlife."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Ask Chandigarh Tourism about steps, narrow passages and current accessible routes before booking.",
        ferryRoutes: "Chandigarh Tourism publishes separate seasonal opening hours. Confirm the opening day and ticket availability on its site before visiting.",
        acclimatisation: "Allow a break between the garden and the lake, especially in warm weather."
      }
    },
    nearby: [
      "sukhna-lake",
      "pinjore-gardens"
    ]
  },
  {
    id: 'diu',
    status: 'draft',
    tier: 'standard',
    title: 'Diu',
    name: 'Diu',
    state: 'dadra-and-nagar-haveli-and-daman-and-diu',
    region: 'West',
    treasures: ['places', 'culture'],
    treasureTags: ['places', 'culture'],
    moods: ['Coast', 'Heritage', 'Offbeat'],
    tagline: 'Arabian Sea sea-walls, hollowed limestone caves, and palm-lined island lanes.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '2 to 3 days',
      bestSeason: 'October to February',
      nearestAirport: 'Diu Airport (DIU) / Rajkot (HSR)',
      nearestRailway: 'Veraval (VRL) / Delvada (DVA)',
      languages: ['Gujarati', 'Hindi', 'English'],
      budget: { budget: '1300', mid: '2900', comfort: '6500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to February brings dry coastal breezes and mild days (15°C to 30°C) suited to walking Diu Fort’s sea ramparts and exploring Naida Caves. March to May turns hot and humid, while June to September brings Arabian Sea monsoons and suspended water sports.',
          months: [10, 11, 12, 1, 2],
        },
        sources: [
          { label: 'Diu District Administration', url: 'https://diu.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Diu Airport (DIU)',
          iata: 'DIU',
          city: 'Diu',
          summary: 'Located near Nagoa Beach with regional flights connecting to Mumbai/Ahmedabad depending on schedule; Rajkot (HSR, ~220 km) and Ahmedabad (AMD, ~365 km) serve as larger flight alternatives.',
        },
        sources: [
          { label: 'Diu District Administration', url: 'https://diu.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Veraval Junction (VRL) / Delvada (DVA)',
          summary: 'Veraval Junction (~90 km west) is the most practical major broad-gauge railhead with express links to Ahmedabad, Rajkot, and Mumbai. Delvada (~8 km north on the mainland) handles limited regional trains.',
        },
        sources: [
          { label: 'Diu District Administration', url: 'https://diu.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'Linked to Gujarat’s Saurashtra coast via road bridges from Una (~12 km) and Veraval (~90 km). Renting bicycles or scooters is the easiest way to tour the 13 km island.',
        },
        sources: [
          { label: 'Diu District Administration', url: 'https://diu.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'No travel permits are required. Diu Fort, St. Paul’s Church, and Naida Caves are open to visitors daily without special clearances.',
        },
        sources: [
          { label: 'Diu District Administration', url: 'https://diu.gov.in/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['dadra-and-nagar-haveli-and-daman-and-diu-diu-diu-img-122681691'],
    gallery: [
      'dadra-and-nagar-haveli-and-daman-and-diu-diu-naida-caves-l-diu-60529821',
      'dadra-and-nagar-haveli-and-daman-and-diu-diu-st-paul-church-diu-001-81967588',
    ],
    whyVisit: [
      'A tiny tidal island tucked off Gujarat’s Saurashtra coast, Diu pairs pastel Gujarati courtyard streets with four centuries of maritime Portuguese stone architecture. Walk the sea-facing cannon bastions of 16th-century Diu Fort, descend into sunlit shafts inside the quarried Naida Caves, and watch fishing trawlers slip past St. Paul’s Church at dusk.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk the sea ramparts of Diu Fort', body: 'Explore the 1535 coastal citadel, lighthouse views, and Panikotha sea fort across the channel.' },
        { title: 'Descend into the Naida Caves', body: 'Follow sunbeams through interconnected limestone quarry chambers just outside the old town wall.' },
        { title: 'Visit St. Paul’s Church & Diu Museum', body: 'See ornate whitewashed Baroque woodwork and carved stone relics inside St. Thomas Church.' },
      ],
      nearby: [
        { id: 'somnath', blurb: 'Historic coastal Jyotirlinga temple at Prabhas Patan near Veraval, ~85 km west.' },
        { id: 'gir-national-park', blurb: 'Only wild habitat of the Asiatic lion at Sasan Gir, ~95 km northwest.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Nagoa Beach & Old Diu town', body: 'Stay along calm palm-fringed Nagoa or inside heritage guesthouses in Diu town.' }],
        eat: [{ title: 'Fresh Saurashtra seafood & coastal curries', body: 'Enjoy grilled pomfret, prawn curry, and Gujarati thalis along the harbourfront.' }],
      },
      travellerNotes: [
        { title: 'Visit Naida Caves in late morning', body: 'Overhead light shafts look sharpest between 10:00 AM and noon before afternoon shadows deepen.' },
      ],
    },
    nearby: ['somnath', 'gir-national-park'],
  },
  {
    id: "old-delhi",
    status: "published",
    tier: "standard",
    title: "Old Delhi",
    name: "Old Delhi",
    state: "delhi",
    region: "North",
    treasures: [
      "culture",
      "food",
      "stories"
    ],
    treasureTags: [
      "culture",
      "food",
      "stories"
    ],
    moods: [
      "Heritage",
      "Markets",
      "Cuisine"
    ],
    tagline: "Red sandstone ramparts, spice-laden lanes, and living kitchens of Shahjahanabad.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "1 to 2 days",
      bestSeason: "October to March",
      nearestAirport: "Indira Gandhi International Airport (DEL)",
      nearestRailway: "Old Delhi Junction (DLI) / New Delhi (NDLS)",
      languages: [
        "Hindi",
        "Urdu",
        "Punjabi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings cool, walkable days across exposed Mughal courtyards and the lanes of Chandni Chowk, though late autumn and winter mornings can experience heavy haze and cold fog. April to June brings intense daytime heat.",
          months: [
            10,
            11,
            12,
            1,
            2,
            3
          ]
        },
        sources: [
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          },
          {
            label: "UNESCO · Red Fort Complex",
            url: "https://whc.unesco.org/en/list/231/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Indira Gandhi International Airport",
          iata: "DEL",
          city: "New Delhi",
          summary: "Linked via the Delhi Metro Airport Express Line to New Delhi, connecting onward via Yellow Line (Chandni Chowk, Chawri Bazar) and Violet Line (Lal Qila, Jama Masjid)."
        },
        sources: [
          {
            label: "Delhi Metro Rail Corporation",
            url: "https://www.delhimetrorail.com/"
          },
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Old Delhi Junction (DLI) / New Delhi (NDLS)",
          summary: "Old Delhi Junction borders Chandni Chowk directly; New Delhi station lies ~3 km south and handles major national rail corridors."
        },
        sources: [
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Inside the walled city, pedestrian density and handcarts make rail transit faster than cabs. Use Delhi Metro stations at Lal Qila, Jama Masjid, Chandni Chowk, or Chawri Bazar, then continue on foot or by licensed cycle-rickshaw."
        },
        sources: [
          {
            label: "Delhi Metro Rail Corporation",
            url: "https://www.delhimetrorail.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Check current Archaeological Survey of India (ASI) opening days and online ticketing for the Red Fort Complex before visiting; Jama Masjid welcomes visitors outside scheduled prayer hours with modest dress."
        },
        sources: [
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          },
          {
            label: "UNESCO · Red Fort Complex",
            url: "https://whc.unesco.org/en/list/231/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Founded in the 17th century by Emperor Shah Jahan, the walled capital of Shahjahanabad aligns the Red Fort Complex (UNESCO #231), Jama Masjid, and the central commercial spine of Chandni Chowk along one historic axial plan."
        },
        sources: [
          {
            label: "UNESCO · Red Fort Complex",
            url: "https://whc.unesco.org/en/list/231/"
          },
          {
            label: "Ministry of Culture · Red Fort",
            url: "https://www.asi.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Old Delhi’s bazaars preserve distinct guild neighborhoods—wholesale spices at Khari Baoli, silver and borders at Kinari Bazaar, and devotional sites spanning mosques, gurudwaras, Jain temples, and churches along one continuous avenue."
        },
        sources: [
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Seasonal air quality drops noticeably in late autumn and winter; check daily official air-quality bulletins before scheduling long outdoor walks, and carry reusable water bottles to minimize street-side plastic waste."
        },
        sources: [
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Shahjahanabad’s living culinary heritage spans Mughlai slow-cooked stews and kebabs around Matia Mahal, vegetarian kachoris and jalebis along Chandni Chowk, and seasonal winter desserts prepared early in the morning."
        },
        sources: [
          {
            label: "Incredible India · Delhi",
            url: "https://www.incredibleindia.gov.in/en/delhi/delhi"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "delhi-old-delhi-20191203-naubat-khana-red-fort-delhi-0456-6348-dxo-85834631"
    ],
    gallery: [
      "delhi-old-delhi-20191203-jama-masjid-delhi-0707-6468-dxo-86924108",
      "delhi-old-delhi-20191203-moti-masjid-red-fort-delhi-0502-6354-dxo-86332930",
      "delhi-old-delhi-20191203-diwan-i-khas-red-fort-delhi-0506-6365-dxo-86572950",
      "delhi-old-delhi-shop-selling-spices-at-khari-baoli-old-delhi-16471940"
    ],
    whyVisit: [
      "Laid out by Emperor Shah Jahan in the seventeenth century as the walled capital of Shahjahanabad, Old Delhi reads like a cross-section of urban history still in daily use. From the ceremonial sandstone gates and pietra dura marble halls of the Red Fort, the eye follows a straight commercial spine past Jama Masjid’s elevated courtyard into neighborhoods still organized by craft, grain, and spice.",
      "Away from the monument lawns, Old Delhi rewards slow walking and quiet curiosity. In Khari Baoli, open sacks of cardamom, chillies, and dried fruit spill into sunlit arcades while handcarts move past centuries-old shrines and courtyards. Treat mosques, temples, and gurudwaras as active places of worship, keep lanes clear for working traders, and start early before midday crowds and traffic tighten the grid."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk the pavilions of the Red Fort (Lal Qila)",
          body: "Enter through Lahori Gate to read the sequence from the vaulted market arcade to Diwan-i-Aam, the inlaid piers of Diwan-i-Khas, and the compact marble Moti Masjid."
        },
        {
          title: "Read the courtyard scale of Jama Masjid",
          body: "Cross the elevated sandstone terrace outside prayer times to take in the striped marble domes, open courtyard, and surrounding rooftops of the walled city."
        },
        {
          title: "Step into Khari Baoli wholesale spice market",
          body: "Arrive in the morning to watch sacks of whole spices, nuts, and dried tea move through one of South Asia’s oldest active spice lanes."
        },
        {
          title: "Trace Chandni Chowk’s shared sacred avenue",
          body: "Follow the pedestrian promenade linking Jain shrines, Sis Ganj Sahib, historic churches, and merchant havelis along Shah Jahan’s original axis."
        },
        {
          title: "Sample breakfast and evening dishes in working lanes",
          body: "Join a local walk or choose busy neighborhood kitchens serving nihari, stuffed parathas, kachoris, and crisp jalebi."
        }
      ],
      nearby: [
        {
          id: "humayuns-tomb",
          blurb: "Sixteenth-century Mughal charbagh garden tomb in Nizamuddin East."
        },
        {
          id: "qutb-minar",
          blurb: "Early Delhi Sultanate sandstone tower complex in Mehrauli."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Restored havelis & nearby central stays",
            body: "Choose between heritage courtyard guesthouses inside the walled city—confirming luggage access through narrow lanes—or quieter stays a short Metro ride south in Civil Lines or Connaught Place."
          }
        ],
        eat: [
          {
            title: "Neighborhood kitchens of Shahjahanabad",
            body: "Follow local meal rhythms: early morning breads and sweet jalebi along Chandni Chowk, midday thalis in narrow side streets, and charcoal kebabs around Jama Masjid after dusk."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Check live monument days & prayer breaks",
          body: "Confirm current ASI opening days and online tickets for Red Fort before traveling. Jama Masjid restricts tourist entry during daily prayer hours and Friday congregational prayers; dress modestly and leave footwear at attended counters."
        },
        {
          title: "Watch winter air quality & lane etiquette",
          body: "Late autumn and winter bring cold mornings and haze; check air-quality advisories before long walks. Step aside for loaded handcarts and ask consent before photographing merchants or worshippers."
        },
        {
          title: "Keep transit light inside the walled city",
          body: "Travel by Metro rather than car, wear closed comfortable shoes for uneven stone steps and market lanes, and carry small cash notes for refreshments and rickshaws."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Use Delhi Metro (Yellow Line: Chandni Chowk, Chawri Bazar; Violet Line: Lal Qila, Jama Masjid) to bypass surface congestion; inside the lanes, walk or hire cycle-rickshaws.",
        ferryRoutes: "Regional rail and Airport Express links converge cleanly at New Delhi (NDLS) and Old Delhi Junction (DLI). Check live platform and Metro feeder notices on arrival.",
        acclimatisation: "Pair unshaded morning monument visits with afternoon pauses indoors. Red Fort and Jama Masjid involve stone steps and broad courtyards; check accessibility notices individually."
      }
    },
    nearby: [
      "humayuns-tomb",
      "qutb-minar"
    ]
  },
  {
    id: "srinagar",
    status: "published",
    tier: "standard",
    title: "Srinagar",
    name: "Srinagar",
    state: "jammu-and-kashmir",
    region: "North",
    treasures: [
      "places",
      "nature",
      "culture"
    ],
    treasureTags: [
      "places",
      "nature",
      "culture"
    ],
    moods: [
      "Lakes",
      "Mountains",
      "Heritage"
    ],
    tagline: "Willow-fringed lakes, wooden shikaras, and terraced Mughal gardens.",
    lastVerified: "2026-12-21",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "April to October (autumn Chinars Sep–Nov)",
      nearestAirport: "Sheikh ul-Alam International Airport (SXR)",
      nearestRailway: "Srinagar railway station",
      languages: [
        "Kashmiri",
        "Urdu",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "Spring flowers and autumn chinar colour offer distinct views of the city. Winter can bring snow and transport disruptions. The seasonal description does not override government travel advice.",
          months: [
            4,
            5,
            6,
            7,
            8,
            9,
            10
          ]
        },
        sources: [
          {
            label: "Jammu & Kashmir Tourism",
            url: "https://jktourism.jk.gov.in/"
          },
          {
            label: "Srinagar District Administration",
            url: "https://srinagar.nic.in/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      nearestAirport: {
        value: {
          name: "Sheikh ul-Alam International Airport",
          iata: "SXR",
          city: "Srinagar",
          summary: "Verify current flights with the airline and confirm onward ground transport before booking."
        },
        sources: [
          {
            label: "Srinagar District Administration",
            url: "https://srinagar.nic.in/"
          }
        ],
        lastVerified: "2026-12-08"
      },
      nearestRailway: {
        value: {
          station: "Srinagar railway station",
          summary: "The district describes the rail corridor via Katra, Banihal and Qazigund to Srinagar. Check live train bookings and applicable government travel advice."
        },
        sources: [
          {
            label: "Srinagar district · How to reach",
            url: "https://srinagar.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      roads: {
        value: {
          summary: "NH 44 is the Jammu approach. Check current highway traffic orders and security advisories before any road journey. A seasonal pattern does not establish whether an individual route is open."
        },
        sources: [
          {
            label: "Jammu & Kashmir Tourism",
            url: "https://jktourism.jk.gov.in/"
          },
          {
            label: "UK FCDO · India regional risks",
            url: "https://www.gov.uk/foreign-travel-advice/india/regional-risks"
          }
        ],
        lastVerified: "2026-12-21"
      },
      permits: {
        value: {
          summary: "Travel advice checked 21 December 2026. The UK, Canada and Australia advise against travel to Srinagar or the wider Jammu and Kashmir area. Follow the advice for your nationality and check current local orders before considering travel."
        },
        sources: [
          {
            label: "UK FCDO · India regional risks",
            url: "https://www.gov.uk/foreign-travel-advice/india/regional-risks"
          },
          {
            label: "Government of Canada · India travel advice",
            url: "https://travel.gc.ca/destinations/india"
          },
          {
            label: "Australian Government · India travel advice",
            url: "https://www.smartraveller.gov.au/destinations/asia/india"
          }
        ],
        lastVerified: "2026-12-21"
      },
      altitude: {
        value: {
          base: {
            label: "Srinagar / Dal Lake",
            elevation: "1,585 m"
          },
          highPoint: {
            label: "Pari Mahal / Zabarwan foothills",
            elevation: "1,700 m"
          },
          advice: "Srinagar sits comfortably at 1,585 m (5,200 ft), requiring no special acclimatisation, though day trips to Gulmarg (2,650 m) or Sonamarg (2,800 m) bring crisp mountain air and rapid weather shifts."
        },
        sources: [
          {
            label: "Srinagar District Administration",
            url: "https://srinagar.nic.in/"
          }
        ],
        lastVerified: "2026-12-08"
      },
      heritage: {
        value: {
          summary: "Mughal-period Nishat and Shalimar are terraced gardens on the Dal lakeshore. Old Srinagar’s Jamia Masjid is noted for its timber architecture, and Hazratbal is a lakeside shrine."
        },
        sources: [
          {
            label: "Srinagar district · Dal Lake",
            url: "https://srinagar.nic.in/tourist-place/dal-lake/"
          },
          {
            label: "Incredible India · Srinagar",
            url: "https://www.incredibleindia.gov.in/en/jammu-and-kashmir/srinagar"
          },
          {
            label: "Srinagar district · Dargah Hazratbal",
            url: "https://srinagar.nic.in/media-gallery/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      culture: {
        value: {
          summary: "Srinagar’s markets and workshops sell Kashmiri handicrafts including pashmina. Ask sellers about fibre and provenance when buying textiles."
        },
        sources: [
          {
            label: "Incredible India · Srinagar",
            url: "https://www.incredibleindia.gov.in/en/jammu-and-kashmir/srinagar"
          }
        ],
        lastVerified: "2026-12-21"
      },
      ecology: {
        value: {
          summary: "Dal Lake contains floating gardens and supports boat-based livelihoods. Keep litter and wastewater out of the lake and use landing points approved locally."
        },
        sources: [
          {
            label: "Srinagar district · Dal Lake",
            url: "https://srinagar.nic.in/tourist-place/dal-lake/"
          }
        ],
        lastVerified: "2026-12-21"
      },
      cuisine: {
        value: {
          summary: "Kashmiri wazwan is a multi-course culinary tradition; restaurants may offer individual dishes rather than the complete ceremonial meal."
        },
        sources: [
          {
            label: "Incredible India · Srinagar",
            url: "https://www.incredibleindia.gov.in/en/jammu-and-kashmir/srinagar"
          }
        ],
        lastVerified: "2026-12-21"
      }
    },
    images: [
      "jammu-and-kashmir-srinagar-empty-shikara-on-dal-lake-srinagar-india-2013-08-23-flickr-9967093983-40012517"
    ],
    gallery: [
      "jammu-and-kashmir-srinagar-india-srinagar-023-nishat-bagh-mughal-gardens-8846653",
      "jammu-and-kashmir-srinagar-shalimar-bagh-srinagar-49471089",
      "jammu-and-kashmir-srinagar-hazratbal-shrine-4652248",
      "jammu-and-kashmir-srinagar-zero-bridge-in-srinagar-on-river-jhelum-145675114"
    ],
    whyVisit: [
      "Dal Lake places water at the centre of Srinagar’s everyday geography. Shikaras sit low on the water beside houseboats and planted plots. From the eastern shore, the formal terraces of Nishat and Shalimar frame the lake against the Zabarwan hills. These Mughal gardens and the working lake reveal different histories of how the city has shaped its waterside.",
      "The old city extends the story inland. Jamia Masjid anchors streets of workshops and markets where textile, wood and paper crafts remain visible in everyday trade. Approach shrines as places of worship, ask before photographing artisans, and treat the valley’s landscape and food as parts of a living city. Check official security advice before making any travel plans."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Read the lake from the shore",
          body: "Compare a public lakeside view with the stepped garden terraces. Check current entry, opening and access information before setting out."
        },
        {
          title: "Compare Nishat and Shalimar",
          body: "Notice how terraces, channels and chinar shade organise the garden walk. Let the grounds’ open sections determine your route."
        },
        {
          title: "Take in old-city architecture",
          body: "At Jamia Masjid, look for the timber structure and courtyard from areas open to visitors. Observe local guidance around worship."
        },
        {
          title: "Learn how pashmina is made",
          body: "Where invited, ask a cooperative or workshop about preparation, weaving and fibre verification. Obtain consent before taking photographs."
        },
        {
          title: "Look for the lakeside setting of Hazratbal",
          body: "The white dome and minaret are landmarks near Dal Lake. Observe the site’s current visitor instructions and give worshippers space."
        }
      ],
      nearby: [
        {
          id: "gulmarg",
          blurb: "High alpine meadow and gondola ridge at 2,650 m, ~50 km west."
        },
        {
          id: "pahalgam",
          blurb: "Lidder river valley and pine trails at 2,740 m, ~90 km southeast."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Lakeshore or city stays",
            body: "Compare road access with boat-dependent accommodation. Confirm transfers, heating in cold weather and wastewater arrangements before booking."
          }
        ],
        eat: [
          {
            title: "Kashmiri kitchen",
            body: "Ask which dishes are prepared that day. A single dish such as rogan josh should not be presented as the full wazwan meal."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Follow current government travel advice",
          body: "Travel advice checked 21 December 2026. The UK, Canada and Australia advise against travel to Srinagar or the wider Jammu and Kashmir area. Follow the advice for your nationality and check current local orders before considering travel."
        },
        {
          title: "Respect prayer and work",
          body: "Keep passageways clear, ask permission for photographs and favour transparent sourcing when buying craft."
        },
        {
          title: "Protect the lake",
          body: "Carry out litter and ask operators how they handle wastewater."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Confirm the landing point, step-free access and boat arrangements with your accommodation. Avoid boats operating against posted notices.",
        ferryRoutes: "Check official traffic and government security advice before committing to road, rail or onward valley travel.",
        acclimatisation: "Allow flexibility for weather and local closures. Confirm venue admission and accessibility individually."
      }
    },
    nearby: [
      "gulmarg",
      "pahalgam"
    ]
  },
  {
    id: 'agatti-island',
    status: 'draft',
    tier: 'standard',
    title: 'Agatti Island',
    name: 'Agatti Island',
    state: 'lakshadweep',
    region: 'Islands',
    treasures: ['nature', 'places'],
    treasureTags: ['nature', 'places'],
    moods: ['Coast', 'Islands', 'Offbeat'],
    tagline: 'A slender coral atoll ringed by luminous turquoise Lakshadweep lagoons.',
    lastVerified: '2026-12-08',
    quickFacts: {
      idealDuration: '3 to 4 days',
      bestSeason: 'October to March (clear seas to mid-May)',
      nearestAirport: 'Agatti Airport (AGX)',
      nearestRailway: 'Ernakulam / Kochi (via COK flights)',
      languages: ['Malayalam (Jaseri)', 'English', 'Hindi'],
      budget: { budget: '2500', mid: '5500', comfort: '11000' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'October to March is the prime season, offering calm turquoise lagoons, 24°C to 31°C breezes, and full scuba, kayaking, and reef boat operations. April to mid-May stays clear and warm before late-May to September monsoon swells suspend water sports and boat transfers.',
          months: [10, 11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Lakshadweep Tourism (SPORTS)', url: 'https://lakshadweeptourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestAirport: {
        value: {
          name: 'Agatti Airport',
          iata: 'AGX',
          city: 'Agatti Island',
          summary: 'Lakshadweep’s sole civil airport sits right on the southern tip of Agatti, connected by ~90-minute commercial flights from Cochin International Airport (COK) in Kochi.',
        },
        sources: [
          { label: 'Lakshadweep Tourism (SPORTS)', url: 'https://lakshadweeptourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      nearestRailway: {
        value: {
          station: 'Ernakulam Junction / Town (ERS / ERN) via Kochi',
          summary: 'Lakshadweep has no railway; mainland rail travellers disembark at Ernakulam/Kochi in Kerala before taking flights from COK or passenger vessels from Kochi Port.',
        },
        sources: [
          { label: 'Lakshadweep Tourism (SPORTS)', url: 'https://lakshadweeptourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      roads: {
        value: {
          summary: 'A single palm-lined 8 km island road runs the length of Agatti; bicycles, auto-rickshaws, and resort jeeps connect the jetty, town, and lagoon beaches, while boats link Bangaram and Thinnakara.',
        },
        sources: [
          { label: 'Lakshadweep Tourism (SPORTS)', url: 'https://lakshadweeptourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
      permits: {
        value: {
          summary: 'Every non-native visitor (including Indian citizens) MUST obtain an official Lakshadweep Entry Permit (ePermit) online at lak.e-permit.utl.gov.in before travel; airlines deny boarding at Kochi without an approved permit. Apply at least 14 days ahead, list every island to be visited (Agatti, Bangaram, Thinnakara), and wait for ePermit approval before booking non-refundable tickets.',
        },
        sources: [
          { label: 'Lakshadweep ePermit Official Portal', url: 'https://lak.e-permit.utl.gov.in/' },
          { label: 'Lakshadweep Tourism (SPORTS)', url: 'https://lakshadweeptourism.com/' },
        ],
        lastVerified: '2026-12-08',
      },
    },
    images: ['lakshadweep-agatti-island-lakshadweep-agatti-islands-59924868'],
    gallery: [
      'lakshadweep-agatti-island-anthan-beach-in-agatti-130102807',
      'lakshadweep-agatti-island-bangaram-island-lakshadweep-20160325-dsc1780-60464005',
    ],
    whyVisit: [
      'A slender 8-kilometre ribbon of white coral sand framed by coconut palms and a shallow, neon-turquoise lagoon, Agatti is the air gateway to India’s Lakshadweep coral archipelago. Spend quiet days snorkelling over sea-grass beds with green turtles, kayaking across glass-calm reef flats, and taking wooden-boat excursions to uninhabited sandbars at Bangaram and Thinnakara.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Snorkel & dive the Agatti coral lagoon', body: 'Glide over shallow coral gardens and turtle habitats in crystal-clear sheltered water.' },
        { title: 'Day boat to Bangaram & Thinnakara sandbars', body: 'Cross the turquoise channel by boat to uninhabited atoll sandbanks (ensure islands are named on your ePermit).' },
        { title: 'Cycle the palm-lined island road at dusk', body: 'Ride quietly from the airstrip tip toward the northern lagoon jetty as fishing boats return.' },
      ],
      nearby: [
        { id: 'bangaram', blurb: 'Uninhabited teardrop coral island 45 minutes north across the lagoon by boat.' },
      ],
      stayAndEat: {
        stay: [{ title: 'Agatti Island Beach Resort & homestays', body: 'Book registered beach cottages or SPORTS-approved packages well ahead of winter.' }],
        eat: [{ title: 'Fresh lagoon tuna & coconut-milk curries', body: 'Enjoy grilled tuna, Malabar-style fish curry, and tender coconut water.' }],
      },
      travellerNotes: [
        { title: 'Carry approved ePermit printout before COK check-in', body: 'Keep printed and digital copies of your ePermit and ID ready at Cochin Airport boarding.' },
      ],
    },
    nearby: ['bangaram'],
  },
  {
    id: 'puducherry',
    status: 'published',
    tier: 'standard',
    title: 'Puducherry',
    altName: 'Pondicherry',
    name: 'Puducherry',
    state: 'puducherry',
    region: 'South',
    treasures: ['culture', 'food', 'places'],
    treasureTags: ['culture', 'food', 'places'],
    moods: ['Coast', 'Heritage', 'Food'],
    tagline: 'Ochre White Town lanes, stone promenade surf, and Franco-Tamil craft.',
    lastVerified: '2026-12-16',
    quickFacts: {
      idealDuration: '2 to 4 days',
      bestSeason: 'November to March',
      nearestAirport: 'Puducherry (PNY) / Chennai (MAA)',
      nearestRailway: 'Puducherry (PDY) / Villupuram (VM)',
      languages: ['Tamil', 'French', 'English', 'Telugu'],
      budget: { budget: '1400', mid: '3200', comfort: '7500' },
    },
    facts: {
      bestSeason: {
        value: {
          summary: 'November to March delivers bright Coromandel mornings and cool sea breezes (20°C to 30°C) ideal for walking Promenade Beach and cycling White Town. Note northeast monsoon downpours peak across October and November; April to June turns hot and humid.',
          months: [11, 12, 1, 2, 3],
        },
        sources: [
          { label: 'Government of Puducherry · Tourism', url: 'https://py.gov.in/' },
          { label: 'Puducherry Tourism Official Portal', url: 'https://pondytourism.py.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestAirport: {
        value: {
          name: 'Puducherry Airport',
          iata: 'PNY',
          city: 'Lawspet, Puducherry',
          alternative: { name: 'Chennai International Airport', iata: 'MAA' },
          summary: 'Puducherry Airport at Lawspet (~6 km from White Town) serves Puducherry. Chennai International Airport (MAA) is another option. Verify flights and allow for onward road travel.',
        },
        sources: [
          { label: 'Government of Puducherry · About Puducherry', url: 'https://py.gov.in/about-puducherry' },
          { label: 'Puducherry Tourism Official Portal', url: 'https://pondytourism.py.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
      nearestRailway: {
        value: {
          station: 'Puducherry (PDY) / Villupuram Junction (VM)',
          summary: 'Puducherry has a railway terminus. Check your date and whether the itinerary requires a change at Villupuram.',
        },
        sources: [
          { label: 'Puducherry Tourism Official Portal', url: 'https://pondytourism.py.gov.in/' },
          { label: 'Government of Puducherry · History and Port', url: 'https://py.gov.in/history' },
        ],
        lastVerified: '2026-12-21',
      },
      roads: {
        value: {
          summary: 'Check current coach departures and pickup points before travelling between Chennai and Puducherry.',
        },
        sources: [
          { label: 'Government of Puducherry · Tourism', url: 'https://py.gov.in/' },
          { label: 'Puducherry Tourism Official Portal', url: 'https://pondytourism.py.gov.in/' },
        ],
        lastVerified: '2026-12-21',
      },
      permits: {
        value: {
          summary: 'Auroville offers free Viewing Point passes through its Visitors Centre. Follow the separate advance booking instructions for the Inner Chamber and check the Ashram’s own visitor guidance before visiting.',
        },
        note: 'Book Matrimandir chamber access several days ahead on the official Auroville portal (closed Tuesdays).',
        sources: [
          { label: 'Auroville visitor guidance', url: 'https://auroville.org/page/visiting-the-matrimandir' },
          { label: 'Auroville Matrimandir Access Portal', url: 'https://mmaccess.auroville.org.in/' },
          { label: 'Auroville Official Portal', url: 'https://www.auroville.org/' },
        ],
        lastVerified: '2026-12-21',
      },
      heritage: {
        value: {
          summary: 'Excavations south of the Ariyankuppam River at Arikamedu reveal Roman amphorae, glass beads, and Sangam maritime port structures over 2,000 years old, centuries prior to the 18th-century canal-divided White and Tamil Quarters and the 1 November 1954 de facto transfer of French establishments to India.',
        },
        sources: [
          { label: 'Puducherry Gazetteer · The Transition Period (1954–1963)', url: 'https://statistics.py.gov.in/sites/default/files/x-the-period-of-transition-1954-1963.pdf' },
          { label: 'Ministry of Tourism · Arikamedu Archaeological Site', url: 'https://www.incredibleindia.gov.in/en/puducherry/puducherry/arikamedu' },
        ],
        lastVerified: '2026-12-16',
      },
      culture: {
        value: {
          summary: 'Divided historically by the Grand Canal between coastal French-plan avenues (Rue Dumas, Rue Romain Rolland, Sri Aurobindo Ashram founded in 1926) and Tamil Courtyard Quarters anchored by Sri Manakula Vinayagar Temple, Goubert Market, and Villianur GI-tagged terracotta kilns.',
        },
        sources: [
          { label: 'Government of Puducherry · History', url: 'https://py.gov.in/history' },
          { label: 'Intellectual Property India · Villianur Terracotta Works (GI 201)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/201' },
        ],
        lastVerified: '2026-12-16',
      },
      ecology: {
        value: {
          summary: 'Ten kilometres west of town across the Puducherry–Tamil Nadu boundary, Oussudu Wildlife Sanctuary conserves shallow freshwater reed beds and migratory bird wintering habitat assessed regularly by the Wildlife Institute of India.',
        },
        sources: [
          { label: 'Wildlife Institute of India · Oussudu Sanctuary MEE Report', url: 'https://v1.wii.gov.in/images/images/documents/mee/MEE%20REPORT_compressed.pdf#page=316' },
        ],
        lastVerified: '2026-12-16',
      },
      cuisine: {
        value: {
          summary: 'Creole-Franco-Tamil culinary craft blends French boulangeries and seafood bouillabaisse with Tamil coastal curries (meen assad fish stew, coriander-infused prawn masala, crisp appams, and strong brass-davara filter coffee).',
        },
        sources: [
          { label: 'Puducherry Tourism Official Portal', url: 'https://pondytourism.py.gov.in/' },
        ],
        lastVerified: '2026-12-16',
      },
    },
    images: ['puducherry-puducherry-dumas-street-5966193'],
    gallery: [
      'puducherry-french-quarter-in-pondicherry-1-36804239394-69739888',
      'puducherry-pondicherry-puducherry-india-122727335',
      'puducherry-basilica-of-the-sacred-heart-of-jesus-pondicherry-1907-3-36804518614-69739984',
      'puducherry-matrimandir-auroville-03-113888664',
    ],
    whyVisit: [
      'Facing the Bay of Bengal across a 1.5-kilometre granite boulder seawall, Puducherry holds two thousand years of Indian Ocean crossroads inside an unhurried coastal grid. South along the Ariyankuppam River mouth, excavations at Arikamedu uncovered Indo-Roman port warehouses, terracotta lamps, and bead workshops predating Europe’s colonial arrival; centuries later, orthogonal streets beside the Grand Canal split sunlit mustard-ochre villas and French bougainvillea courtyards in White Town from bustling Tamil pillared houses and temple gopurams in the Heritage Quarter.',
      'Beyond architecture, the union territory capital moves seamlessly between shore and atelier. Wake early to watch Bay of Bengal swells crash across Promenade rocks near Bharathi Park’s white Aayi Mandapam, examine excavated Arikamedu artifacts inside the Puducherry Museum, spend a morning amidst the silent red-earth trees and ceramic workshops around Auroville’s Matrimandir, or cycle westward to bird-filled reed flats at Oussudu Lake and Villianur’s traditional terracotta potters.',
    ],
    editorial: {
      thingsToDo: [
        { title: 'Walk Promenade Beach & Bharathi Park at sunrise', body: 'Stroll Goubert Avenue along boulder-lined surf past the Gandhi Memorial, Old Lighthouse, and Aayi Mandapam before equatorial sun climbs.' },
        { title: 'Cycle the lanes of White Town & Tamil Heritage Town', body: 'Notice how Rue Dumas ochre colonnades contrast right across the canal with shaded thinnai verandahs, Goubert Market spice stalls, and temple shrines.' },
        { title: 'Pair Puducherry Museum with Arikamedu excavations', body: 'Inspect Roman amphora fragments and Sangam-era stone beads retrieved from Arikamedu before visiting the serene riverside brick ruins south of town.' },
        { title: 'Spend a morning in Auroville & Matrimandir gardens', body: 'Walk the Visitor Centre pathways, explore sustainable stoneware pottery and handmade paper studios, and observe the golden meditation sphere.' },
        { title: 'Birdwatch early at Oussudu Lake or Villianur kilns', body: 'Head out at dawn to Oussudu freshwater reeds for migratory waterbirds, stopping in Villianur to watch potters shape GI-tagged terracotta vessels.' },
      ],
      nearby: [
        { id: 'auroville', blurb: 'Reforested township 12 km north home to the Matrimandir, organic bakeries, and acoustic sound-pottery studios.' },
        { id: 'arikamedu', blurb: '2,000-year-old Indo-Roman river port ruins beside Ariyankuppam coconut groves 7 km south of White Town.' },
        { id: 'oussudu-lake', blurb: 'Transboundary freshwater bird sanctuary sharing reed beds between Puducherry and Tamil Nadu 10 km west.' },
      ],
      practicalGuide: {
        houseboatAccess: 'Renting bicycles, e-bikes, or taking short walking loops covers White Town and the Heritage Quarter comfortably; hire an auto or cab for Auroville, Oussudu, and Arikamedu.',
        ferryRoutes: 'Check current coach departures and pickup points before travelling between Chennai and Puducherry.',
        acclimatisation: 'Recommended pace: Spend 3 days so one morning covers White Town/Arikamedu museum heritage, one focuses north on Auroville, and evenings stay unhurried along the car-free Promenade.',
      },
      stayAndEat: {
        stay: [
          { title: 'White Town courtyard villas', body: 'Restored limestone and laterite mansions shaded by bougainvillea offering high-timber ceilings steps from Goubert Avenue surf.' },
          { title: 'Heritage Town & Auroville forest stays', body: 'Intimate Tamil veranda guesthouses or earthen forest cottages tucked inside serene Auroville greenbelts north of town.' },
        ],
        eat: [
          { title: 'Creole seafood & Prawn Assad', body: 'Local Bay of Bengal catch simmered in shallots, curry leaf, clove-cinnamon masala, and coconut milk at generations-old Franco-Tamil kitchens.' },
          { title: 'Morning Boulangeries & Filter Coffee', body: 'Flaky wood-fired croissants, sourdough loaves, and crisp brioche alongside steaming brass-tumbler South Indian filter kaapi.' },
          { title: 'Tamil dosas, parotta & evening beach sundal', body: 'Crisp ghee roast dosas in Mission Street mess halls followed by steamed lemon-and-coconut chick-pea sundal along the evening Promenade walk.' },
        ],
      },
      travellerNotes: [
        { title: 'Reserve Matrimandir access well ahead', body: 'Check the official instructions for the Viewing Point and book Inner Chamber access separately.' },
        { title: 'Respect the Ashram and residential streets', body: 'Check the Ashram’s published visiting hours and admission guidance, keep voices low, and ask before photographing private residences.' },
        { title: 'Protect the shore and Oussudu wetlands', body: 'Stay on the public promenade and follow posted coastal notices. Keep to designated paths around the wetland and carry litter out.' },
      ],
    },
    nearby: ['auroville', 'arikamedu', 'oussudu-lake'],
  },
);
export function getDestination(id: string) { return destinations.find((destination) => destination.id === id); }
export function getPublishedDestinations(): Destination[] { return destinations.filter((d) => d.status === 'published'); }
export function getVisibleDestinations(): Destination[] { return process.env.NODE_ENV === 'production' ? destinations.filter((d) => d.status === 'published') : destinations; }
