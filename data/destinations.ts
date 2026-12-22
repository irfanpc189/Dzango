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
  nearestAirport:{value:{name:'Kushok Bakula Rimpochee Airport',city:'Leh',iata:'IXL'},sources:[{label:'Airports Authority of India - Leh Airport',url:'https://aai.aero.in/en/airports/leh'},{label:'Leh District Administration - How to Reach',url:'https://leh.nic.in/tourism/how-to-reach/'}],lastVerified:'2026-12-22'},
  nearestRailway:{value:{station:'Jammu Tawi',summary:'No train runs to Leh. Jammu Tawi is the usual railhead, roughly 700 km or more by road (about two days via Srinagar, Zoji La and Kargil).'},note:'A Bhanupli-Leh rail line is under construction.',sources:[{label:'Leh District Administration - How to Reach',url:'https://leh.nic.in/tourism/how-to-reach/'},{label:'Incredible India - Leh',url:'https://www.incredibleindia.gov.in/en/ladakh/leh'}],lastVerified:'2026-12-22'},
  bestSeason:{value:{summary:'June to September is the most comfortable window; May and October are possible depending on road conditions. Roads close in winter, when flying is the main way in.',months:[6,7,8,9]},sources:[{label:'Leh District Administration',url:'https://leh.nic.in/'},{label:'Incredible India - Ladakh',url:'https://www.incredibleindia.gov.in/en/ladakh'}],lastVerified:'2026-12-22'},
  roads:{value:{summary:'Manali-Leh usually opens around mid to late May and stays open until September or October. Srinagar-Leh is roughly open from May or June to October. Both highways close during heavy winter snowfall and mountain avalanches.'},note:'Check live road status close to your travel dates.',sources:[{label:'Leh District Administration - How to Reach',url:'https://leh.nic.in/tourism/how-to-reach/'},{label:'Incredible India - Leh',url:'https://www.incredibleindia.gov.in/en/ladakh/leh'}],lastVerified:'2026-12-22'},
  permits:{value:{summary:'Inner areas such as Nubra Valley, Pangong Tso and Tso Moriri need a tourist fee receipt from the Leh administration (foreign nationals need a Protected Area Permit). Fees and rules change, so confirm on the official portal before you travel.'},note:'Entry fees, permit categories and online portal procedures vary by circuit and citizenship; confirm current requirements directly on the official Leh portal before travel.',sources:[{label:'Leh District Tourists Management System (official portal)',url:'https://www.lahdclehpermit.in/'},{label:'Leh district administration - green fee notice',url:'https://leh.nic.in/green-fee-shall-continue-to-remain-in-effect-for-domestic-tourists-visiting-leh/'}],lastVerified:'2026-11-09'},
  altitude:{value:{base:{label:'Leh base elevation',elevation:'about 3,500 m'},highPoint:{label:'Khardung La',elevation:'5,359 m'},advice:'Plan at least two days of rest in Leh before going higher. For symptoms and medical guidance, follow official health advice.'},sources:[{label:'Leh District Administration - Khardung La Pass',url:'https://leh.nic.in/tourist-place/khardung-la-pass/'},{label:'Wikipedia - Khardung La',url:'https://en.wikipedia.org/wiki/Khardung_La'}],lastVerified:'2026-12-22'},
  heritage:{value:{summary:'Leh Palace is a nine-storey 17th-century royal residence completed under King Sengge Namgyal of the Namgyal dynasty; Alchi preserves 11th–13th century Kashmiri-Buddhist murals and woodwork.'},sources:[{label:'Incredible India - Leh',url:'https://www.incredibleindia.gov.in/en/ladakh/leh'},{label:'Wikipedia - Leh Palace',url:'https://en.wikipedia.org/wiki/Leh_Palace'},{label:'Wikipedia - Alchi Monastery',url:'https://en.wikipedia.org/wiki/Alchi_Monastery'}],lastVerified:'2026-12-22'},
  agriculture:{value:{summary:'Irrigated mountain oases cultivate naked barley (nas) and apricots (chuli) as seasonal staples.'},sources:[{label:'Wikipedia - Ladakh',url:'https://en.wikipedia.org/wiki/Ladakh'}],lastVerified:'2026-12-14'},
  ecology:{value:{summary:'Hanle in the Changthang plateau hosts the Indian Astronomical Observatory and India’s first Dark Sky Reserve.'},sources:[{label:'Indian Institute of Astrophysics - IAO Hanle',url:'https://www.iiap.res.in/centers/iao/'},{label:'Leh District Administration - Hanle',url:'https://leh.nic.in/tourist-place/hanle/'},{label:'Wikipedia - Hanle, Ladakh',url:'https://en.wikipedia.org/wiki/Hanle,_Ladakh'}],lastVerified:'2026-12-22'},
  cuisine:{value:{summary:'Traditional Ladakhi fare includes Skyu (thumb-pressed dough stew), Chhutagi, Thukpa, Momos with chhurpi cheese, khambir sourdough, and salted butter tea (gur-gur chai).'},sources:[{label:'Wikipedia - Ladakhi cuisine',url:'https://en.wikipedia.org/wiki/Ladakhi_cuisine'}],lastVerified:'2026-12-14'}}, images:['ladakh-pangong-tso-ladakh'], gallery:['ladakh-nubra-valley-landscape-59732962','ladakh-thikse-monastery-leh-jammu-and-kashmir-han004-94619069'], treasureTags:['places','culture','nature'], whyVisit:['Ladakh is a high-altitude cold desert where the Indus carves through bare ochre ranges, white chortens mark mountain passes, and centuries-old monasteries cling to ridgelines above irrigated oases of barley (nas) and apricot (chuli) orchards. From the 17th-century nine-storey Leh Palace built under King Sengge Namgyal of the Namgyal dynasty to the riverside murals of Alchi and the monastic courtyards of Thiksey and Hemis, architectural heritage here is inseparable from Buddhist daily life.','The thin air above 3,500 metres sets a deliberate pace. Mornings begin with butter tea and prayer flags snapping over stone lanes; afternoons open onto stark glacial valleys, high passes such as Khardung La (5,359 m), and lakes like Pangong Tso whose mineral waters shift from slate to cobalt as clouds cross the Changthang plateau.'], editorial:{thingsToDo:[{title:"Wander Leh's old town & palace.",body:'Climb to the 17th-century Leh Palace overlooking the old bazaar, linger in mud-brick lanes below Namgyal Tsemo, and let your first two days stay unhurried while acclimatising.'},{title:'Visit a monastery at dawn.',body:'Hear morning prayers echo through Thiksey above the Indus, study Alchi’s early Kashmiri-Buddhist woodwork and frescoes, or attend mask-dance heritage at Hemis.'},{title:'Cross Khardung La into Nubra.',body:'Ascend the 5,359-metre pass to enter the Shyok and Nubra river valleys, where Diskit Monastery looks down over irrigated willow and seabuckthorn groves.'},{title:"Spend an evening in Hunder's dunes.",body:'Walk the high-altitude silver sand dunes of Nubra where river gravel, Bactrian camel pasture, and glaciated Karakoram peaks sit in one frame.'},{title:'Sit by Pangong Tso.',body:'Watch the trans-Himalayan saltwater lake shift from turquoise to deep indigo under moving cloud shadow along its barren shorelines.'},{title:'Look up at Changthang.',body:'Minimal light pollution and dry high-altitude air make the eastern plateau around Hanle one of India’s clearest dark-sky sanctuaries.'}],nearby:[{id:'leh',blurb:'The historic capital of the Namgyal kingdom. Prayer flags, a hilltop palace and bakeries in the old bazaar make it an essential base for acclimatising before venturing into the Indus Valley monasteries.'},{id:'nubra-valley',blurb:'Reached over Khardung La, Nubra is greener and lower than Leh. Villages, Diskit Monastery, and Hunder’s silver sand dunes lie along the Shyok River beneath snow-covered peaks.'},{id:'pangong-lake',blurb:'A long, narrow high-altitude lake whose colour shifts between blues and greens through the day. Go for the light, the silence and the sense of scale.'}],stayAndEat:{stay:[{title:'Homestays',body:'Village homestays in Sham, Nubra, and along trekking valleys offer warm Ladakhi kitchens, solar-heated rooms, and a direct window into seasonal agricultural life.'},{title:'Guesthouses',body:'Family-run guesthouses in Leh and Choglamsar provide apricot-shaded courtyard gardens, local hospitality, and a quiet base during acclimatisation.'}],eat:[{title:'Skyu & Chhutagi',body:'Traditional Ladakhi comfort dishes: Skyu is thumb-pressed wheat or barley dough simmered in a rich root-vegetable stew, while Chhutagi pairs bow-tie pasta with hearty broth.'},{title:'Thukpa & Momos',body:'Steaming Himalayan noodle soup and hand-pleated dumplings filled with local greens, vegetables, or chhurpi (aged yak or dzo milk cheese) served with fiery chili paste.'},{title:'Gur-gur chai & Khambir',body:'Salted Ladakhi butter tea churned in a wooden cylinder with milk and butter, paired with crusty sourdough khambir bread and sun-dried apricot jam.'}]},travellerNotes:[{title:'Plastic ban',body:'Leh district strictly discourages single-use plastic water bottles. Carry a reusable bottle and refill at purified water stations across town and homestays.'},{title:'Monastery etiquette',body:'Dress respectfully covering shoulders and knees. Walk clockwise around stupas and prayer wheels, remove shoes before entering prayer halls, and always ask before photographing resident monks or prayer rituals.'},{title:'Layering clothing',body:'Temperatures fluctuate drastically between direct sun and shade, and drop sharply at night or on mountain passes. Pack thermal base layers, a warm mid-layer, and a windproof, waterproof outer jacket.'}]}, nearby:['leh','nubra-valley','pangong-lake']}];
destinations.push(
  { id: 'alleppey', status: 'published', tier: 'standard', title: 'Alleppey', state: 'kerala', region: 'South', treasures: ['places', 'nature', 'food'], moods: ['Backwaters', 'Green'], tagline: 'Backwaters, paddy canals and quiet village mornings in Kerala.', lastVerified: '2026-11-11', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'October to March is the best time, when the weather is cool and pleasant. The monsoon (June to September) brings heavy rain that may limit some activities.', months: [10,11,12,1,2,3] }, sources: [{ label: 'Kerala Tourism - Alappuzha', url: 'https://www.keralatourism.org/destination/alappuzha-beach/60' }], lastVerified: '2026-11-11' }, nearestAirport: { value: { name: 'Cochin International Airport', iata: 'COK', city: 'Alappuzha', summary: 'Roughly 85 km north of Alappuzha; pre-paid taxis and highway coaches connect the airport directly to the backwaters.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11', note: 'Roughly 85 km from Alappuzha.' }, nearestRailway: { value: { station: 'Alappuzha (APL / ALLP)', summary: 'Direct rail connections connect Alappuzha station directly to Kochi, Trivandrum, and major South Indian junctions.' }, sources: [{ label: 'Kerala Tourism - Alappuzha aqua tourism', url: 'https://keralatourism.org/destination/alappuzha-aquatourism/292' }], lastVerified: '2026-11-11' }, agriculture: { value: { summary: 'Kuttanad Below Sea Level Farming System (FAO GIAHS, 2013) cultivates Puncha Vayal paddy polders 0.6 to 2.2 metres below Mean Sea Level.' }, sources: [{ label: 'FAO GIAHS - Kuttanad Below Sea Level Farming System', url: 'https://www.fao.org/giahs/giahsaroundtheworld/designated-sites/asia-and-the-pacific/kuttanad-below-sea-level-farming-system/en/' }], lastVerified: '2026-12-14' }, heritage: { value: { summary: 'Alappuzha Lighthouse dates to 1862; traditional kettuvallam cargo barges were stitched with coir rope without iron nails, and the International Coir Museum documents Kerala coir heritage.' }, sources: [{ label: 'Directorate General of Lighthouses and Lightships · Alappuzha Lighthouse', url: 'https://www.dgll.nic.in/DGLL-light-house-location/about-kochi/alappuzha-lighthouse' }, { label: 'Kerala Tourism · Houseboat making', url: 'https://www.keralatourism.org/kerala-article/2012/houseboat-making-kerala/191' }, { label: 'Coir Board · International Coir Museum', url: 'https://coirboard.gov.in/?page_id=1731' }], lastVerified: '2026-12-14' }, culture: { value: { summary: 'Punnamada Lake hosts the annual Nehru Trophy Boat Race (Vallam Kali), instituted in 1952 with Chundan Vallam snake boats.' }, sources: [{ label: 'Nehru Trophy Boat Race Official Portal', url: 'https://nehrutrophy.nic.in/pages-en-IN/index.php' }, { label: 'Kerala Tourism - Nehru Trophy Boat Race', url: 'https://www.keralatourism.org/event/nehru-trophy-boat-race/11/' }, { label: 'Wikipedia - Nehru Trophy Boat Race', url: 'https://en.wikipedia.org/wiki/Nehru_Trophy_Boat_Race' }], lastVerified: '2026-12-22' }, cuisine: { value: { summary: 'Backwater dishes include karimeen pollichathu, appam, puttu and kadala, kappa (tapioca), Kuttanad duck curry, and palm toddy.' }, sources: [{ label: 'Kerala Tourism · Kuttanadan cuisine', url: 'https://www.keralatourism.org/kerala-article/2019/kuttanadan-cuisine/972' }, { label: 'Kerala Tourism · Breakfast recipes', url: 'https://www.keralatourism.org/kerala-food/breakfast-recipes/' }, { label: 'Kerala Tourism · Kuttanad and local toddy', url: 'https://www.keralatourism.org/destination/kuttanad-alappuzha/59/' }], lastVerified: '2026-12-14' } }, images:['kerala-alleppey-backwaters'], gallery:['kerala-alleppey-alleppey-boat-houses-90449257','kerala-alleppey-kuttanad-beauty-68898630'], treasureTags:['places','nature','food'], whyVisit: ['Alleppey (Alappuzha) moves at the speed of water. Canals, lagoons, and Vembanad Lake thread past the below-sea-level polders of Kuttanad—recognized as a Globally Important Agricultural Heritage System for farming rice 0.6 to 2.2 metres below sea level behind earthen bunds. Here, waterways serve as the primary road: children board wooden ferries for school, coir workers ret coconut husks along shaded banks, and fishermen cast nets before dawn.', 'Historically a coastal hub for Kerala’s “Golden Fiber” coir trade and still the home of Punnamada Lake’s Nehru Trophy Boat Race (Vallam Kali, instituted in 1952 with 100-foot Chundan Vallam snake boats), Alleppey rewards travellers who slow down. Step off the main jetty onto a narrow shikara canoe or walk a village bund at dusk to feel the living rhythm between rice, water, and sky.'], editorial: { thingsToDo: [{ title: 'Drift narrow backwater canals', body: 'Pair a classic kettuvallam cruise across Vembanad Lake with an early-morning wooden canoe or shikara into quiet Kuttanad tributaries.' }, { title: 'Walk a Kuttanad paddy bund', body: 'Follow raised earthen footpaths separating emerald Puncha Vayal rice fields from the canal network and watch daily water-bus commutes.' }, { title: 'Trace the coir heritage', body: 'Visit the International Coir Museum or village spinning yards around Alappuzha to see how retted coconut husk is spun into golden yarn and matting.' }, { title: 'Watch dusk at Alappuzha Beach', body: 'Walk along the weathered 19th-century pier pillars and historic 1862 lighthouse as Arabian Sea light fades over the coast.' }, { title: 'Ride a public SWTD ferry', body: 'Join local commuters on a State Water Transport Department wooden boat from Alleppey jetty for an unhurried, unscripted view of lakeside life.' }], nearby: [{ id: 'kumarakom', blurb: 'Birdlife and quiet lake edges across Vembanad Lake, a softer extension of the same backwater world.' }, { id: 'marari-beach', blurb: 'A calmer stretch of palm-fringed coast north of town, for unhurried sand after days on the water.' }, { id: 'kochi', blurb: 'Where many journeys begin or end, with historic Fort Kochi lanes, spice warehouses and harbour views.' }], practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges—historically stitched with coir rope without iron nails—now outfitted with private viewing decks and dedicated on-board cooks.' }, { title: 'Waterside homestays', body: 'Family-run homes along Kuttanad canal banks and paddy borders offering serene verandas, home-cooked Keralan breakfasts, and direct canoe access.' }], eat: [{ title: 'Karimeen pollichathu', body: 'Fresh backwater pearl spot fish marinated in shallots, curry leaves, and black pepper, wrapped in banana leaf and slow-seared over coconut oil.' }, { title: 'Appam & Kuttanad duck curry', body: 'Lacy fermented rice-and-coconut hoppers paired with gently spiced vegetable stew or slow-simmered Kuttanad duck roast.' }, { title: 'Puttu, kadala & palm toddy', body: 'Steamed rice-flour cylinders with black chickpea curry for breakfast, or traditional toddy-parlour plates of kappa (tapioca) and freshwater fish.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }] }, practicalGuide: { houseboatAccess: 'Board houseboats across the Kerala Backwaters from major jetties including Punnamada and Finishing Point, cruising along Vembanad Lake and quiet rural tributaries.', ferryRoutes: 'State Water Transport Department (SWTD) water buses and ferries operate regular, affordable passenger routes connecting Kochi, Kottayam, and Changanassery into Alleppey boat jetty.', acclimatisation: 'Plan 3–4 days for houseboat stays and backwater journeys to gently adjust to the unhurried rhythm of life on the water.' }, stayAndEat: { stay: [{ title: 'Houseboats', body: 'Traditional converted kettuvallam rice barges—historically stitched with coir rope without iron nails—now outfitted with private viewing decks and dedicated on-board cooks.' }, { title: 'Waterside homestays', body: 'Family-run homes along Kuttanad canal banks and paddy borders offering serene verandas, home-cooked Keralan breakfasts, and direct canoe access.' }], eat: [{ title: 'Karimeen pollichathu', body: 'Fresh backwater pearl spot fish marinated in shallots, curry leaves, and black pepper, wrapped in banana leaf and slow-seared over coconut oil.' }, { title: 'Appam & Kuttanad duck curry', body: 'Lacy fermented rice-and-coconut hoppers paired with gently spiced vegetable stew or slow-simmered Kuttanad duck roast.' }, { title: 'Puttu, kadala & palm toddy', body: 'Steamed rice-flour cylinders with black chickpea curry for breakfast, or traditional toddy-parlour plates of kappa (tapioca) and freshwater fish.' }] }, travellerNotes: [{ title: 'Kerala tourism rules', body: 'Kerala Backwaters strictly enforces a ban on single-use plastics and prohibits discharging waste into canals. Houseboats and visitors must retain all solid refuse for shore disposal.' }, { title: 'Backwater etiquette', body: 'The waterways are active community spaces where villagers bathe, wash, and commute. Maintain quiet, respect local privacy when passing village houses on canoes, and refrain from littering.' }, { title: 'What to pack', body: 'Pack lightweight and breathable cotton clothing for tropical humidity, dependable rain gear or an umbrella for sudden coastal showers, sunscreen, mosquito repellent, and easy slip-on sandals.' }], nearby: [] },
  { id: 'cherrapunji', status: 'published', tier: 'standard', title: 'Cherrapunji', altName: 'Sohra', state: 'meghalaya', region: 'Northeast', treasures: ['places', 'nature', 'culture'], moods: ['Rain', 'Living roots'], tagline: 'Plateau waterfalls, cloud valleys and Khasi living root bridges.', lastVerified: '2026-11-11', quickFacts: { idealDuration: '', bestSeason: '', nearestAirport: '', nearestRailway: '', languages: [], budget: { budget: '', mid: '', comfort: '' } }, facts: { bestSeason: { value: { summary: 'November to February is the driest and clearest season, good for views, treks and caves. June to September brings the waterfalls to full flow, with heavy rain, possible delays and cloud-hidden views.', months: [11,12,1,2,6,7,8,9] }, sources: [{ label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }, { label: 'Meghalaya Tourism - Sohra (Cherrapunjee)', url: 'https://www.meghalayatourism.in/destinations/sohra-cherrapunjee/' }], lastVerified: '2026-12-22', note: 'The best season depends on whether you want clear views or full waterfalls.' }, nearestAirport: { value: { name: 'Shillong Airport', iata: 'SHL', alternative: { name: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati', iata: 'GAU' }, city: 'Shillong' }, sources: [{ label: 'Meghalaya Tourism - How to Reach', url: 'https://www.meghalayatourism.in/plan-your-trip/how-to-reach/' }, { label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }], lastVerified: '2026-12-22', note: "Shillong's airport is small with limited flights; many travellers fly into Guwahati. Cherrapunji is about 55 km from Shillong by road. Confirm flight availability before booking." }, nearestRailway: { value: { station: 'Guwahati (GHY)', summary: 'There is no railway station in Meghalaya; Guwahati is the nearest major railhead, followed by a road journey via Shillong.' }, sources: [{ label: 'Meghalaya Tourism - How to Reach', url: 'https://www.meghalayatourism.in/plan-your-trip/how-to-reach/' }, { label: 'Incredible India - Cherrapunjee', url: 'https://www.incredibleindia.gov.in/en/meghalaya/cherrapunjee' }], lastVerified: '2026-12-22' }, permits: { value: { summary: 'Meghalaya visitor registration rules are changing. Check Meghalaya Tourism for current requirements before travel.' }, sources: [{ label: 'Meghalaya Tourism', url: 'https://www.meghalayatourism.in/' }, { label: 'The Shillong Times - virtual ILP (11 Jul 2026)', url: 'https://theshillongtimes.com/2026/07/11/meghalaya-all-set-to-introduce-virtual-ilp-for-tourists-visitors/' }], lastVerified: '2026-12-22', note: 'Rules are in flux; this does not state whether a permit is required.' }, heritage: { value: { summary: 'Known indigenously as Sohra; Khasi communities grow Jingkieng Jri living root bridges by guiding Ficus elastica aerial roots through hollowed betel-nut trunks over 10 to 30 years.' }, sources: [{ label: 'UNESCO Tentative List - Jingkieng Jri', url: 'https://whc.unesco.org/en/tentativelists/6606/' }, { label: 'Wikipedia - Cherrapunji', url: 'https://en.wikipedia.org/wiki/Cherrapunji' }], lastVerified: '2026-12-14' }, culture: { value: { summary: 'Khasi society follows a matrilineal lineage (Ka Khadduh) and preserves Law Kyntang sacred forest groves.' }, sources: [{ label: 'East Khasi Hills District Administration', url: 'https://eastkhasihills.gov.in/' }, { label: 'Wikipedia - Khasi people', url: 'https://en.wikipedia.org/wiki/Khasi_people' }], lastVerified: '2026-12-22' }, ecology: { value: { summary: 'East Khasi Hills escarpment hosts karst limestone caves (Mawsmai, Arwah) and plateau waterfalls (Nohkalikai, Wei Sawdong).' }, sources: [{ label: 'Meghalaya Tourism - Sohra (Cherrapunjee)', url: 'https://www.meghalayatourism.in/destinations/sohra-cherrapunjee/' }, { label: 'Wikipedia - Cherrapunji', url: 'https://en.wikipedia.org/wiki/Cherrapunji' }], lastVerified: '2026-12-22' }, cuisine: { value: { summary: 'Traditional Khasi cuisine features Jadoh (rice cooked in meat stock), Dohneiiong (pork with black sesame), Tungrymbai (fermented soybeans), Pumaloi, and Pu Tharo.' }, sources: [{ label: 'Wikipedia - Khasi people', url: 'https://en.wikipedia.org/wiki/Khasi_people' }], lastVerified: '2026-12-14' } }, images:['meghalaya-cherrapunji-powerful-nohkalikai-waterfall-106143241'], gallery:['meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901','meghalaya-cherrapunji-nohkalikai-falls-v2-wiki-103764866'], treasureTags:['places','nature','culture'], whyVisit: ['Known locally as Sohra (“land of oranges”), Cherrapunji sits along the southern escarpment of the East Khasi Hills where monsoon clouds rising from the Bangladesh plains collide with sheer sandstone cliffs. Waterfalls such as Nohkalikai and Wei Sawdong plunge into deep emerald gorges, while centuries-old Khasi communities safeguard sacred groves (Law Kyntang) and pass heritage down through a matrilineal lineage led by the youngest daughter (Ka Khadduh).', 'Across the valleys below Sohra, Khasi villagers have spent generations practising living bio-engineering: guiding aerial roots of Ficus elastica rubber figs through hollowed betel-nut trunks over 10 to 30 years to grow Jingkieng Jri—living root bridges that strengthen with every monsoon flood. Walk these stone staircases at an unhurried pace, listen to the mist move across the canyon, and let the weather set the day.'], editorial: { thingsToDo: [{ title: 'Stand at Nohkalikai & Wei Sawdong', body: 'Watch monsoon mist part and close around Nohkalikai’s plunge pool and the multi-tiered limestone cascades tucked beneath Sohra’s rim.' }, { title: 'Walk to Nongriat’s Jingkieng Jri', body: 'Descend thousands of stone steps from Tyrna to cross the Umshiang Double-Decker Living Root Bridge, woven from living Ficus elastica roots over decades.' }, { title: 'Explore karst limestone caves', body: 'Walk illuminated and natural fossil-bearing chambers inside Mawsmai and Arwah caves carved through ancient marine limestone.' }, { title: 'Visit Sohra village markets', body: 'Browse weekly Khasi stalls for wild Sohra honey, cinnamon bark, betel leaf, and seasonal Khasi mandarin oranges.' }, { title: 'Pause at Mawkdok & plateau overlooks', body: 'On clear winter mornings, cliffside viewpoints open across deep green canyons toward the distant plains of Bangladesh.' }], nearby: [{ id: 'shillong', blurb: 'The hill capital 55 km north, known for pine ridges, Police Bazar markets, Khasi cafés and a vibrant live music scene.' }, { id: 'nongriat', blurb: 'A forested valley village reached on foot from Tyrna, home to the celebrated double-decker living root bridge.' }, { id: 'mawsmai', blurb: 'A plateau village surrounded by limestone caves, sacred forest groves and seasonal cliff waterfalls.' }], stayAndEat: { stay: [{ title: 'Village homestays', body: 'Simple, welcoming family-run guesthouses in Sohra, Tyrna, and Nongriat that put you within walking distance of trailheads and local kitchens.' }, { title: 'Plateau lodges', body: 'Stone-and-timber retreats perched along the Cherrapunji escarpment with wide canyon views when the clouds clear.' }], eat: [{ title: 'Jadoh', body: 'The signature Khasi meal of aromatic short-grain red or white rice cooked with turmeric, onions, ginger, and seasoned pork or chicken stock.' }, { title: 'Dohneiiong & Tungrymbai', body: 'Slow-cooked pork in nutty roasted black sesame paste (dohneiiong), alongside tungrymbai—fermented soybeans stir-fried with herbs and ginger.' }, { title: 'Pumaloi & Pu Tharo', body: 'Warm steamed powdered-rice cakes served from roadside stalls and village hearths with sweet black tea after wet valley climbs.' }] }, travellerNotes: [{ title: 'Sacred groves & root stewardship', body: 'Respect Law Kyntang sacred forest boundaries and village council notices. Never step off marked bridge planks, carve bark, or pull at aerial Ficus elastica roots.' }, { title: 'Plastic-free trails & local guides', body: 'Carry every wrapper back up from Nongriat and waterfall gorges; hiring certified local Khasi village guides directly supports trail and bridge maintenance.' }, { title: 'Monsoon & mist readiness', body: 'From June to September, expect sudden downpours, dense fog, and slick moss-covered stone steps. Pack high-grip trekking shoes, a breathable rain shell, and dry bags for electronics.' }] }, nearby: [] },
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
    id: "kutch",
    status: "published",
    tier: "standard",
    title: "Kutch",
    name: "Kutch",
    state: "gujarat",
    region: "West",
    treasures: [
      "places",
      "culture",
      "nature"
    ],
    treasureTags: [
      "places",
      "culture",
      "nature"
    ],
    moods: [
      "Salt Desert",
      "Craft",
      "Harappan"
    ],
    tagline: "Luminous salt flats, Harappan stone reservoirs, and living craft settlements across Kachchh.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "November to February",
      nearestAirport: "Bhuj Airport (BHJ)",
      nearestRailway: "Bhuj Railway Station (BHUJ)",
      languages: [
        "Kutchi",
        "Gujarati",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "November to February brings cool dry weather and firm exposed salt crusts across the Great Rann. Summer brings extreme heat, and monsoon floods submerge the salt desert.",
          months: [
            11,
            12,
            1,
            2
          ]
        },
        sources: [
          {
            label: "Gujarat Tourism · Rann of Kutch",
            url: "https://www.gujarattourism.com/"
          },
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Bhuj Airport",
          iata: "BHJ",
          city: "Bhuj",
          summary: "Main aviation gateway to western Kutch (~80–85 km south of Dhordo); Ahmedabad (AMD) offers wider national and international frequency."
        },
        sources: [
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Bhuj Railway Station (BHUJ)",
          summary: "Terminal railhead linking Kutch to Ahmedabad and Mumbai; Gandhidham Junction adds broader national connections."
        },
        sources: [
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Highway links radiate from Bhuj toward Dhordo (~80–85 km), Kala Dungar (~95 km), and Khadir Bet island’s Dholavira (~210–230 km via Bhachau and Rapar or the salt-flat causeway)."
        },
        sources: [
          {
            label: "Gujarat Tourism · Dholavira",
            url: "https://www.gujarattourism.com/"
          },
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Entering the White Rann border zone at Dhordo requires an official entry permit, arranged online through the Gujarat permit portal or at the Bhirandiyara check post. Confirm current fees, ID requirements, and Rann Utsav dates before traveling."
        },
        sources: [
          {
            label: "Gujarat Rann Permit Portal",
            url: "https://rannpermit.gujarat.gov.in/"
          },
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Dholavira on Khadir Bet (UNESCO World Heritage Site #1645) preserves one of the best-preserved Harappan cities, famed for stepped stone water reservoirs and fortified gateways. In Bhuj, Prag Mahal and Aina Mahal reflect 19th-century Rao-era stonework."
        },
        sources: [
          {
            label: "UNESCO · Dholavira (1645)",
            url: "https://whc.unesco.org/en/list/1645/"
          },
          {
            label: "Gujarat Tourism",
            url: "https://www.gujarattourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Communities across Banni and neighboring villages sustain distinct embroidery traditions, Ajrakh resist block-printing, Rogan painting, copper-bell forging, and pastoral music."
        },
        sources: [
          {
            label: "Gujarat Tourism",
            url: "https://www.gujarattourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "The Great and Little Rann shift annually between shallow monsoon wetland and crystalline salt desert supporting pastoral grasslands, flamingoes, and migratory raptors. Keep vehicles strictly on authorized tracks."
        },
        sources: [
          {
            label: "Kachchh District Administration",
            url: "https://kachchh.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Kutchi staples include spiced dabeli from Mandvi and Bhuj, bajra rotlo with garlic chutney and kadhi, sweet pakwan, and dairy-rich seasonal meals."
        },
        sources: [
          {
            label: "Gujarat Tourism",
            url: "https://www.gujarattourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "gujarat-kutch-rann-utsav-01-146641330"
    ],
    gallery: [
      "gujarat-kutch-view-of-ran-of-kachchh-from-kala-dungar-kachchh-panoramio-54415824",
      "gujarat-kutch-maldhari-with-cattle-kutch-gujarat-148294956",
      "gujarat-kutch-water-reservoir-at-dholavira-site-72267386",
      "gujarat-kutch-prag-mahal-bhuj-kutch-28736223"
    ],
    whyVisit: [
      "Kutch meets the eye as a horizon stripped back to essentials: salt crust shimmering gold at sunset, Banni grasslands crossed by Maldhari herders and curved-horned cattle, and the sandstone escarpment of Kala Dungar opening north across the Great Rann. It is a landscape shaped equally by extreme seasonality—flooded wetland in monsoon, crisp white flat in winter—and by deep human resilience.",
      "Beyond the Rann, Kutch rewards travellers who slow down for history and living craft. On Khadir Bet, the stepped Harappan stone reservoirs of Dholavira reveal four-thousand-year-old water engineering. Closer to Bhuj, Prag Mahal’s Gothic arches lead outward to workshops practicing Ajrakh block-printing, embroidery, and copper bell-making."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Watch dusk settle over the White Rann",
          body: "Arrange your border permit ahead of arrival and linger as winter twilight cools the horizon across the salt flat near Dhordo."
        },
        {
          title: "Explore the Harappan city of Dholavira",
          body: "Walk the fortified mounds and vast rock-cut water reservoirs of UNESCO Site #1645 on Khadir Bet island."
        },
        {
          title: "Visit Bhuj’s Prag Mahal & old walled quarters",
          body: "See the carved sandstone courtyard and clock tower of Prag Mahal alongside neighboring markets and historic stepwells."
        },
        {
          title: "Meet craftspeople in Ajrakhpur, Bhujodi & Nirona",
          body: "Call ahead or visit family cooperatives directly, ask permission before photographing work, and buy honestly from makers."
        },
        {
          title: "Look north from Kala Dungar",
          body: "Take in the elevated ridge overlooking the vast salt marsh basin and neighboring pastoral terrain."
        }
      ],
      nearby: [
        {
          id: "bhuj",
          blurb: "Main rail and air gateway anchoring western Kachchh crafts and heritage palaces."
        },
        {
          id: "dholavira",
          blurb: "UNESCO Harappan archaeological site on Khadir Bet across the Great Rann."
        },
        {
          id: "mandvi",
          blurb: "Historic wooden shipbuilding town and coastal beach south of Bhuj."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Bhuj heritage houses & village bhungas",
            body: "Base in Bhuj for historic access or spend a night in locally run mud-walled bhunga homestays near Hodka and Dhordo."
          }
        ],
        eat: [
          {
            title: "Kutchi dabeli & bajra rotlo",
            body: "Pair Bhuj street-side dabeli with evening village meals of millet rotlo, roasted garlic chutney, butter, and warm kadhi."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Carry ID & official White Rann permit",
          body: "Border check posts at Bhirandiyara require valid original government photo ID alongside your online or counter permit. Note photography restrictions near defense airfields like Bhuj."
        },
        {
          title: "Drive gently on fragile desert crusts",
          body: "Never drive off marked roads onto the salt flats or grasslands, and keep plastic waste and litter out of pastoral and wetland zones."
        },
        {
          title: "Pack for sharp desert swings",
          body: "Winter afternoons feel bright and dry while dawn and moonlit nights turn cold across open flats; carry windproof layers and sun protection."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Distances across Kachchh are wide; hire reliable local taxis from Bhuj for Dhordo, Kala Dungar, craft villages, and the Khadir Bet crossing to Dholavira.",
        ferryRoutes: "Daily rail and flight services link Bhuj (BHJ/BHUJ) with Mumbai and Ahmedabad. Confirm seasonal causeway notices before crossing toward Dholavira.",
        acclimatisation: "Split Bhuj/Dhordo and Dholavira across separate days rather than rushing 400+ km round-trips between dawn and dusk."
      }
    },
    nearby: [
      "bhuj",
      "dholavira",
      "mandvi"
    ]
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
    id: "tawang",
    status: "published",
    tier: "standard",
    title: "Tawang",
    name: "Tawang",
    state: "arunachal-pradesh",
    region: "Northeast",
    treasures: [
      "places",
      "culture",
      "nature"
    ],
    treasureTags: [
      "places",
      "culture",
      "nature"
    ],
    moods: [
      "Mountains",
      "Monasteries",
      "Offbeat"
    ],
    tagline: "High Himalayan monasteries and glacial lakes above the rhododendron cloudline.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "5 to 7 days",
      bestSeason: "March to May & September to November",
      nearestAirport: "Guwahati (GAU) / Tezpur (TEZ)",
      nearestRailway: "Rangapara North (RPAN) / Guwahati (GHY)",
      languages: [
        "Monpa",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "March to May (spring rhododendrons, mild days) and September to November (crisp autumn clarity) offer the most reliable mountain access. December to February brings heavy snowfall and sub-zero temperatures; June to August brings intense monsoon rain and slope slips along NH 13.",
          months: [
            3,
            4,
            5,
            9,
            10,
            11
          ]
        },
        sources: [
          {
            label: "Tawang District Administration",
            url: "https://tawang.nic.in/"
          },
          {
            label: "Arunachal Pradesh Tourism · Tawang",
            url: "https://arunachaltourism.com/destination/tawang/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Lokpriya Gopinath Bordoloi International Airport",
          iata: "GAU",
          city: "Guwahati",
          summary: "Primary gateway (~480 km southeast) with nationwide flights; Tezpur (TEZ, ~330 km) serves limited regional routes. Weather-permitting passenger helicopters operate select days to Tawang."
        },
        sources: [
          {
            label: "Tawang District · How to Reach",
            url: "https://tawang.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Rangapara North Junction (RPAN) / Guwahati (GHY)",
          summary: "Rangapara North (~310 km) and Bhalukpong (~285 km) are the closest railheads; Guwahati Junction (GHY, ~450 km) provides broad-gauge trunk connections across India."
        },
        sources: [
          {
            label: "Tawang District · How to Reach",
            url: "https://tawang.nic.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Approached along NH 13 via Bhalukpong, Bomdila, Dirang, and Jang (14–16 hours driving from Guwahati). The Sela Tunnel eases all-weather transit beneath the 4,170 m Sela Pass; check BRO and district advisories during heavy snow or monsoon."
        },
        sources: [
          {
            label: "Tawang District · How to Reach",
            url: "https://tawang.nic.in/how-to-reach/"
          },
          {
            label: "Incredible India · Tawang",
            url: "https://www.incredibleindia.gov.in/en/arunachal-pradesh/tawang"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "All Indian citizens from outside Arunachal Pradesh require an Inner Line Permit (ILP), issued online via arunachalilp.com or state facilitation desks. Foreign nationals require a Protected Area Permit (PAP). Bum La Pass and Sangetsar Lake demand additional local permits arranged in Tawang."
        },
        sources: [
          {
            label: "Tawang District Administration",
            url: "https://tawang.nic.in/"
          },
          {
            label: "Arunachal Pradesh Tourism",
            url: "https://arunachaltourism.com/destination/tawang/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      altitude: {
        value: {
          base: {
            label: "Tawang base elevation",
            elevation: "3,048 m"
          },
          highPoint: {
            label: "Sela Pass",
            elevation: "4,170 m"
          },
          advice: "Tawang sits near 3,048 m, Sela Pass rises to 4,170 m, and Bum La reaches 4,633 m. Break the climb with an overnight stay in Dirang or Bomdila, hydrate well, and monitor symptoms of acute mountain sickness."
        },
        sources: [
          {
            label: "Tawang District Administration",
            url: "https://tawang.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Founded in 1680–81 by Merak Lama Lodre Gyatso, Galden Namgyal Lhatse (Tawang Monastery) is India’s largest Buddhist monastery, housing centuries-old Tibetan scriptures, murals, and a monumental gilded Shakyamuni statue."
        },
        sources: [
          {
            label: "Tawang District Administration",
            url: "https://tawang.nic.in/"
          },
          {
            label: "Incredible India · Tawang",
            url: "https://www.incredibleindia.gov.in/en/arunachal-pradesh/tawang"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Monpa heritage shapes valley life through Losar celebrations, wooden mask dances (cham), traditional handmade paper (shugu), and butter-lamp rituals across hillside gompas and Urgelling Monastery."
        },
        sources: [
          {
            label: "Arunachal Pradesh Tourism · Tawang",
            url: "https://arunachaltourism.com/destination/tawang/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "High-altitude Monpa kitchens serve finger-millet zan porridge, hand-pulled thukpa noodle broths, fermented yak-milk chhurpi stews, momos, and salted butter tea (suja)."
        },
        sources: [
          {
            label: "Arunachal Pradesh Tourism · Tawang",
            url: "https://arunachaltourism.com/destination/tawang/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "arunachal-pradesh-tawang-tawang-monastery-tibetan-buddhist-38093219"
    ],
    gallery: [
      "arunachal-pradesh-tawang-sangestar-tso-tawang-arunachal-pradesh-india-171055849",
      "arunachal-pradesh-tawang-buddhist-statue-inside-tawang-monastery-arunachal-pradesh-india-200390508",
      "arunachal-pradesh-tawang-landscape-as-seen-sela-pass-tawang-dist-arunachal-pradesh-142884524",
      "arunachal-pradesh-tawang-nuranang-waterfall-49714368"
    ],
    whyVisit: [
      "Perched above 3,000 metres in the eastern Himalayas, Tawang feels shaped equally by Tibetan Buddhist devotion and deep monsoon-fed valleys. Crowned by the seventeenth-century Tawang Monastery—the largest in India—the ridge looks over whitewashed chortens, strung prayer flags, glacial lakes, and terraced Monpa hamlets clinging to spruce slopes.",
      "Reaching the valley is part of its character: climbing from the Assam plains past Bomdila, apple orchards in Dirang, the roaring plunge of Nuranang Falls, and the windswept pass at Sela gradually slows the pace before opening into calm monastic silence."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Explore Tawang Monastery at morning prayers",
          body: "Walk the cobbled monastic courtyards, inspect historic murals and manuscripts, and pause inside the main assembly hall before the 28-foot gilded Buddha."
        },
        {
          title: "Cross Sela Pass and the high alpine ridge",
          body: "Stop at the snow-fed glacial lakes framing Sela Pass at 4,170 m and dress warmly against sudden wind chill."
        },
        {
          title: "Drive up to Sangetsar Lake",
          body: "With local clearances, visit the quiet high-altitude lake framed by spruce forests and submerged tree trunks."
        },
        {
          title: "Pause at Nuranang (Jang) Waterfall",
          body: "Break the drive between Dirang and Tawang to watch the 100-metre river plume drop into mossy rock walls."
        },
        {
          title: "Pay respects at the Tawang War Memorial",
          body: "Reflect at the hilltop chorten honoring soldiers from the 1962 conflict."
        }
      ],
      nearby: [
        {
          id: "bum-la-pass",
          blurb: "High-altitude pass on the northern frontier requiring advance Tawang clearances."
        },
        {
          id: "sangetsar-lake",
          blurb: "Glacial lake north of town ringed by alpine slopes and submerged conifers."
        },
        {
          id: "dirang",
          blurb: "Mild valley stopover at 1,560 m ideal for acclimatisation on the climb up."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Monpa homestays & valley lodges",
            body: "Warm family homes in Tawang, Kitpi, or Thembang feature wood-burning bukhari stoves and home-cooked mountain meals."
          },
          {
            title: "Town guesthouses & Dirang stopovers",
            body: "Use Old Market lodges for monastery views and break the long drive overnight in lower-elevation Dirang."
          }
        ],
        eat: [
          {
            title: "Zan, thukpa & chhurpi stew",
            body: "Sample buckwheat or millet zan alongside smoked chilies, fermented soybean, yak-milk cheese broths, and hot salted suja."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Carry physical permit copies",
          body: "Keep printed copies of your ILP/PAP and original photo ID for Bhalukpong and local military checkpoints."
        },
        {
          title: "Observe monastic etiquette",
          body: "Walk clockwise around stupas and prayer walls, remove shoes inside sanctums, dress modestly, and ask before photographing monks."
        },
        {
          title: "Acclimatise before crossing Sela",
          body: "Do not rush Guwahati-to-Tawang in a single day; layer warm windproofs, sunglasses, and rain protection."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Overnight in Dirang (1,560 m) or Bomdila (2,200 m) before ascending to Tawang (3,048 m), breaking the climb gently.",
        ferryRoutes: "Check current e-ILP rules on arunachalilp.com; foreign travellers must confirm PAP eligibility well ahead before booking transit.",
        acclimatisation: "Bring thermals, down jacket, rain shell, gloves, UV eyewear, and spare warm socks even in spring."
      }
    },
    nearby: [
      "bum-la-pass",
      "sangetsar-lake",
      "dirang"
    ]
  },
  {
    id: "kaziranga",
    status: "published",
    tier: "standard",
    title: "Kaziranga",
    name: "Kaziranga",
    state: "assam",
    region: "Northeast",
    treasures: [
      "nature",
      "places"
    ],
    treasureTags: [
      "nature",
      "places"
    ],
    moods: [
      "Wildlife",
      "Grasslands",
      "UNESCO"
    ],
    tagline: "Alluvial grasslands, morning mist, and the realm of the greater one-horned rhino.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "November to April",
      nearestAirport: "Jorhat (JRH) / Guwahati (GAU)",
      nearestRailway: "Furkating (FKG) / Guwahati (GHY)",
      languages: [
        "Assamese",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "November to April is the open safari season; cool dry mornings bring clear sightings across wetlands, peaking from February to April as tall elephant grass dries. The park closes May–October during annual Brahmaputra monsoon floods.",
          months: [
            11,
            12,
            1,
            2,
            3,
            4
          ]
        },
        sources: [
          {
            label: "Assam Tourism · Kaziranga",
            url: "https://tourism.assam.gov.in/"
          },
          {
            label: "UNESCO · Kaziranga National Park (337)",
            url: "https://whc.unesco.org/en/list/337"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Rowriah Airport (Jorhat) / Guwahati (GAU)",
          iata: "JRH",
          city: "Jorhat / Guwahati",
          summary: "Jorhat (JRH, ~97 km east) is the closest regional airport; Guwahati (GAU, ~217 km west) offers broad nationwide connections."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Furkating Junction (FKG) / Guwahati (GHY)",
          summary: "Furkating (~75 km southeast) and Jakhalabandha (~45 km west) are nearby railheads; Guwahati (GHY, ~215 km) connects trunk lines nationwide."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Kaziranga borders NH 715 (old NH 37) with Kohora serving as the central safari hub (~4–5 hours from Guwahati, ~2 hours from Jorhat). Strictly obey the 40 km/h animal-corridor speed limit along the highway."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No state entry permit is required, but Forest Department safari permits, vehicle entry fees, and guide escorts are mandatory at Kohora, Bagori, Agaratoli, and Burapahar range counters."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Inscribed as a UNESCO World Heritage Site (#337) in 1985, Kaziranga safeguards the world’s largest population of greater one-horned rhinoceroses alongside significant breeding populations of Asian elephants, wild water buffalo, and swamp deer."
        },
        sources: [
          {
            label: "UNESCO · Kaziranga National Park (337)",
            url: "https://whc.unesco.org/en/list/337"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Annual Brahmaputra flooding renews alluvial silt beds, beel wetlands, and tall elephant grass; wildlife relies on southern corridors into the Karbi Anglong hills during peak floodwaters."
        },
        sources: [
          {
            label: "UNESCO · Kaziranga National Park (337)",
            url: "https://whc.unesco.org/en/list/337"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Surrounding Golaghat and Nagaon villages sustain Assamese Bihu traditions, bell-metal dining ware, handloom silk weaving, and neighbouring organic orthodox tea estates."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Assamese kitchens highlight Joha fragrant rice, alkaline raw-papaya khar, tangy river-fish masor tenga seasoned with elephant apple (ou tenga), and brisk malty Assam tea."
        },
        sources: [
          {
            label: "Assam Tourism",
            url: "https://tourism.assam.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561"
    ],
    gallery: [
      "assam-kaziranga-kaziranga-national-park-swamp-deer-169240229",
      "assam-kaziranga-wild-water-buffalo-in-kaziranga-national-park-march-2025-by-tisha-mukher-163669565",
      "assam-kaziranga-a-lone-elephant-in-kaziranga-49824419",
      "assam-kaziranga-black-necked-stork-in-kaziranga-national-park-march-2025-by-tisha-mukher-163800458"
    ],
    whyVisit: [
      "Sprawling across the fertile alluvial floodplains of the Brahmaputra River, Kaziranga National Park stands among the world’s great conservation triumphs. Home to over two-thirds of the planet’s greater one-horned rhinoceroses, this UNESCO World Heritage Site unfolds across towering elephant grass, mirror-calm marshy beels, and dense semi-evergreen woodland.",
      "Step out at first light when mist hovers above the reed beds: solitary elephants drift through sunlit grass, black-necked storks probe shallow pools, and wild water buffalo cool themselves in quiet silence beneath Karbi Anglong’s wooded hills."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Jeep safari in Bagori & Kohora ranges",
          body: "Spot grazing one-horned rhinos, wild buffalo herds, and eastern swamp deer across open floodplain tracks."
        },
        {
          title: "Birding along Agaratoli’s wetlands",
          body: "Traverse the Eastern Range near Sohola Beel for black-necked storks, pelicans, migratory geese, and river terns."
        },
        {
          title: "Walk neighbouring organic tea estates",
          body: "Visit certified gardens along the buffer edge to observe Assam orthodox tea manufacture and sample fresh brews."
        },
        {
          title: "Tour the Orchid & Biodiversity Park",
          body: "Near Kohora, explore hundreds of regional orchid species, bamboo traditions, and heirloom rice varieties."
        },
        {
          title: "Explore Panbari Reserve Forest",
          body: "Walk quiet evergreen trails with a local naturalist listening for hoolock gibbons and forest birds."
        }
      ],
      nearby: [
        {
          id: "majuli-island",
          blurb: "Brahmaputra river island noted for Neo-Vaishnavite satras and mask-making traditions."
        },
        {
          id: "panbari-reserve-forest",
          blurb: "Adjacent evergreen forest pocket supporting gibbons and woodland birdlife."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "State lodges & eco-retreats near Kohora",
            body: "Assam Tourism lodges and low-impact wildlife resorts sit minutes from central safari booking counters."
          },
          {
            title: "Tea estate bungalows",
            body: "Classic plantation verandas offer calm retreats surrounded by tea rows."
          }
        ],
        eat: [
          {
            title: "Assamese thali & masor tenga",
            body: "Try Joha rice with khar, roasted pitika mashes, tangy elephant-apple fish curry, and sesame rice pithas."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Strict wildlife ethics & neutral dress",
          body: "Wear earthy khaki or olive tones, avoid perfumes and bright flash colours, stay silent near animals, and never exit safari vehicles."
        },
        {
          title: "Obey NH 715 animal-corridor speeds",
          body: "Speed interceptors enforce a strict 40 km/h limit along the southern highway so crossing wildlife stays safe."
        },
        {
          title: "Confirm open safari dates",
          body: "Ranges normally operate November–April only; book official Forest Department slots well ahead in peak winter."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Reserve official jeep and elephant safari permits via authorized counters/portals with valid government photo ID.",
        ferryRoutes: "Ranges operate along NH 715 from Kohora; strictly obey the 40 km/h animal-corridor speed limit between zones.",
        acclimatisation: "Morning fog on the Brahmaputra floodplain is cold—bring windproof layers, binoculars, and dust protection."
      }
    },
    nearby: [
      "majuli-island",
      "panbari-reserve-forest"
    ]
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
    id: "chitrakote-falls",
    status: "published",
    tier: "standard",
    title: "Chitrakote Falls",
    name: "Chitrakote Falls",
    state: "chhattisgarh",
    region: "Central",
    treasures: [
      "nature",
      "places",
      "culture"
    ],
    treasureTags: [
      "nature",
      "places",
      "culture"
    ],
    moods: [
      "Waterfalls",
      "Forests",
      "Craft"
    ],
    tagline: "A wide crescent drop on the Indravati framed by sal forests and Bastar metalcraft.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "July to March",
      nearestAirport: "Jagdalpur (JGB) / Raipur (RPR)",
      nearestRailway: "Jagdalpur Railway Station (JDB)",
      languages: [
        "Hindi",
        "Chhattisgarhi",
        "Halbi",
        "Gondi"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "July to October showcases monsoon river power across the full horseshoe rim; November to March brings clearer cascades, cooler forest air, and calmer boat access. Summer brings high heat and lower flow.",
          months: [
            7,
            8,
            9,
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
            label: "Bastar District · Chitrakote Waterfall",
            url: "https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/"
          },
          {
            label: "Chhattisgarh Tourism Board",
            url: "https://tourism.cg.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Maa Danteshwari Airport (Jagdalpur) / Raipur (RPR)",
          iata: "JGB",
          city: "Jagdalpur / Raipur",
          summary: "Jagdalpur (~42 km east) handles regional flights; Raipur (~300 km north) serves broad nationwide routes."
        },
        sources: [
          {
            label: "Bastar District Administration",
            url: "https://bastar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Jagdalpur Railway Station (JDB)",
          summary: "Roughly 38 km east on the scenic Kothavalasa–Kirandul Eastern Ghats rail line from Visakhapatnam, with links to Raipur and Durg."
        },
        sources: [
          {
            label: "Bastar District Administration",
            url: "https://bastar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Jagdalpur–Chitrakote road (~38 km) connects directly via NH 30 from Raipur (~290 km). Check current local highway and weather advisories before monsoon journeys."
        },
        sources: [
          {
            label: "Bastar District Administration",
            url: "https://bastar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required for Chitrakote Falls or Jagdalpur. Kanger Valley National Park and plunge-pool boat cooperatives maintain separate local entry tickets and seasonal monsoon closures."
        },
        sources: [
          {
            label: "Bastar District · Chitrakote Waterfall",
            url: "https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "The Bastar plateau weaves deep archaeological roots and living craft lineages—from ancient Dhokra lost-wax bell-metal casting to wrought-iron craft practiced around Kondagaon and Jagdalpur."
        },
        sources: [
          {
            label: "Chhattisgarh Tourism Board",
            url: "https://tourism.cg.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Home to Gond, Maria, Muria, and Halba communities whose weekly haat markets, music, and bronze/iron craft traditions define Bastar’s identity beyond the waterfalls."
        },
        sources: [
          {
            label: "Bastar District Administration",
            url: "https://bastar.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Indravati’s broad sandstone horseshoe sits adjacent to Kanger Valley’s sal forests, limestone caves, and habitat of the Bastar Hill Myna."
        },
        sources: [
          {
            label: "Bastar District · Chitrakote Waterfall",
            url: "https://bastar.gov.in/en/tourist-place/chitrakote-waterfall/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Regional cooking features bamboo-shoot vegetable broth (aamat), steamed chana-dal bafauri, kodo millet staples, dubki kadhi, and traditional forest condiments."
        },
        sources: [
          {
            label: "Chhattisgarh Tourism Board",
            url: "https://tourism.cg.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "chhattisgarh-chitrakote-falls-citrakoot-chitar-kot-water-falls-at-bastar-chhattisgarh-98199675"
    ],
    gallery: [
      "chhattisgarh-chitrakote-falls-chitrakot-waterfall-56566787",
      "chhattisgarh-chitrakote-falls-tirathgarh-jagdalpur-bastar-94065157",
      "chhattisgarh-chitrakote-falls-dokra-from-tribes-of-bastar-dscn1172-03-99941904",
      "chhattisgarh-chitrakote-falls-chitrakot6-8482948"
    ],
    whyVisit: [
      "Plunging nearly 30 metres across a sweeping horseshoe cliff on the Indravati River, Chitrakote Falls is India’s widest waterfall—shifting dramatically with the calendar. In full monsoon, amber water fills the rim nearly 300 metres wide in mist and roar; by winter, clear blue-green streams ribbon down the basalt ledges above calm sal-lined gorges.",
      "Pair the falls with Bastar’s wider living landscape: tiered white cascades at Tirathgarh inside Kanger Valley, quiet forests protecting karst caves, and workshops in Kondagaon and Jagdalpur where artisans still cast intricate lost-wax brass Dhokra figures by hand."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Read the full crescent from the upper viewpoints",
          body: "Walk the railed cliff-edge decks at sunrise and late afternoon as mist catches changing light across the gorge."
        },
        {
          title: "Visit Tirathgarh Falls & Kanger Valley",
          body: "Continue south of Jagdalpur to see the multi-tiered cascade dropping into forested limestone country; check monsoon cave closures locally."
        },
        {
          title: "Support certified Bastar Dhokra artisans",
          body: "Visit established cooperatives in Kondagaon or Kumharpara to learn how beeswax coils and clay molds produce each unique brass casting."
        },
        {
          title: "Check boat-cooperative access at the base",
          body: "In calmer post-monsoon and winter months, local boatmen run short basin crossings—confirm live river-safety notices and lifejacket use."
        },
        {
          title: "Approach weekly haat markets respectfully",
          body: "Observe daily community trade calmly and always obtain clear consent before photographing individuals."
        }
      ],
      nearby: [
        {
          id: "tirathgarh-falls",
          blurb: "Multi-tiered waterfall inside Kanger Valley south of Jagdalpur."
        },
        {
          id: "kanger-valley-national-park",
          blurb: "Dense sal forest and limestone cave biosphere reserve."
        },
        {
          id: "araku-valley",
          blurb: "Eastern Ghats coffee hills linked via the scenic K–K rail line east."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Cliff-edge cottages & Jagdalpur bases",
            body: "State-run Dandami cottages sit directly above the river rim, while Jagdalpur city offers broader hotel options 38 km east."
          }
        ],
        eat: [
          {
            title: "Aamat, bafauri & millet meals",
            body: "Look for local Chhattisgarhi and Bastar kitchens serving steamed dal bafauri, bamboo-shoot broth, and dubki kadhi."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Stay strictly behind gorge railings",
          body: "Indravati currents and wet basalt ledges are dangerous year-round, especially during sudden upstream monsoon surges. Do not swim or wade near the rim."
        },
        {
          title: "Practice respectful indigenous photography",
          body: "Treat Bastar communities and weekly markets with dignity—ask permission before taking photographs and buy crafts directly from verified artisans."
        },
        {
          title: "Prepare for spray & wet rock steps",
          body: "Bring rain protection, waterproof pouches for electronics, and grip-soled shoes during monsoon and post-monsoon visits."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Hire taxis or local buses from Jagdalpur (38 km) for Chitrakote, Tirathgarh, and Kondagaon craft stops.",
        ferryRoutes: "The K–K rail line via Araku Valley to Visakhapatnam offers one of India’s most scenic approaches; confirm regional JGB flights before booking.",
        acclimatisation: "Give separate unhurried half-days to Chitrakote rim, Kanger Valley/Tirathgarh, and artisan cooperatives."
      }
    },
    nearby: [
      "tirathgarh-falls",
      "kanger-valley-national-park",
      "araku-valley"
    ]
  },
  {
    id: "old-goa",
    status: "published",
    tier: "standard",
    title: "Old Goa",
    name: "Old Goa",
    state: "goa",
    region: "West",
    treasures: [
      "culture",
      "stories"
    ],
    treasureTags: [
      "culture",
      "stories"
    ],
    moods: [
      "Cathedrals",
      "Laterite",
      "Riverfront"
    ],
    tagline: "Whitewashed domes, unplastered laterite spires, and calm Mandovi bends upriver from Panaji.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "1 to 2 days",
      bestSeason: "November to February",
      nearestAirport: "Goa Dabolim (GOI) / Manohar Mopa (GOX)",
      nearestRailway: "Karmali (KRMI) / Madgaon (MAO)",
      languages: [
        "Konkani",
        "English",
        "Marathi",
        "Hindi"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "November to February brings dry breezes and mild sun suited to walking between the churches and hill ruins. Early December includes the Feast of St. Francis Xavier; monsoon turns the laterite ruins deeply green with heavy rain.",
          months: [
            11,
            12,
            1,
            2
          ]
        },
        sources: [
          {
            label: "UNESCO · Churches and Convents of Goa (234)",
            url: "https://whc.unesco.org/en/list/234/"
          },
          {
            label: "Goa Tourism",
            url: "https://goa-tourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Goa International Airport (Dabolim) / Manohar (Mopa)",
          iata: "GOI",
          city: "Dabolim / Mopa",
          summary: "Dabolim (GOI, ~26 km southwest) is closest to Old Goa; Manohar Airport at Mopa (GOX, ~42 km north) adds major domestic and international routes."
        },
        sources: [
          {
            label: "North Goa District Administration",
            url: "https://northgoa.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Karmali Railway Station (KRMI)",
          summary: "Konkan Railway stop ~3–5 km from the heritage lawns; express services also halt at Madgaon (MAO) and Thivim (THVM)."
        },
        sources: [
          {
            label: "North Goa District Administration",
            url: "https://northgoa.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "About 9 km east of Panaji along the Mandovi River. Regular state buses, ferries, and local taxis connect Panaji, Ribandar, and Divar Island smoothly."
        },
        sources: [
          {
            label: "North Goa District Administration",
            url: "https://northgoa.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Active churches welcome visitors outside Mass schedules with modest attire; confirm ASI museum hours (historically closed Fridays) and current exhibition notices on arrival."
        },
        sources: [
          {
            label: "UNESCO · Churches and Convents of Goa (234)",
            url: "https://whc.unesco.org/en/list/234/"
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
          summary: "Inscribed as UNESCO Site #234 in 1986, the Churches and Convents of Goa preserve 16th- and 17th-century Manueline, Mannerist, and Baroque monuments—including the Basilica of Bom Jesus, Se Cathedral, Church of St. Cajetan, and the ruined belfry of St. Augustine."
        },
        sources: [
          {
            label: "UNESCO · Churches and Convents of Goa (234)",
            url: "https://whc.unesco.org/en/list/234/"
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
          summary: "Once the bustling 16th-century river capital, Old Goa remains a living Catholic pilgrimage hub where Konkani choirs, seasonal feasts, and neighboring village ferries anchor daily rhythm."
        },
        sources: [
          {
            label: "Goa Tourism",
            url: "https://goa-tourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "The Mandovi estuary, khazan bunds, and mangroves surrounding Ribandar and Divar Island support coastal fishing canoes and diverse riverine birdlife."
        },
        sources: [
          {
            label: "North Goa District Administration",
            url: "https://northgoa.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Surrounding Panaji and Ribandar kitchens pair wood-fired Goan poi bread with coconut-based fish curries, sorpotel, vegetarian khatkhate, and layered bebinca."
        },
        sources: [
          {
            label: "Goa Tourism",
            url: "https://goa-tourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "goa-old-goa-front-elevation-of-basilica-of-bom-jesus-152249538"
    ],
    gallery: [
      "goa-old-goa-old-goa-se-cathedral-2-101265562",
      "goa-old-goa-old-goa-church-of-st-augustine-101265568",
      "goa-old-goa-church-of-st-cajetan-old-goa-goa-img-0192-82707888",
      "goa-old-goa-panaji-goa-india-fishing-boats-mandovi-river-96460765"
    ],
    whyVisit: [
      "A short drive upriver from Panaji, Goa’s quiet former capital shifts the tempo completely from coastal beaches to palm-framed lawns and monumental stone. Unplastered red laterite gives the Basilica of Bom Jesus its weathered warmth across from Se Cathedral’s broad whitewashed nave, while the soaring Corinthian dome of St. Cajetan catches bright coastal light inside.",
      "Follow the hill path up to St. Augustine’s solitary ruined tower, then drop down to the Mandovi riverbank where small wooden canoes still cross beside Divar Island. Read together, these cloisters, ferries, and Konkani neighborhood bakeries reveal five centuries of Indo-Portuguese craft."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk the Basilica of Bom Jesus & Se Cathedral",
          body: "Start before mid-morning to read the carved laterite facade of Bom Jesus and the vaulted stillness across the lawn in Se Cathedral."
        },
        {
          title: "Look up beneath St. Cajetan’s coffered dome",
          body: "Step inside the quiet church north of the main square to see its sunlit white dome and serene geometric interior."
        },
        {
          title: "Climb Monte Santo to St. Augustine’s Tower",
          body: "Walk among excavated convent walls and the towering laterite belfry rising calmly above surrounding palms."
        },
        {
          title: "Pause at the ASI Museum & St. Francis of Assisi",
          body: "Explore carved hero stones, wooden paneling, and regional portraits adjacent to Se Cathedral."
        },
        {
          title: "Cross the Mandovi toward Divar Island",
          body: "Take the short public river ferry for unhurried views of traditional villas, paddy bunds, and canoe-lined banks."
        }
      ],
      nearby: [
        {
          id: "panaji",
          blurb: "Goa’s riverside capital and Fontainhas quarter ~9 km west."
        },
        {
          id: "divar-island",
          blurb: "Quiet river island across the Mandovi ferry."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Panaji, Fontainhas & Ribandar stays",
            body: "Boutique Indo-Portuguese houses west of Old Goa put morning visits within 15 minutes before day-tour buses arrive."
          }
        ],
        eat: [
          {
            title: "Goan poi, xitt-kodi & traditional bakeries",
            body: "Stop at local Konkani kitchens and bakeries in Ribandar and Panaji for fresh fish curry, poi bread, and layered bebinca."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Respect active worship & dress codes",
          body: "Cover shoulders and knees inside active churches, keep voices low during Mass, and refrain from flash photography inside sanctuaries."
        },
        {
          title: "Check December feast & museum schedules",
          body: "The Feast of St. Francis Xavier in early December brings large pilgrim gatherings and road diversions; check ASI museum closure days beforehand."
        },
        {
          title: "Walk slowly between midday shadows",
          body: "Bring water, hats, and breathable clothing for crossing the wide open lawns between the hill tower and riverfront square."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Kadamba buses, metered taxis, and scooters connect Panaji and karmali station easily; public river ferries cross to Divar Island from Old Goa’s north wharf.",
        ferryRoutes: "Check local ferry queue timings if taking a scooter across to Divar; pedestrians board easily.",
        acclimatisation: "Pair a calm morning monument walk with afternoon Fontainhas lanes or a slow ferry loop."
      }
    },
    nearby: [
      "panaji",
      "divar-island"
    ]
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
    id: "netarhat",
    status: "published",
    tier: "standard",
    title: "Netarhat",
    name: "Netarhat",
    state: "jharkhand",
    region: "East",
    treasures: [
      "nature",
      "places"
    ],
    treasureTags: [
      "nature",
      "places"
    ],
    moods: [
      "Pine Plateau",
      "Waterfalls",
      "Offbeat"
    ],
    tagline: "Misty pine avenues, red-laterite sunsets, and sal-shaded cascades across the Pat plateau.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Birsa Munda Airport, Ranchi (IXR)",
      nearestRailway: "Ranchi (RNC) / Lohardaga (LAD)",
      languages: [
        "Hindi",
        "Nagpuri",
        "Kurukh",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March offers crisp plateau mornings, bright skies for sunrise/sunset horizons, and cool nights at ~1,100 m. Monsoon turns surrounding waterfalls lush while demanding care on wet ghat bends.",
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
            label: "Jharkhand Tourism",
            url: "https://tourism.jharkhand.gov.in/"
          },
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Birsa Munda Airport",
          iata: "IXR",
          city: "Ranchi",
          summary: "Roughly 155 km southeast (~4–5 hours via Lohardaga or Gumla) with regular national flights."
        },
        sources: [
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Ranchi Junction (RNC) / Lohardaga (LAD)",
          summary: "Ranchi (~153 km) handles broad-gauge express trains; Lohardaga (~85 km) is a closer regional line stop."
        },
        sources: [
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Climbs forested ghat bends from Ranchi via Lohardaga and Ghaghra onto the Chotanagpur Pat plateau; daytime driving is strongly preferred."
        },
        sources: [
          {
            label: "Jharkhand Tourism",
            url: "https://tourism.jharkhand.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required for Netarhat, Magnolia Point, or Upper Ghaghri. Separate Forest Department entry tickets apply for Betla National Park."
        },
        sources: [
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Long associated with Munda, Oraon, and Asur communities across the Pat plateau, Netarhat also retains historic pine plantations and a noted residential school campus founded after independence."
        },
        sources: [
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Quiet forested hamlets around Latehar celebrate seasonal Sarhul and Karma harvest gatherings rooted in sacred sal groves and communal drum rhythms."
        },
        sources: [
          {
            label: "Jharkhand Tourism",
            url: "https://tourism.jharkhand.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Sitting on a high laterite mesa overlooking the North Koel basin, the plateau connects sal woodland corridors toward Betla National Park and dramatic granite escarpment waterfalls including Lodh and Hundru."
        },
        sources: [
          {
            label: "Latehar District Administration",
            url: "https://latehar.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Simple Jharkhandi meals pair wood-fired rotis and steamed rice with crispy dhuska, lentil stews, and seasonal monsoon forest mushrooms (rugra)."
        },
        sources: [
          {
            label: "Jharkhand Tourism",
            url: "https://tourism.jharkhand.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "jharkhand-netarhat-netarhat-pine-forest-197728550"
    ],
    gallery: [
      "jharkhand-netarhat-sunset-in-netarhatt-jharkhand-51928531",
      "jharkhand-netarhat-beautyfull-scene-of-betla-park-jharkhand-51928529",
      "jharkhand-netarhat-hundru-falls-jharkhand-india-5-153645060",
      "jharkhand-netarhat-koel-river-at-betla-park-59740161"
    ],
    whyVisit: [
      "Far removed from crowded Himalayan circuits, Netarhat rests calmly atop a forested laterite mesa in western Jharkhand. Morning fog drifts straight through planted pine avenues, and at dusk the horizon from Magnolia Point peels open in layered blue and amber silhouettes across the Chotanagpur hills.",
      "Pair the plateau’s stillness with surrounding river country: quiet woodland trails toward Upper Ghaghri, the wide sandy bend of the North Koel River bordering Betla National Park, and granite-ledge waterfalls like Lodh and Hundru scattered across the Ranchi–Latehar plateau."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk the pine forest avenues at dawn",
          body: "Start early before valley fog lifts from the tall straight trunks and red-earth paths along the plateau rim."
        },
        {
          title: "Watch dusk from Magnolia Sunset Point",
          body: "Head 10 km west in late afternoon for clear layered views over the valley escarpment."
        },
        {
          title: "Follow the trail to Upper Ghaghri & Lodh Falls",
          body: "Combine the shaded forest stream near town with longer day runs toward Lodh Falls or Hundru Falls."
        },
        {
          title: "Visit Betla & the North Koel riverbed",
          body: "Check current Forest Department safari timings and closed monsoon months before visiting Betla National Park."
        },
        {
          title: "Travel respectfully past tribal hamlets",
          body: "Move quietly, keep music off, and seek clear permission before photographing people in local villages."
        }
      ],
      nearby: [
        {
          id: "betla-national-park",
          blurb: "Palamau forested sanctuary and North Koel riverbank ~95 km north."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "JTDC Prabhat Vihar & plateau lodges",
            body: "Book ahead for winter weekends—rim cottages offer direct sunrise light and peaceful forest evenings."
          }
        ],
        eat: [
          {
            title: "Homestyle Jharkhandi thalis & dhuska",
            body: "Order freshly cooked lodge meals featuring local greens, lentils, dhuska, and seasonal rugra."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Drive in daylight & carry cash",
          body: "Mobile coverage and ATM availability thin out above the ghats; travel from Ranchi before dark and check local weather notices."
        },
        {
          title: "Pack layers for cool plateau nights",
          body: "Temperatures drop markedly after dusk compared to Ranchi—bring sweaters or light jackets from October through February."
        },
        {
          title: "Leave forests spotless",
          body: "Pack out all bottles and food wrappers from pine avenues, viewpoints, and waterfall rocks."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Hiring a dedicated car from Ranchi makes exploring Magnolia Point, Upper Ghaghri, and Betla effortless.",
        ferryRoutes: "Ranchi airport (IXR) and rail junction (RNC) offer the most reliable nationwide connections.",
        acclimatisation: "Allow two calm nights on the plateau to soak up both mist-filled dawns and sunset horizons."
      }
    },
    nearby: [
      "betla-national-park"
    ]
  },
  {
    id: "khajuraho",
    status: "published",
    tier: "standard",
    title: "Khajuraho",
    name: "Khajuraho",
    state: "madhya-pradesh",
    region: "Central",
    treasures: [
      "places",
      "culture",
      "stories"
    ],
    treasureTags: [
      "places",
      "culture",
      "stories"
    ],
    moods: [
      "Nagara Spires",
      "Sculpture",
      "Canyon"
    ],
    tagline: "Clustered sandstone spires, quiet Jain precincts, and volcanic gorges across Bundelkhand.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Khajuraho Airport (HJR)",
      nearestRailway: "Khajuraho Railway Station (KURJ)",
      languages: [
        "Hindi",
        "Bundeli",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings mild sunny days suited to walking the open temple precincts; February hosts the Khajuraho Dance Festival. April to June is intensely hot.",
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
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          },
          {
            label: "UNESCO · Khajuraho Group of Monuments (240)",
            url: "https://whc.unesco.org/en/list/240/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Khajuraho Airport",
          iata: "HJR",
          city: "Khajuraho",
          summary: "About 5 km from the Western Group with seasonal domestic flights connecting Delhi and Varanasi."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Khajuraho Railway Station (KURJ)",
          summary: "Around 5–7 km from the temples with links to Jhansi, Delhi, and Kanpur; Mahoba, Satna, and Jhansi serve as broader rail junctions."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "NH 39 links Khajuraho to Panna (~45 km), Satna (~117 km), Orchha (~170 km), and Jhansi (~175 km) by bus and taxi."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "The ASI manages the ticketed Western Group of Monuments (check current online ticketing and sunrise-to-sunset hours); Eastern Jain and Southern groups welcome visitors separately. Active worship continues at Matangeshwar Temple."
        },
        sources: [
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          },
          {
            label: "UNESCO · Khajuraho Group of Monuments (240)",
            url: "https://whc.unesco.org/en/list/240/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Built largely between 950 and 1050 CE under the Chandela dynasty, the Khajuraho Group of Monuments (UNESCO #240) preserves Hindu and Jain Nagara temples celebrated for clustered shikharas and deeply sculpted friezes."
        },
        sources: [
          {
            label: "UNESCO · Khajuraho Group of Monuments (240)",
            url: "https://whc.unesco.org/en/list/240/"
          },
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Annual classical dance performances in February set Bharatanatyam, Kathak, and Odissi against illuminated stone terraces, highlighting Khajuraho’s enduring rhythmic link to Bundelkhand arts."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "East of town, the Ken River cuts through crystalline pink-and-dark volcanic granite at Raneh Falls beside the dry-deciduous forests of Panna."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Bundelkhandi meals feature roasted daal bafla, spiced buttermilk bara, broken-wheat maheri, and morning jalebi paired with rabri."
        },
        sources: [
          {
            label: "Madhya Pradesh Tourism · Khajuraho",
            url: "https://www.mptourism.com/destination-khajuraho.html"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "madhya-pradesh-khajuraho-kandariya-mahadeva-temple-khajuraho-madhya-pradesh-india-002-186361431"
    ],
    gallery: [
      "madhya-pradesh-khajuraho-western-group-of-temples-khajuraho-20-51930797",
      "madhya-pradesh-khajuraho-lakshmana-temple-in-khajuraho-123588190",
      "madhya-pradesh-khajuraho-raneh-falls-madhya-pradesh-32-126969576",
      "madhya-pradesh-khajuraho-parsvanatha-temple-side-5-khajuraho-51642142"
    ],
    whyVisit: [
      "Rising from open fields in Bundelkhand, Khajuraho’s tenth- and eleventh-century temples are best understood as architecture in motion. Built under the Chandela rulers, cascading miniature towers lift Kandariya Mahadeva and Lakshmana upward like sandstone peaks, wrapped in bands of musicians, ascetics, celestial dancers, and everyday human craft.",
      "Step beyond the ticketed Western lawns and the town rewards patience. The Eastern Group’s Jain Parsvanatha Temple displays extraordinary horizontal relief work in peaceful courtyards, and twenty kilometres away the Ken River drops cleanly into the multi-toned volcanic canyon of Raneh Falls."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk the Western Group in soft dawn light",
          body: "Start at sunrise when angled light reveals deep relief across Kandariya Mahadeva, Lakshmana, and Devi Jagdambi."
        },
        {
          title: "Explore the Eastern Group Jain temples",
          body: "Cycle or take an e-rickshaw to Parsvanatha and Adinatha for calm courtyards and densely detailed sandstone tiers."
        },
        {
          title: "Visit the Southern Group & ASI Museum",
          body: "Pair Duladeo and Chaturbhuj temples with carved fragments archived inside the archaeological museum."
        },
        {
          title: "Take an afternoon run to Raneh Falls",
          body: "See the Ken River canyon’s pink, grey, and dark granite walls ~20 km east of town; confirm seasonal water flow and forest gate timings."
        },
        {
          title: "Catch the February Dance Festival",
          body: "Verify annual program dates if visiting late winter to experience classical dance staged against the illuminated temple precinct."
        }
      ],
      nearby: [
        {
          id: "raneh-falls",
          blurb: "Volcanic granite canyon along the Ken River ~20 km east."
        },
        {
          id: "panna-national-park",
          blurb: "Dry deciduous tiger reserve and vulture habitat ~45 km away."
        },
        {
          id: "orchha",
          blurb: "Medieval Betwa River palaces and cenotaphs ~170 km west."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "MP Tourism gardens & village guesthouses",
            body: "Choose quiet properties walking distance from the Western Group or family-run homestays in the old village."
          }
        ],
        eat: [
          {
            title: "Bundelkhandi daal bafla & sweets",
            body: "Try ghee-bathed wheat bafla with spiced lentils, savory bara, and warm bazaar jalebi."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Preserve fragile sandstone carvings",
          body: "Never touch, lean against, or climb carved plinths. Check ASI guidelines before using tripods or specialized camera gear."
        },
        {
          title: "Respect active worship at Matangeshwar",
          body: "Remove shoes, dress modestly, and keep voices low inside the living Shiva temple."
        },
        {
          title: "Pack sun gear & slip-on shoes",
          body: "Exposed stone terraces heat quickly even in mild winter months; carry water and easy footwear for multiple temple thresholds."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Bicycles and e-rickshaws link the Western, Eastern, and Southern groups easily; hire a local taxi for Raneh Falls and Panna.",
        ferryRoutes: "Verify seasonal HJR flight frequency and direct KURJ trains via Jhansi or Satna.",
        acclimatisation: "Give two days across all three temple groups plus half a day at Raneh Falls canyon."
      }
    },
    nearby: [
      "raneh-falls",
      "panna-national-park",
      "orchha"
    ]
  },
  {
    id: "ajanta-ellora",
    status: "published",
    tier: "standard",
    title: "Ajanta and Ellora",
    name: "Ajanta and Ellora",
    state: "maharashtra",
    region: "West",
    treasures: [
      "culture",
      "stories",
      "places"
    ],
    treasureTags: [
      "culture",
      "stories",
      "places"
    ],
    moods: [
      "Rock-Cut",
      "Murals",
      "UNESCO"
    ],
    tagline: "Volcanic basalt cliffs hollowed into gilded fresco halls and monolithic temples.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Chhatrapati Sambhajinagar / Aurangabad (IXU)",
      nearestRailway: "Aurangabad (AWB) / Jalgaon (JL)",
      languages: [
        "Marathi",
        "Hindi",
        "Urdu",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings mild, clear weather suited to exposed basalt cliffs and staircases. July to September transforms Ajanta’s Waghora gorge green with seasonal falls, though rock surfaces can be slick. April to June brings intense Deccan heat.",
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
            label: "UNESCO · Ajanta Caves (242)",
            url: "https://whc.unesco.org/en/list/242/"
          },
          {
            label: "UNESCO · Ellora Caves (243)",
            url: "https://whc.unesco.org/en/list/243/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Chhatrapati Sambhajinagar (Aurangabad) Airport",
          iata: "IXU",
          city: "Chhatrapati Sambhajinagar",
          summary: "Primary gateway ~35 km southeast of Ellora and ~100 km southwest of Ajanta, connected daily to Mumbai, Delhi, and Hyderabad."
        },
        sources: [
          {
            label: "Maharashtra Tourism (MTDC)",
            url: "https://www.maharashtratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Aurangabad (AWB) / Jalgaon Junction (JL)",
          summary: "Aurangabad serves both complexes smoothly; Jalgaon Junction (~58 km north of Ajanta) offers a closer broad-gauge railhead for Ajanta alone."
        },
        sources: [
          {
            label: "Maharashtra Tourism (MTDC)",
            url: "https://www.maharashtratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Ellora lies ~30 km northwest of Chhatrapati Sambhajinagar past Daulatabad Fort, while Ajanta lies ~100 km northeast on NH 753F. State buses and day taxis link both reliably."
        },
        sources: [
          {
            label: "Maharashtra Tourism (MTDC)",
            url: "https://www.maharashtratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Both UNESCO sites are managed by the ASI. Check live ticket rates online prior to travel. Plan weekly closures carefully: Ajanta closes on Mondays and Ellora closes on Tuesdays. Private vehicles park at Ajanta T-Point/Fardapur for official shuttle transfers."
        },
        sources: [
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          },
          {
            label: "UNESCO · Ellora Caves (243)",
            url: "https://whc.unesco.org/en/list/243/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Ajanta (UNESCO #242) comprises 30 Buddhist rock-cut caves carved between the 2nd century BCE and 6th century CE preserving fragile mineral murals. Ellora (UNESCO #243) gathers Buddhist, Hindu, and Jain shrines side by side, anchored by the monolithic Kailasa Temple (Cave 16)."
        },
        sources: [
          {
            label: "UNESCO · Ajanta Caves (242)",
            url: "https://whc.unesco.org/en/list/242/"
          },
          {
            label: "UNESCO · Ellora Caves (243)",
            url: "https://whc.unesco.org/en/list/243/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "The surrounding Deccan city preserves Himroo brocade weaving, Paithani silk traditions, and historic Bidriware craft shops alongside centuries of Buddhist, Hindu, Jain, and Sufi heritage."
        },
        sources: [
          {
            label: "Maharashtra Tourism (MTDC)",
            url: "https://www.maharashtratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Both complexes sit inside sculpted Deccan trap basalt ravines and seasonal monsoon drainage basins; keep steps clear, avoid touching stone surfaces, and pack out all litter."
        },
        sources: [
          {
            label: "UNESCO · Ajanta Caves (242)",
            url: "https://whc.unesco.org/en/list/242/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Chhatrapati Sambhajinagar kitchens are noted for slow-cooked naan qalia alongside regional Marathwada jowar bhakri, spiced peanut chutneys, and pithla."
        },
        sources: [
          {
            label: "Maharashtra Tourism (MTDC)",
            url: "https://www.maharashtratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "maharashtra-ajanta-ellora-courtyard-and-mahabharata-reliefs-at-the-kailasa-temple-ellora-01-175855418"
    ],
    gallery: [
      "maharashtra-ajanta-ellora-cave-26-ajanta-25862598",
      "maharashtra-ajanta-ellora-ellora-caves-india-rock-cut-monastery-temple-caves-97156050",
      "maharashtra-ajanta-ellora-paintings-on-the-wall-of-cave-1-ajanta-caves-maharashtra-india-07-170727701",
      "maharashtra-ajanta-ellora-buddhist-monks-inside-premises-of-ajanta-caves-maharashtra-india-22-171967961"
    ],
    whyVisit: [
      "Ajanta and Ellora belong together as a single astonishing dialogue in basalt. At Ajanta, thirty Buddhist chaitya halls and monasteries hug a horseshoe bend of the Waghora gorge, sheltering two-thousand-year-old mineral murals of Bodhisattvas and Jataka narratives glowing softly in filtered cave light.",
      "Cross the plateau toward Ellora and the discipline shifts from painting to monumental excavation: Buddhist, Hindu, and Jain sanctuaries share one unbroken cliff face, culminating in Cave 16—the Kailasa Temple, carved top-down from living rock without assembling a single separate stone block."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Stand inside the Kailasa Temple (Cave 16) at Ellora",
          body: "Trace the Mahabharata relief panels around the courtyard base, then follow the upper rock trail for a bird’s-eye look into the monolithic pit."
        },
        {
          title: "Study the Bodhisattva murals of Ajanta Caves 1 & 2",
          body: "Give your eyes a moment to adapt to regulated low-lux lighting so Padmapani, Vajrapani, and ceiling motifs emerge without flash."
        },
        {
          title: "Walk the vaulted rib-work of Ajanta Cave 26 & Ellora Cave 10",
          body: "Compare how rock-cut carpenters reproduced wooden beams and stupas in solid volcanic stone."
        },
        {
          title: "Continue north to Ellora’s Jain group (Indra Sabha)",
          body: "Leave time for the quieter northern end of Ellora where intricate pillars and freestanding monolithic elephants remain remarkably crisp."
        },
        {
          title: "Pair Ellora with Daulatabad Fort",
          body: "Pause at the hilltop Devagiri citadel along the return road to Chhatrapati Sambhajinagar."
        }
      ],
      nearby: [
        {
          id: "daulatabad-fort",
          blurb: "Steep medieval hilltop fortress on the Ellora road."
        },
        {
          id: "lonar-crater",
          blurb: "Basalt meteorite impact crater lake east in Buldhana district."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Chhatrapati Sambhajinagar hotels or MTDC Fardapur",
            body: "City hotels balance both complexes comfortably; staying near Fardapur puts you at Ajanta’s earliest shuttle."
          }
        ],
        eat: [
          {
            title: "Naan qalia & Marathwada bhakri",
            body: "Sample the city’s signature slow-simmered qalia and crisp jowar flatbreads after full cave days."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Mind Monday & Tuesday closures",
          body: "Ajanta is closed on Mondays and Ellora on Tuesdays. Plan consecutive days carefully (Ellora Monday, Ajanta Tuesday) and verify holiday notices online."
        },
        {
          title: "No flash & zero touch on murals",
          body: "Camera flash permanently degrades Ajanta’s ancient pigments. Never lean against painted plaster or touch fragile carved reliefs."
        },
        {
          title: "Expect exposed rock steps",
          body: "Bring breathable sun protection, generous drinking water, and easy-to-slip-off shoes with grip for active shrine cave interiors."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Private vehicles park at Ajanta T-Point/Fardapur and visitors board authorized shuttle buses to the caves. At Ellora, internal park shuttles connect distant Buddhist, Hindu, and Jain groups.",
        ferryRoutes: "Daily flights (IXU) and trains (AWB/JL) feed the region cleanly; start Ajanta by 7:30 AM from Chhatrapati Sambhajinagar to cover the 100 km drive calmly.",
        acclimatisation: "Give each UNESCO complex its own unhurried day rather than combining both in a single rushed circuit."
      }
    },
    nearby: [
      "daulatabad-fort",
      "lonar-crater"
    ]
  },
  {
    id: "loktak-lake",
    status: "published",
    tier: "standard",
    title: "Loktak Lake",
    name: "Loktak Lake",
    state: "manipur",
    region: "Northeast",
    treasures: [
      "nature",
      "places"
    ],
    treasureTags: [
      "nature",
      "places"
    ],
    moods: [
      "Lakes",
      "Wetlands",
      "Offbeat"
    ],
    tagline: "Circular floating phumdi meadows and misty hills across Northeast India’s largest freshwater lake.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Imphal (IMF)",
      nearestRailway: "Jiribam (JRBM) / Dimapur (DMV)",
      languages: [
        "Meiteilon (Manipuri)",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March offers clear morning reflections across the phumdis and wintering migratory waterfowl between November and March. June–September brings heavy monsoon rain. Always check current official security advisories before planning travel to Manipur.",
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
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          },
          {
            label: "UK FCDO · India regional risks (checked 2026-12-22)",
            url: "https://www.gov.uk/foreign-travel-advice/india/regional-risks"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Bir Tikendrajit International Airport",
          iata: "IMF",
          city: "Imphal",
          summary: "Roughly 45 km north of Moirang and Sendra Island (~1.5 hours by road along NH 2/Tiddim Road), subject to active regional travel advisories."
        },
        sources: [
          {
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Jiribam (JRBM) / Dimapur (DMV)",
          summary: "Imphal lacks an active inner-city passenger terminus; Jiribam (~225 km west) and Dimapur (~215 km north in Nagaland) serve as distant railheads."
        },
        sources: [
          {
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Linked south from Imphal along Tiddim Road (NH 2) through Bishnupur to Moirang (~45 km). Inter-district road conditions and security restrictions change quickly—verify official local notices beforehand."
        },
        sources: [
          {
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          },
          {
            label: "UK FCDO · India regional risks",
            url: "https://www.gov.uk/foreign-travel-advice/india/regional-risks"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Non-resident Indian citizens require an Inner Line Permit (ILP), available online at manipurilponline.mn.gov.in. Foreign nationals require current Protected Area Permit (PAP) clearance and should review active government travel warnings before booking."
        },
        sources: [
          {
            label: "Manipur ILP Official Portal",
            url: "https://manipurilponline.mn.gov.in/"
          },
          {
            label: "UK FCDO · India regional risks",
            url: "https://www.gov.uk/foreign-travel-advice/india/regional-risks"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Designated a Ramsar Wetland of International Importance (site #463) and placed on the Montreux Record, Loktak’s floating organic biomass mats (phumdis) sustain fisheries and form Keibul Lamjao National Park—the world’s only floating wildlife sanctuary and refuge of the endangered Sangai brow-antlered deer (Rucervus eldii eldii)."
        },
        sources: [
          {
            label: "Ramsar Sites Information Service · Loktak Lake (463)",
            url: "https://rsis.ramsar.org/ris/463"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Nearby Moirang preserves the Indian National Army (INA) Memorial complex marking the 1944 wartime campaign in the Manipur valley."
        },
        sources: [
          {
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Traditional Meitei kitchens feature fermented bamboo-shoot eromba, steamed lake fish, seasonal lotus-stem salads, and aromatic purple black-rice kheer (chak-hao)."
        },
        sources: [
          {
            label: "Manipur Tourism",
            url: "https://manipurtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "manipur-loktak-lake-loktak-lake-manipur-01-104414504"
    ],
    gallery: [
      "manipur-loktak-lake-loktak-lake-manipur-04-104414517",
      "manipur-loktak-lake-loktak-lake-manipur-07-104414527",
      "manipur-loktak-lake-floating-biomasses-phumdi-or-phumthi-or-phum-in-classical-meitei-languag-150952738",
      "manipur-loktak-lake-ina-memorial-moirang-manipur-12-30221194"
    ],
    whyVisit: [
      "Stretching across the southern Manipur valley near Moirang, Loktak is the largest freshwater lake in Northeast India and one of the planet’s rarest wetland ecologies. Drifting mats of woven reeds, soil, and vegetation—called phumdis in Meiteilon—create shifting rings across glassy water, anchoring fishing huts and cradling Keibul Lamjao National Park, the world’s only floating wildlife sanctuary.",
      "Beyond ecological wonder, the shore holds deep modern memory at Moirang’s INA Memorial and living Meitei food traditions. Because parts of Manipur have carried active government security advisories, treat this guide as a researched reference and confirm current official notices before planning any visit."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Check dawn reflections from Sendra ridge",
          body: "When open and safe to travel, early light reveals ring-shaped phumdi fisheries and distant valley ridges."
        },
        {
          title: "Observe Keibul Lamjao quietly from watchtowers",
          body: "Keep distance and silence inside the Ramsar sanctuary protecting the endangered Sangai brow-antlered deer."
        },
        {
          title: "Visit the INA Memorial at Moirang",
          body: "Explore the 1944 wartime exhibition and memorial statue beside the lakeside town."
        }
      ],
      nearby: [
        {
          id: "imphal",
          blurb: "State capital ~45 km north, home to Kangla Fort and Ima Keithel (check active advisories)."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Registered Moirang & Imphal lodges",
            body: "Confirm current operational status and local security guidance before booking overnight accommodation."
          }
        ],
        eat: [
          {
            title: "Eromba & chak-hao kheer",
            body: "Sample seasonal Manipuri vegetables, fermented bamboo shoots, and purple black-rice dessert."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Official travel advisory notice (checked Dec 2026)",
          body: "As of 22 December 2026, official foreign travel advisories (including UK FCDO) continue to advise against all but essential travel to Manipur. Recheck current government and local administration notices before booking flights or road transit."
        },
        {
          title: "ILP & wetland respect",
          body: "Non-resident Indians require an ILP via manipurilponline.mn.gov.in; never step onto fragile phumdis or litter inside the Ramsar reserve."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Keep noise low on non-motorized country boats and do not step onto fragile phumdis or disturb Sangai habitat.",
        ferryRoutes: "Check manipurilponline.mn.gov.in and active Ministry/foreign-office advisories close to departure before booking transfers.",
        acclimatisation: "Allow buffer time and confirm operational status of lakeside lodges and local road routes before arriving."
      }
    },
    nearby: [
      "imphal"
    ]
  },
  {
    id: "aizawl",
    status: "published",
    tier: "standard",
    title: "Aizawl",
    name: "Aizawl",
    state: "mizoram",
    region: "Northeast",
    treasures: [
      "culture",
      "places"
    ],
    treasureTags: [
      "culture",
      "places"
    ],
    moods: [
      "Mountains",
      "Ridge City",
      "Offbeat"
    ],
    tagline: "Steep ridge-top streets, choral hills, and sweeping views over the Lushai valleys.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "October to March",
      nearestAirport: "Lengpui Airport (AJL)",
      nearestRailway: "Sairang / Bairabi (BRB)",
      languages: [
        "Mizo",
        "English",
        "Hindi"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings crisp hill-ridge skies (15°C–25°C), December Christmas choirs, and Chapchar Kut in early March. June–August sees intense monsoon rains and hillside slips.",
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
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          },
          {
            label: "Incredible India · Aizawl",
            url: "https://www.incredibleindia.gov.in/en/mizoram/aizawl"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Lengpui Airport",
          iata: "AJL",
          city: "Aizawl",
          summary: "Situated ~32 km northwest (~1 hour hill drive) with direct domestic flights to Kolkata, Guwahati, Imphal, and Shillong."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Sairang / Bairabi (BRB)",
          summary: "Bairabi–Sairang broad-gauge rail links bring services closer to Aizawl near Sairang (~20 km); Silchar in Assam (~170 km north) remains a major transit option."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Connected north to Silchar via NH 306 / NH 6 (~5–6 hours by shared Sumo or cab). Steep stair-linked neighbourhoods connect Aizawl’s ridge streets."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Non-resident Indian citizens require an Inner Line Permit (ILP) via ilp.mizoram.gov.in or on arrival at Lengpui Airport and entry gates. Foreign nationals must confirm PAP eligibility and register within 24 hours in Aizawl."
        },
        sources: [
          {
            label: "Mizoram ILP Official Portal",
            url: "https://ilp.mizoram.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Mizo civic life emphasizes tlawmngaihna (selfless community service), disciplined zero-honking traffic, vibrant choral singing, and the spring bamboo festival Chapchar Kut."
        },
        sources: [
          {
            label: "Incredible India · Aizawl",
            url: "https://www.incredibleindia.gov.in/en/mizoram/aizawl"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "The Mizoram State Museum and reconstructed Reiek heritage village preserve woven puan textiles, bamboo craft, and oral histories of the Lushai hills."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Two-tiered Vantawng Falls near Thenzawl and misty sandstone cliffs atop Reiek Tlang showcase Mizoram’s forested green ridges."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Home-style Mizo cooking favours gentle boiled greens and bamboo shoots (bai), spiced rice-and-meat porridge (sawhchiar), smoked herbs, and mild fermented condiments."
        },
        sources: [
          {
            label: "Mizoram Tourism",
            url: "https://mizoramtourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "mizoram-aizawl-chaltlang-veng-view-aizawl-city-mizoram-panoramio-57271075"
    ],
    gallery: [
      "mizoram-aizawl-reiek-31019826",
      "mizoram-aizawl-on-the-heart-of-the-serene-land-58631096",
      "mizoram-aizawl-tuirihiau-falls-mizoram-49801258",
      "mizoram-aizawl-vantawng-waterfall-mizoram-india-64143076"
    ],
    whyVisit: [
      "Clinging to a knife-edge ridge at 1,132 metres, Aizawl reads unlike any other state capital in India. Colourful timber-and-concrete houses cascade down misty slopes above the Tlawng valley, knitted together by stairways, zero-honking lane discipline, and crisp mountain air.",
      "Step beyond the city’s white marble Solomon’s Temple and ethnography galleries toward Reiek Tlang’s windswept ridge and the plunging emerald gorge of Vantawng Falls near Thenzawl—two landscapes that show how tightly Mizo life stays tied to forest and hill."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk Reiek Tlang heritage village & peak",
          body: "Drive ~29 km west for mist-swept sandstone bluffs, traditional Mizo thatch dwellings, and broad valley panoramas."
        },
        {
          title: "Visit Solomon’s Temple & Mizoram State Museum",
          body: "Pair the white marble sanctuary outside town with ethnographic exhibits on puan textiles and bamboo craft."
        },
        {
          title: "Day trip to Vantawng Falls near Thenzawl",
          body: "View Mizoram’s highest two-tiered waterfall framed by dense green gorge walls."
        },
        {
          title: "Watch dusk from Durtlang Hills",
          body: "See lights flicker along Aizawl’s central spine as valley fog climbs at sunset."
        }
      ],
      nearby: [
        {
          id: "reiek",
          blurb: "Forested peak and traditional Mizo village 29 km west of Aizawl."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Chaltlang & Zarkawt ridge lodges",
            body: "Central hilltop stays offer walkable market access and broad views across the Tlawng valley."
          }
        ],
        eat: [
          {
            title: "Bai, sawhchiar & bamboo shoots",
            body: "Try comforting boiled vegetable bai, herb-scented rice porridge, and home-brewed black tea."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Apply for e-ILP before flying",
          body: "Complete ilp.mizoram.gov.in online ahead of arrival to breeze past Lengpui Airport verification."
        },
        {
          title: "Plan around quiet Sundays",
          body: "Most shops, offices, and eateries close across Aizawl on Sundays—arrange meals and transfers Saturday evening."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Keep digital and printed copies of your Mizoram ILP ready at Lengpui Airport and district entry checkpoints.",
        ferryRoutes: "Respect no-honking traffic norms on steep ridge streets and plan around quiet Sunday shop closures.",
        acclimatisation: "Ask permission before photographing worshippers or choir services, and allow extra time on winding hill drives."
      }
    },
    nearby: [
      "reiek"
    ]
  },
  {
    id: "kohima",
    status: "published",
    tier: "standard",
    title: "Kohima",
    name: "Kohima",
    state: "nagaland",
    region: "Northeast",
    treasures: [
      "culture",
      "stories"
    ],
    treasureTags: [
      "culture",
      "stories"
    ],
    moods: [
      "Mountains",
      "Heritage",
      "Offbeat"
    ],
    tagline: "Terraced Angami hills, wartime memory, and living conservation villages.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "October to May (Hornbill Dec 1–10)",
      nearestAirport: "Dimapur (DMU)",
      nearestRailway: "Dimapur (DMV)",
      languages: [
        "Tenyidie",
        "Nagamese",
        "English",
        "Hindi"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to May brings dry ridge skies and crisp mornings (~1,440 m elevation). December 1–10 hosts the Hornbill Festival at Kisama Heritage Village; June–September brings lush Dzukou lilies alongside heavy monsoon rains.",
          months: [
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
            label: "Nagaland Tourism",
            url: "https://tourism.nagaland.gov.in/"
          },
          {
            label: "Incredible India · Kohima",
            url: "https://www.incredibleindia.gov.in/en/nagaland/kohima"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Dimapur Airport",
          iata: "DMU",
          city: "Dimapur",
          summary: "Nagaland’s sole civil airport (~70 km northwest, 2.5–3.5 hours uphill via NH 29) with flights to Kolkata and Guwahati."
        },
        sources: [
          {
            label: "Dimapur District Administration",
            url: "https://dimapur.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Dimapur Railway Station (DMV)",
          summary: "Broad-gauge railhead ~70 km northwest linking Guwahati, Kolkata, and New Delhi; shared taxis climb NH 29 directly to Kohima."
        },
        sources: [
          {
            label: "Dimapur District Administration",
            url: "https://dimapur.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Linked uphill from Dimapur via NH 29 (~70 km). Local taxis connect Kohima to Khonoma (~20 km west) and Kisama (~12 km south)."
        },
        sources: [
          {
            label: "Kohima District Administration",
            url: "https://kohima.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Non-indigenous Indian citizens require an Inner Line Permit (ILP) issued through ilp.nagaland.gov.in or state facilitation desks. Foreign visitors should confirm current registration rules with the Foreigners Registration Officer on arrival."
        },
        sources: [
          {
            label: "Nagaland Tourism",
            url: "https://tourism.nagaland.gov.in/"
          },
          {
            label: "Kohima District Administration",
            url: "https://kohima.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Maintained by the Commonwealth War Graves Commission on Garrison Hill, Kohima War Cemetery commemorates Allied soldiers who halted the 1944 Battle of Kohima—remembered by the epitaph carved on the 2nd Division memorial."
        },
        sources: [
          {
            label: "Commonwealth War Graves Commission · Kohima",
            url: "https://www.cwgc.org/visit-us/find-cemeteries-memorials/cemetery-details/2066900/kohima-war-cemetery/"
          },
          {
            label: "Kohima District Administration",
            url: "https://kohima.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "West of Kohima, Khonoma’s community-led sanctuary protects Tragopan habitat and traditional alder-based agroforestry where terraced wet-rice fields climb wooded hillsides."
        },
        sources: [
          {
            label: "Nagaland Tourism",
            url: "https://tourism.nagaland.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Angami morung gateways, ceremonial handwoven shawls, and the annual December Hornbill gathering at Kisama preserve distinct traditions across Nagaland’s recognized tribes."
        },
        sources: [
          {
            label: "Incredible India · Kohima",
            url: "https://www.incredibleindia.gov.in/en/nagaland/kohima"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Angami and Naga kitchens centre on smoked meats with fermented bamboo shoot or axone (fermented soybean), comforting galho rice porridge, wild greens, and Naga king chili."
        },
        sources: [
          {
            label: "Nagaland Tourism",
            url: "https://tourism.nagaland.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "nagaland-kohima-kohima-city-30017139"
    ],
    gallery: [
      "nagaland-kohima-kohima-war-cemetery-34-142911937",
      "nagaland-kohima-breathtaking-beauty-of-dzukou-valley-in-manipur-nagaland-border-edit-167262514",
      "nagaland-kohima-the-gateway-to-kisama-heritage-village-nagaland-171132843",
      "nagaland-kohima-handloom-and-craft-pavilion-kisama-heritage-village-nagaland-171132847"
    ],
    whyVisit: [
      "Set along high ridges overlooking terraced Angami rice fields, Kohima holds extraordinary depth per mile: the quiet terraced lawns of the 1944 Kohima War Cemetery, living community conservation in Khonoma—famous across India for protecting its forests and alder farms—and the sweeping dwarf-bamboo amphitheatre of Dzukou Valley.",
      "Approach slowly and respectfully: spend an afternoon talking with village hosts rather than rushing between checkpoints, and let Naga craft, food, and oral history set the rhythm."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk the Kohima War Cemetery",
          body: "Move quietly across Garrison Hill’s stepped terraces, stone markers, and the historic 1944 epitaph."
        },
        {
          title: "Explore Khonoma Green Village",
          body: "Walk stone alleys, morung gates, and alder-shaded terraced paddies with a local Angami guide (~20 km west)."
        },
        {
          title: "Trek into Dzukou Valley",
          body: "Hike from Viswema or Jakhama trailheads to rolling 2,450 m bamboo meadows and winding cold streams."
        },
        {
          title: "Visit Kisama Heritage Village",
          body: "See traditional architecture representing Nagaland’s tribes, busiest during Hornbill Festival (Dec 1–10)."
        }
      ],
      nearby: [
        {
          id: "khonoma",
          blurb: "Community conservation village of terraced paddies and stone gateways 20 km west."
        },
        {
          id: "dzukou-valley",
          blurb: "High-altitude meadow basin along the Nagaland–Manipur ridge."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Kohima town & Khonoma homestays",
            body: "Community-run stays in Khonoma support local conservation and bring direct access to morning terraced views."
          }
        ],
        eat: [
          {
            title: "Galho, axone & smoked greens",
            body: "Sample comforting rice-and-vegetable galho alongside fermented soybean or bamboo-shoot stews."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Secure ILP & December stays early",
          body: "Book lodgings months ahead for Hornbill Festival week and keep printed ILP copies handy."
        },
        {
          title: "Ask before photographing villagers",
          body: "Seek consent before photographing individuals, morungs, or ceremonial attire; follow local village rules in Khonoma."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Confirm current ILP submission guidelines via Nagaland Tourism and ilp.nagaland.gov.in prior to departure.",
        ferryRoutes: "Shared taxis climb NH 29 from Dimapur (DMU/DMV); book Hornbill Festival transfers and rooms months ahead.",
        acclimatisation: "Hire a local guide for Dzukou Valley, pace steep ridge trails carefully, and pack rain gear and reusable water bottles."
      }
    },
    nearby: [
      "khonoma",
      "dzukou-valley"
    ]
  },
  {
    id: "konark",
    status: "published",
    tier: "standard",
    title: "Konark",
    name: "Konark",
    state: "odisha",
    region: "East",
    treasures: [
      "culture",
      "stories",
      "places"
    ],
    treasureTags: [
      "culture",
      "stories",
      "places"
    ],
    moods: [
      "Kalinga Stone",
      "Sun Chariot",
      "Craft"
    ],
    tagline: "A colossal stone solar chariot poised beside Bay of Bengal breezes and Pattachitra villages.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "1 to 2 days",
      bestSeason: "October to February",
      nearestAirport: "Bhubaneswar (BBI)",
      nearestRailway: "Puri (PURI) / Bhubaneswar (BBS)",
      languages: [
        "Odia",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to February brings dry coastal breezes and mild light suited to the exposed khondalite stone precinct; December hosts the Konark Dance Festival. Summers are hot and humid; July–October carries cyclone and monsoon risks.",
          months: [
            10,
            11,
            12,
            1,
            2
          ]
        },
        sources: [
          {
            label: "Odisha Tourism · Konark",
            url: "https://odishatourism.gov.in/"
          },
          {
            label: "UNESCO · Sun Temple, Konârak (246)",
            url: "https://whc.unesco.org/en/list/246/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Biju Patnaik International Airport",
          iata: "BBI",
          city: "Bhubaneswar",
          summary: "Roughly 65 km northwest via Pipili and Gop with regular domestic routes across India."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Puri Railway Station (PURI)",
          summary: "Closest major railhead (~35 km southwest along Marine Drive); Bhubaneswar (BBS, ~65 km) serves wider express corridors."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Linked to Puri along the scenic Puri–Konark Marine Drive (~35 km) and to Bhubaneswar via NH 316 and SH 13."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Check current ASI online ticketing and sunrise-to-sunset hours for the Sun Temple; verify museum closure days (historically Fridays) locally."
        },
        sources: [
          {
            label: "Archaeological Survey of India (ASI)",
            url: "https://www.asi.nic.in/"
          },
          {
            label: "UNESCO · Sun Temple, Konârak (246)",
            url: "https://whc.unesco.org/en/list/246/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Built in the 13th century under King Narasimhadeva I, Konark Sun Temple (UNESCO #246) renders Surya’s cosmic chariot in khondalite stone on twenty-four carved wheels pulled by seven stone horses."
        },
        sources: [
          {
            label: "UNESCO · Sun Temple, Konârak (246)",
            url: "https://whc.unesco.org/en/list/246/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Nearby heritage craft villages preserve Odia Pattachitra cloth scroll painting (Raghurajpur) and appliqué textile work (Pipili), while classical Odissi dance anchors December’s festival season."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Casuarina shelterbelts and coastal dune systems line Chandrabhaga Beach and the Balukhand–Konark Wildlife Sanctuary; observe cyclone warnings and keep coastal dunes plastic-free."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Coastal Odia kitchens prepare vegetable dalma, mustard-spiced fish curries, pakhala fermented rice in warm months, and caramelized baked chhena poda."
        },
        sources: [
          {
            label: "Odisha Tourism",
            url: "https://odishatourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "odisha-konark-konark-sun-temple-puri-district-odisha-india-178873944"
    ],
    gallery: [
      "odisha-konark-wheel-engraved-in-the-13th-century-built-konark-sun-temple-in-orissa-ind-178874997",
      "odisha-konark-13th-century-stone-curvings-at-konark-sun-temple-puri-district-odisha-in-187732649",
      "odisha-konark-raghurajpur-pattachitra-odisha-46794539",
      "odisha-konark-remnants-of-chariot-horses-at-konark-sun-temple-28028170"
    ],
    whyVisit: [
      "Raised in the thirteenth century by King Narasimhadeva I of the Eastern Ganga dynasty, Konark imagines the Sun Temple as a monumental sandstone chariot poised to roll east toward the Bay of Bengal. Even with its main sanctum fallen, the soaring Jagamohana hall, twenty-four intricately carved sundial wheels, and stone war horses standing guard hold extraordinary architectural gravity.",
      "Give the coast around Konark room to breathe beyond the monument lawn: Chandrabhaga Beach greets dawn three kilometres east, and inland toward Puri the heritage lanes of Raghurajpur shelter chitrakars painting fine natural-pigment Pattachitra scrolls."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Arrive at dawn along the eastern axis",
          body: "First light hits the Natamandira steps and chariot wheels cleanly before midday glare flattens the khondalite reliefs."
        },
        {
          title: "Read the twenty-four carved wheels & horses",
          body: "Look closely at axle medallions, musicians, seasonal motifs, and the sandstone war-horse plinths guarding the stairs."
        },
        {
          title: "Walk Chandrabhaga Beach at sunrise",
          body: "Take a quiet morning stroll along the casuarina-lined shoreline 3 km from the temple precinct."
        },
        {
          title: "Visit Raghurajpur Pattachitra village",
          body: "Meet family painters working on treated cotton cloth and palm leaves along the lane toward Puri; ask before photographing artworks."
        },
        {
          title: "Explore the ASI Archaeological Museum",
          body: "View finely carved chlorite fragments and sculptures recovered from the site (verify current weekly closure day)."
        }
      ],
      nearby: [
        {
          id: "puri",
          blurb: "Coastal temple town ~35 km southwest along Marine Drive."
        },
        {
          id: "bhubaneswar",
          blurb: "State capital and Kalinga temple heritage ~65 km northwest."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Konark & Marine Drive coastal stays",
            body: "Staying near Chandrabhaga or Konark grants quiet dawn access; Puri and Bhubaneswar expand hotel choice."
          }
        ],
        eat: [
          {
            title: "Odia dalma, mustard fish & chhena poda",
            body: "Order home-style coastal Odia thalis alongside fresh baked chhena poda from local confectioners."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Never climb carved plinths",
          body: "Salt-weathered khondalite is fragile; keep hands off intricate wheel spokes and relief carvings."
        },
        {
          title: "Check coastal cyclone & surf notices",
          body: "Bay of Bengal weather shifts swiftly between late monsoon and autumn; heed posted swimming restrictions at Chandrabhaga."
        },
        {
          title: "Pair early temple light with inland craft",
          body: "Visit the open stone plaza at dawn and spend hotter midday hours indoors at the museum or Raghurajpur verandas."
        }
      ],
      practicalGuide: {
        houseboatAccess: "OSRTC buses, shared autos, and taxis link Konark cleanly to Puri and Bhubaneswar; Raghurajpur is a short detour off the Puri road.",
        ferryRoutes: "Bhubaneswar airport (BBI) and Puri railhead (PURI) anchor Odisha’s Golden Triangle circuit smoothly.",
        acclimatisation: "Allow one calm overnight to catch both sunrise light on the chariot and an unhurried visit to Raghurajpur."
      }
    },
    nearby: [
      "puri",
      "bhubaneswar"
    ]
  },
  {
    id: "gangtok",
    status: "published",
    tier: "standard",
    title: "Gangtok",
    name: "Gangtok",
    state: "sikkim",
    region: "Northeast",
    treasures: [
      "places",
      "nature",
      "food"
    ],
    treasureTags: [
      "places",
      "nature",
      "food"
    ],
    moods: [
      "Mountains",
      "Monasteries",
      "Tea & Food"
    ],
    tagline: "Cloud-draped monastery ridges beneath the distant crest of Kangchenjunga.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "4 to 5 days",
      bestSeason: "March to May & October to December",
      nearestAirport: "Bagdogra (IXB) / Pakyong (PYG)",
      nearestRailway: "New Jalpaiguri (NJP)",
      languages: [
        "Nepali",
        "Sikkimese (Bhutia)",
        "Lepcha",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "March to May brings spring rhododendron blooms (10°C–22°C); October to mid-December offers the clearest autumn light across Kangchenjunga. High passes see heavy snow in winter; June–September brings heavy monsoon rain.",
          months: [
            3,
            4,
            5,
            10,
            11,
            12
          ]
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          },
          {
            label: "Incredible India · Gangtok",
            url: "https://www.incredibleindia.gov.in/en/sikkim/gangtok"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Bagdogra Airport (IXB) / Pakyong (PYG)",
          iata: "IXB",
          city: "Siliguri / Pakyong",
          summary: "Bagdogra (IXB, ~124 km south, 4–5 hours uphill) is the most reliable gateway; Pakyong Airport (PYG, ~31 km) serves weather-dependent regional flights."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "New Jalpaiguri Junction (NJP)",
          summary: "Broad-gauge railhead ~120 km south in Siliguri with regular express trains from Kolkata, New Delhi, Guwahati, and Mumbai."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Connected to Siliguri/NJP along NH 10 beside the Teesta gorge; monitor landslide and road-work notices during monsoon and post-monsoon repairs."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Indian citizens need no permit for Gangtok town, but require a Protected Area Permit (PAP) via registered operators for Tsomgo Lake, Baba Mandir, and Nathula Pass (Voter ID, Passport, or Driving Licence—Aadhaar/PAN are not accepted for Nathula). Foreign visitors require a Sikkim ILP/RAP; Nathula is restricted to Indian citizens."
        },
        sources: [
          {
            label: "Sikkim Tourism · PAP Rules",
            url: "https://sikkimtourism.gov.in/Public/TravellerEssentials/pap"
          }
        ],
        lastVerified: "2026-12-22"
      },
      altitude: {
        value: {
          base: {
            label: "Gangtok town",
            elevation: "1,650 m"
          },
          highPoint: {
            label: "Nathula Pass",
            elevation: "4,310 m"
          },
          advice: "Gangtok sits around 1,650 m; day trips climb swiftly to Tsomgo Lake (3,750 m) and Nathula Pass (4,310 m). Spend at least one night acclimatising in town before ascending."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Founded in 1958, the Namgyal Institute of Tibetology safeguards rare Lepcha, Tibetan, and Sanskrit manuscripts, thangkas, and ritual bronzes alongside neighbouring Do-drul Chorten and Rumtek Monastery."
        },
        sources: [
          {
            label: "Incredible India · Gangtok",
            url: "https://www.incredibleindia.gov.in/en/sikkim/gangtok"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Sikkim enforces statewide organic agriculture and strict bans on single-use plastic water bottles across high-altitude routes such as Tsomgo Lake."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Sikkimese kitchens blend Nepali, Bhutia, and Lepcha staples: steamed momos, fermented leafy gundruk soup, pork phagshapa with dried radish, nettle soup, and warm millet tongba."
        },
        sources: [
          {
            label: "Sikkim Tourism",
            url: "https://sikkimtourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "sikkim-gangtok-view-of-gangtok-city-from-ropeway-74942168"
    ],
    gallery: [
      "sikkim-gangtok-rumtek-monastery-05-77581213",
      "sikkim-gangtok-tsomgo-lake-alias-tsongmo-lake-or-changgu-lake-in-east-sikkim-02-148880563",
      "sikkim-gangtok-namgyal-institute-of-tibetology-front-panorama-69355556",
      "sikkim-gangtok-kangchenjunga-from-gangtok-72645236"
    ],
    whyVisit: [
      "Spilling down a misty eastern Himalayan ridge at 1,650 metres, Gangtok unites walkable hill-town ease with centuries-old Sikkimese Buddhist learning. On clear autumn mornings the summit walls of Kangchenjunga glow amber above terraced cedar roofs, before clouds gather along the Teesta gorge.",
      "Step off pedestrian-only MG Marg into quieter hillside sanctuaries: the carved red-and-timber facade of the Namgyal Institute of Tibetology, prayer wheels turning softly around Rumtek Monastery across the valley, and winding roads rising toward glacial Tsomgo Lake."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Explore the Namgyal Institute of Tibetology",
          body: "Browse rare Himalayan manuscripts, thangkas, and ritual crafts in a striking traditional building set in forested grounds."
        },
        {
          title: "Visit Rumtek Monastery & Do-drul Chorten",
          body: "Cross the valley to Rumtek’s historic Karma Kagyu seat and walk clockwise past Do-drul’s 108 prayer wheels."
        },
        {
          title: "Watch dawn light on Kangchenjunga",
          body: "Head out early to Tashi View Point or clear ridge terraces before morning mist hides the snowline."
        },
        {
          title: "Ascend to Tsomgo Lake (with PAP)",
          body: "Arrange permits a day prior through a registered operator; skip plastic bottles in the alpine reserve."
        },
        {
          title: "Stroll pedestrian-only MG Marg",
          body: "Enjoy unhurried evening walks, bakeries, and Sikkimese kitchens without vehicle traffic."
        }
      ],
      nearby: [
        {
          id: "rumtek",
          blurb: "Major Karma Kagyu monastery across the Rani Khola valley (~23 km)."
        },
        {
          id: "darjeeling",
          blurb: "Historic tea ridge ~100 km southwest via the Teesta river corridor."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Development Area & ridge stays",
            body: "Pick quieter hillside guesthouses overlooking the Rumtek slope or walkable central hotels near MG Marg."
          }
        ],
        eat: [
          {
            title: "Phagshapa, gundruk & thukpa",
            body: "Warm up with fermented mustard-green gundruk, nettle soup, handmade momos, and local buckwheat snacks."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Bring non-Aadhaar ID for Nathula permits",
          body: "Carry original Passport, Voter ID, or Driving Licence plus passport photos; Nathula Pass is closed Mondays and Tuesdays."
        },
        {
          title: "Skip single-use plastics",
          body: "Sikkim strictly restricts packaged plastic water bottles—carry a refillable flask on high-altitude excursions."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Verify current PAP/RAP procedures and road status directly on sikkimtourism.gov.in before arranging high-pass drives.",
        ferryRoutes: "Shared taxis and private vehicles link Bagdogra (IXB) and NJP to Gangtok via NH 10 along the Teesta gorge.",
        acclimatisation: "Spend at least one calm night at 1,650 m before ascending to Tsomgo (3,750 m) or Nathula (4,310 m)."
      }
    },
    nearby: [
      "rumtek",
      "darjeeling"
    ]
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
    id: "agartala",
    status: "published",
    tier: "standard",
    title: "Agartala",
    name: "Agartala",
    state: "tripura",
    region: "Northeast",
    treasures: [
      "culture",
      "places"
    ],
    treasureTags: [
      "culture",
      "places"
    ],
    moods: [
      "Heritage",
      "Palaces",
      "Offbeat"
    ],
    tagline: "White royal domes, lakeside water palaces, and quiet Tripuri heritage.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to March",
      nearestAirport: "Maharaja Bir Bikram Airport (IXA)",
      nearestRailway: "Agartala (AGTL)",
      languages: [
        "Bengali",
        "Kokborok",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March brings mild, clear weather (10°C–25°C) suited to Ujjayanta Palace gardens, boat rides across Rudrasagar Lake to Neermahal, and woodland walks in Sepahijala. June–September brings heavy monsoon rain.",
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
            label: "Tripura Tourism",
            url: "https://tripuratourism.gov.in/"
          },
          {
            label: "Incredible India · Agartala",
            url: "https://www.incredibleindia.gov.in/en/tripura/agartala"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Maharaja Bir Bikram Airport",
          iata: "IXA",
          city: "Agartala",
          summary: "Located ~12 km northwest (~25–30 minutes by taxi) with direct flights to Kolkata, Guwahati, Bengaluru, and New Delhi."
        },
        sources: [
          {
            label: "West Tripura District Administration",
            url: "https://westtripura.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Agartala Railway Station (AGTL)",
          summary: "Broad-gauge terminal ~5 km south of central Agartala with express trains connecting Guwahati, Kolkata, and New Delhi."
        },
        sources: [
          {
            label: "West Tripura District Administration",
            url: "https://westtripura.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Linked northeast to Assam via NH 8 across wooded hills, with smooth state roads reaching Sepahijala (~25 km), Udaipur (~55 km), and Neermahal (~53 km south)."
        },
        sources: [
          {
            label: "Tripura Tourism",
            url: "https://tripuratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No Inner Line Permit is required for Indian or foreign visitors travelling to Agartala, Ujjayanta Palace, Neermahal, Sepahijala, or Udaipur. Standard ticket counters operate at heritage sites and boat jetties."
        },
        sources: [
          {
            label: "Tripura Tourism",
            url: "https://tripuratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Completed in 1901 by Maharaja Radha Kishore Manikya and named by Rabindranath Tagore, Ujjayanta Palace houses the Tripura State Museum, pairing Mughal-inspired water gardens with royal silverware and Kokborok textile collections."
        },
        sources: [
          {
            label: "West Tripura District Administration",
            url: "https://westtripura.nic.in/"
          },
          {
            label: "Tripura Tourism",
            url: "https://tripuratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "At Udaipur (~55 km south), the sixteenth-century Tripura Sundari (Matabari) temple stands beside Kalyan Sagar tank as one of the region’s most revered historic shrines, complementing northern Tripura’s rock-carved Unakoti reliefs."
        },
        sources: [
          {
            label: "Gomati District Administration",
            url: "https://gomati.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Sepahijala Wildlife Sanctuary south of Agartala protects moist deciduous woodland, migratory wetland birds, and native primates including the Phayre’s leaf monkey."
        },
        sources: [
          {
            label: "Sepahijala District Administration",
            url: "https://sepahijala.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Tripura blends indigenous Kokborok mui borok dishes—steamed greens, fresh bamboo shoots, and fermented berma condiments—with classic Bengali fish curries and local milk sweets."
        },
        sources: [
          {
            label: "Tripura Tourism",
            url: "https://tripuratourism.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "tripura-agartala-right-facade-of-ujjayanta-palace-agartala-tripura-06-169021971"
    ],
    gallery: [
      "tripura-agartala-neer-mahal-the-water-palace-of-tripura-06-177638413",
      "tripura-agartala-hindu-dieties-on-unakoti-hills-tripura-india-106572254",
      "tripura-agartala-tripura-sundari-temple-45844262",
      "tripura-agartala-forests-invoking-to-be-explored-37515970"
    ],
    whyVisit: [
      "Graceful and unhurried, Agartala preserves the architectural legacy of the Manikya dynasty across quiet tree-lined avenues. The gleaming white domes of Ujjayanta Palace—named by Rabindranath Tagore—anchor wide reflecting lawns and the Tripura State Museum, while short drives south lead to Neermahal floating in Rudrasagar Lake and the curved terracotta roof of Tripura Sundari Temple at Udaipur.",
      "Give a full day to the forest canopy of Sepahijala or venture north toward Unakoti’s cliff-carved Shaivite reliefs; Tripura rewards travellers who prefer calm, deeply rooted cultural encounters over hurried itineraries."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Tour Ujjayanta Palace & State Museum",
          body: "Stroll formal water gardens and explore royal artifacts, terracotta sculptures, and Kokborok handloom textiles."
        },
        {
          title: "Boat across Rudrasagar Lake to Neermahal",
          body: "Visit the 1930 red-and-cream water palace (~53 km south), blending Hindu and Islamic pavilions."
        },
        {
          title: "Visit Tripura Sundari Temple at Udaipur",
          body: "See the revered 1501 curved-roof terracotta shrine beside calm Kalyan Sagar waters."
        },
        {
          title: "Walk Sepahijala Wildlife Sanctuary",
          body: "Spot woodland canopy birds and primates along shaded forest roads 25 km south of town."
        }
      ],
      nearby: [
        {
          id: "neermahal",
          blurb: "1930 royal lake palace on Rudrasagar Lake, 53 km south."
        },
        {
          id: "unakoti",
          blurb: "Monumental cliff-carved rock reliefs in northern Tripura (~145 km northeast)."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Central Agartala & Sagarmahal",
            body: "Choose city stays near Ujjayanta Palace or lakeside rooms at Sagarmahal near Neermahal."
          }
        ],
        eat: [
          {
            title: "Mui borok & Bengali-Tripuri plates",
            body: "Ask for traditional bamboo-shoot mui borok, seasonal greens, and fresh freshwater fish curries."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Verify museum & ferry timings",
          body: "Ujjayanta Palace Museum closes Mondays; aim to reach Melaghar before late afternoon for Rudrasagar boat crossings."
        },
        {
          title: "Respect temple customs",
          body: "Dress modestly and observe queue and photography rules at Tripura Sundari Temple."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Reach Melaghar well before late afternoon to catch official Rudrasagar Lake boat crossings to Neermahal.",
        ferryRoutes: "Pre-arranged day taxis combine Sepahijala, Neermahal, and Udaipur comfortably in one loop from Agartala.",
        acclimatisation: "Pace outdoor palace and sanctuary walks during milder morning and late-afternoon hours."
      }
    },
    nearby: [
      "neermahal",
      "unakoti"
    ]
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
    id: "darjeeling",
    status: "published",
    tier: "standard",
    title: "Darjeeling",
    name: "Darjeeling",
    state: "west-bengal",
    region: "East",
    treasures: [
      "places",
      "nature",
      "food"
    ],
    treasureTags: [
      "places",
      "nature",
      "food"
    ],
    moods: [
      "Kangchenjunga",
      "Tea Ridges",
      "Heritage Rail"
    ],
    tagline: "Narrow-gauge steam whistles, muscatel tea slopes, and dawn alpenglow on Kangchenjunga.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "March to May & October to December",
      nearestAirport: "Bagdogra Airport (IXB)",
      nearestRailway: "New Jalpaiguri (NJP) / DHR",
      languages: [
        "Nepali",
        "Bengali",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to December brings crisp blue skies and the clearest views of Kangchenjunga; March to May brings flowering hills and first-flush tea plucking. Monsoon brings dense mist and landslide risk.",
          months: [
            3,
            4,
            5,
            10,
            11,
            12
          ]
        },
        sources: [
          {
            label: "Darjeeling District · Tourism",
            url: "https://darjeeling.gov.in/tourist-places/"
          },
          {
            label: "Incredible India · Darjeeling",
            url: "https://www.incredibleindia.gov.in/en/west-bengal/darjeeling"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Bagdogra Airport",
          iata: "IXB",
          city: "Siliguri",
          summary: "Situated in the Terai plains (~90 km south via NH 110 / Rohini / Pankhabari hill roads) with frequent domestic flights."
        },
        sources: [
          {
            label: "Darjeeling District · How to Reach",
            url: "https://darjeeling.gov.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "New Jalpaiguri (NJP) / Darjeeling Himalayan Railway",
          summary: "NJP (~88 km south) handles nationwide trains; the narrow-gauge DHR connects NJP upward and runs Darjeeling–Ghum joyrides."
        },
        sources: [
          {
            label: "Darjeeling District · How to Reach",
            url: "https://darjeeling.gov.in/how-to-reach/"
          },
          {
            label: "UNESCO · Mountain Railways of India (944)",
            url: "https://whc.unesco.org/en/list/944/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Multiple hill routes climb from Siliguri (NH 110 via Kurseong, Rohini, Pankhabari). Check landslide and traffic advisories during monsoon."
        },
        sources: [
          {
            label: "Darjeeling District · How to Reach",
            url: "https://darjeeling.gov.in/how-to-reach/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No permits are required for Darjeeling town or Kurseong. Treks inside Singalila National Park (Sandakphu–Phalut) require Forest Department entry permits and registered guides at Manebhanjan."
        },
        sources: [
          {
            label: "Darjeeling District · Tourist Places",
            url: "https://darjeeling.gov.in/tourist-places/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "The Darjeeling Himalayan Railway (UNESCO #944), opened in the 1880s, loops steeply through hill bazaars and Batasia Loop using historic steam and diesel locomotives."
        },
        sources: [
          {
            label: "UNESCO · Mountain Railways of India (944)",
            url: "https://whc.unesco.org/en/list/944/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Nepali, Bhutia, Lepcha, Tibetan, and Bengali traditions shape Chowrasta Mall, hillside gompas, bakeries, and renowned GI-protected Darjeeling tea estates."
        },
        sources: [
          {
            label: "Incredible India · Darjeeling",
            url: "https://www.incredibleindia.gov.in/en/west-bengal/darjeeling"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Sitting above 2,000 m on Eastern Himalayan ridges supporting red panda conservation at Padmaja Naidu Park and adjacent Singalila cloud forests. Strict bans apply to single-use plastics."
        },
        sources: [
          {
            label: "Darjeeling District · Tourist Places",
            url: "https://darjeeling.gov.in/tourist-places/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Known worldwide for aromatic first- and second-flush muscatel teas alongside hand-crimped momos, hot thukpa broth, sel roti with alu dum, and churpee cheese."
        },
        sources: [
          {
            label: "Incredible India · Darjeeling",
            url: "https://www.incredibleindia.gov.in/en/west-bengal/darjeeling"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "west-bengal-darjeeling-morning-sunlight-on-kangchenjunga-summit-view-from-darjeeling-west-benga-49409435"
    ],
    gallery: [
      "west-bengal-darjeeling-batasia-loop-in-the-mist-134477650",
      "west-bengal-darjeeling-darjeeling-india-tea-plantations-in-mountains-106327124",
      "west-bengal-darjeeling-toy-train-by-paramanu-sarkar-01-166949830",
      "west-bengal-darjeeling-the-sultan-of-tea-49334545"
    ],
    whyVisit: [
      "Clinging to a steep Eastern Himalayan ridge above two thousand metres, Darjeeling rewards dawn risers with rose-gold light sweeping across Kangchenjunga’s massive flank. Downhill, manicured tea gardens drop into layered valleys of cloud while the narrow-gauge Darjeeling Himalayan Railway threads cheerfully through hillside villages and Batasia Loop.",
      "Beyond viewpoints, Darjeeling is a layered living hill town where Nepali, Lepcha, Bhutia, Tibetan, and colonial histories share Chowrasta’s pedestrian promenade. Walk an established tea estate during plucking season, pause inside quiet hilltop monasteries, and linger over unadorned first-flush tea."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Catch Kangchenjunga dawn from Tiger Hill",
          body: "Check overnight sky clarity and dress warmly before heading to the high ridge overlook for first mountain light."
        },
        {
          title: "Ride the DHR Toy Train around Batasia Loop",
          body: "Book UNESCO-listed Darjeeling–Ghum joyrides early via IRCTC during peak spring and autumn seasons."
        },
        {
          title: "Walk a historic tea estate & tasting room",
          body: "Visit working gardens such as Happy Valley or estate bungalows to trace plucking, withering, and muscatel processing."
        },
        {
          title: "Visit Padmaja Naidu Park & HMI Museum",
          body: "Learn about Eastern Himalayan red panda and snow leopard conservation alongside mountaineering history."
        },
        {
          title: "Stroll Chowrasta Mall at dusk",
          body: "Follow the pedestrian ridge promenade past bookshops, wool stalls, and heritage bakeries as valley lights brighten."
        }
      ],
      nearby: [
        {
          id: "kurseong",
          blurb: "Misty tea ridge and historic schools ~30 km south."
        },
        {
          id: "kalimpong",
          blurb: "Botanical nurseries and monasteries above the Teesta ~50 km east."
        },
        {
          id: "gangtok",
          blurb: "Sikkim’s ridge capital linked across the Teesta valley."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Ridge heritage hotels, estate bungalows & homestays",
            body: "Choose walkable town guesthouses near Chowrasta or quiet tea-garden bungalows lower in the valleys."
          }
        ],
        eat: [
          {
            title: "Muscatel teas, momos & thukpa",
            body: "Taste single-estate first-flush teas straight alongside steamed momos, spiced dalle khursani, and warming noodle soup."
          }
        ]
      },
      travellerNotes: [
        {
          title: "No single-use plastics in the hills",
          body: "Carry refillable bottles and cloth bags; strict local rules restrict disposable plastics across Darjeeling and Singalila."
        },
        {
          title: "Keep clear of moving DHR tracks",
          body: "The toy train shares mountain road edges—never step onto rails or lean out of open doorways for photographs."
        },
        {
          title: "Pack layered mountain gear",
          body: "Pre-dawn Tiger Hill temperatures drop sharply even in sunny months; carry warm fleece, wind shell, and walking shoes with grip."
        }
      ],
      practicalGuide: {
        houseboatAccess: "The town center is compact and best walked; shared jeeps and local taxis connect distant estates and Tiger Hill.",
        ferryRoutes: "Pre-paid taxis and NBSTC buses climb from Bagdogra (IXB) and NJP in roughly 3 to 3.5 hours depending on road flow.",
        acclimatisation: "Pace early mornings gently across 3 to 4 days, reserving buffer time for hill weather."
      }
    },
    nearby: [
      "kurseong",
      "kalimpong",
      "gangtok"
    ]
  },
  {
    id: "havelock-island",
    status: "published",
    tier: "standard",
    title: "Havelock Island",
    name: "Havelock Island (Swaraj Dweep)",
    state: "andaman-and-nicobar-islands",
    region: "Islands",
    treasures: [
      "places",
      "nature"
    ],
    treasureTags: [
      "places",
      "nature"
    ],
    moods: [
      "Coral Reefs",
      "Rainforest Coast",
      "Island"
    ],
    tagline: "Rainforest-backed white crescents, tidal mangroves, and living Andaman coral shelves.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "November to April",
      nearestAirport: "Sri Vijaya Puram / Port Blair (IXZ)",
      nearestRailway: "None (air & sea only)",
      languages: [
        "Bengali",
        "Hindi",
        "Tamil",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "November to April brings calm seas, reliable inter-island catamarans, and clear reef visibility. June to September brings strong southwest monsoon swells and frequent ferry disruptions.",
          months: [
            11,
            12,
            1,
            2,
            3,
            4
          ]
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Veer Savarkar International Airport",
          iata: "IXZ",
          city: "Sri Vijaya Puram (Port Blair)",
          summary: "Connected directly to major Indian cities; continue onward to Swaraj Dweep (Havelock) via a 90–150 minute ferry."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "None on the archipelago",
          summary: "The islands have no rail link; visitors arrive via IXZ flights or mainland passenger vessels before boarding inter-island ferries."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "State DSS ferries and private catamarans link Sri Vijaya Puram with Swaraj Dweep Jetty; book ahead in peak winter. Paved island roads serve Govind Nagar, Vijaynagar, and Radhanagar."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Indian citizens carry valid photo ID (not PAN) for ferries; most foreign nationals are exempt from Restricted Area Permits for Swaraj Dweep with a valid visa (check current nationality exclusions). Entry to Tribal Reserves and Nicobar Islands is strictly prohibited."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Renamed Swaraj Dweep, the island sits across the channel from Sri Vijaya Puram’s historic Cellular Jail and coastal heritage sites marking the archipelago’s modern history."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Settler communities of Bengali, Tamil, Telugu, and Ranchi origins shape island fishing jetties, markets, and cuisine alongside strictly protected indigenous reserves elsewhere in the archipelago."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Tall mahua and gurjan rainforest canopies meet mangrove tidal fringes and fragile hard-coral gardens. Never stand on coral, touch marine life, or leave plastic along shorelines."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Small local kitchens pair freshly landed reef fish and crab curries with coconut, Bengali-influenced lentils, and tropical fruit."
        },
        sources: [
          {
            label: "Andaman & Nicobar Administration",
            url: "https://www.and.nic.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "andaman-and-nicobar-islands-havelock-island-havelock-island-radhanagar-beach-before-sunset-andaman-islands-102119668"
    ],
    gallery: [
      "andaman-and-nicobar-islands-havelock-island-havelock-island-mangrove-tree-on-the-beach-andaman-islands-102119646",
      "andaman-and-nicobar-islands-havelock-island-kalapathar-beach-50667938-71366814",
      "andaman-and-nicobar-islands-havelock-island-elephant-beach-havelock-island-20154918",
      "andaman-and-nicobar-islands-havelock-island-natural-bridge-neil-island-andaman-india-47892668"
    ],
    whyVisit: [
      "Known officially as Swaraj Dweep, Havelock meets the Bay of Bengal where towering rainforest literally touches pale sand. At sunset, Radhanagar opens into a wide clean arc backed by mahua trees; at dawn, lone coastal mangroves and bright wooden boats anchor quiet shallow bays along the eastern shore.",
      "Just beneath the surface, coral gardens off Elephant Beach and nearby Shaheed Dweep reveal living reefs and natural limestone sea arches shaped by tidal surge. Travel lightly—refill water bottles, respect reef-safe buoyancy, and leave protected tribal reserve laws completely unchallenged."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk Radhanagar Beach before sunset",
          body: "Follow the pale crescent arc past tall coastal trees, leaving time to exit designated swim zones before dusk whistles."
        },
        {
          title: "Snorkel or dive responsibly off Elephant Beach",
          body: "Use licensed dive operators practicing no-touch buoyancy and reef-safe sunscreen."
        },
        {
          title: "Greet sunrise along Kalapathar shoreline",
          body: "Quiet early light catches black rock outcrops and yellow wooden fishing boats in shallow turquoise water."
        },
        {
          title: "Take a morning excursion to Shaheed Dweep",
          body: "Combine the 45-minute catamaran south with low-tide walks to the Natural Coral Bridge."
        },
        {
          title: "Paddle mangrove creeks at high tide",
          body: "Guided early kayaks move quietly through sheltered tidal roots without disturbing coastal wildlife."
        }
      ],
      nearby: [
        {
          id: "neil-island",
          blurb: "Quieter sister island (Shaheed Dweep) ~45 min south by ferry."
        },
        {
          id: "port-blair",
          blurb: "Capital gateway (Sri Vijaya Puram) ~90 min southwest."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Govind Nagar & Vijaynagar eco-cottages",
            body: "Stay along the calm east coast for easy jetty transfers and quick scooter access to Radhanagar."
          }
        ],
        eat: [
          {
            title: "Fresh reef catch & local cafés",
            body: "Favor seasonal local fish curries, Bengali home meals, and tender coconuts."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Buffer ferry & flight connections",
          body: "Sea weather shifts unexpectedly; never book tight same-day flights out of IXZ right after returning from the islands."
        },
        {
          title: "Protect living corals & mangroves",
          body: "Never stand on corals, collect shells, or discard plastic bottles on beaches or jetties."
        },
        {
          title: "Observe Tribal Reserve prohibitions",
          body: "Entry, contact, and photography involving protected indigenous communities are strictly illegal under Andaman regulations."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Book DSS or private catamarans early in winter; scooters and local autos cover paved island roads easily.",
        ferryRoutes: "Check live sea-weather advisories and jetty reporting times the evening prior to sailing.",
        acclimatisation: "Reserve at least three nights so transfers never crowd reef mornings and unhurried sunsets."
      }
    },
    nearby: [
      "neil-island",
      "port-blair"
    ]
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
    id: "diu",
    status: "published",
    tier: "standard",
    title: "Diu",
    name: "Diu",
    state: "dadra-and-nagar-haveli-and-daman-and-diu",
    region: "West",
    treasures: [
      "places",
      "culture"
    ],
    treasureTags: [
      "places",
      "culture"
    ],
    moods: [
      "Sea Fort",
      "Limestone Caves",
      "Island"
    ],
    tagline: "Sandstone sea bastions, quarried limestone caverns, and quiet Arabian Sea coves.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "2 to 3 days",
      bestSeason: "October to February",
      nearestAirport: "Diu Airport (DIU)",
      nearestRailway: "Veraval Junction (VRL) / Delvada (DVA)",
      languages: [
        "Gujarati",
        "Hindi",
        "English"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to February offers dry breezes and mild coastal light across Diu Fort’s ramparts and Nagoa Beach. Summer turns hot and humid, and June–September brings heavy Arabian Sea monsoon swells.",
          months: [
            10,
            11,
            12,
            1,
            2
          ]
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Diu Airport",
          iata: "DIU",
          city: "Diu",
          summary: "Compact island airstrip near Nagoa Beach with regional connections depending on airline schedule; Rajkot (HSR) and Ahmedabad (AMD) offer broader networks."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Veraval Junction (VRL) / Delvada (DVA)",
          summary: "Veraval (~90 km west) is the primary broad-gauge hub for trains from Ahmedabad and Mumbai; Delvada (~8 km on the mainland) handles limited regional services."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "Road bridges link Diu directly to Gujarat’s Saurashtra coast via Una and Veraval. Bicycles and scooters make exploring the compact island straightforward."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "No travel permits are required. Diu Fort, St. Paul’s Church, and Naida Caves welcome visitors daily; confirm current restoration or museum hours on arrival."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Sixteenth-century Diu Fort anchors the island’s maritime history alongside the carved Baroque facade of St. Paul’s Church, St. Thomas Museum, and historic havelis tucked inside the old walled town."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Gujarati coastal fishing traditions meet centuries of Indo-Portuguese architecture, visible from busy Vanakbara harbour mornings to quiet church squares and lime-washed alleys."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Limestone cliffs, tidal creeks, and sandy crescents like Nagoa sit directly on the open Arabian Sea; respect surf advisories and carry reusable bottles away from beaches and caves."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Harborfront kitchens serve fresh Saurashtra coastal seafood alongside Gujarati vegetarian thalis and simple island breakfast snacks."
        },
        sources: [
          {
            label: "Diu District Administration",
            url: "https://diu.gov.in/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "dadra-and-nagar-haveli-and-daman-and-diu-diu-diu-img-122681691"
    ],
    gallery: [
      "dadra-and-nagar-haveli-and-daman-and-diu-diu-naida-caves-l-diu-60529821",
      "dadra-and-nagar-haveli-and-daman-and-diu-diu-st-paul-church-diu-001-81967588",
      "dadra-and-nagar-haveli-and-daman-and-diu-diu-nagoa-beach-2-diu-60380872",
      "dadra-and-nagar-haveli-and-daman-and-diu-diu-sea-of-diu-gujarat-49613982"
    ],
    whyVisit: [
      "A slender tidal island off Gujarat’s Saurashtra coast, Diu carries its maritime past lightly. Pastel Gujarati merchant lanes sit a short walk from the thick stone gates and sea-facing bastions of 16th-century Diu Fort, while St. Paul’s Church rises behind whitewashed Baroque relief work and carved timber doors.",
      "Step outside the old wall and the island turns elemental: sunlight pours through the rock-cut chambers of Naida Caves, surf rolls across basalt shelves along Nagoa Beach at dusk, and seabirds ride wind currents above the open Arabian Sea."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Walk Diu Fort’s eastern sea ramparts",
          body: "Trace the sandstone archways, lighthouse flank, and cannon walls overlooking Panikotha sea fort across the channel."
        },
        {
          title: "Visit Naida Caves in late morning light",
          body: "Descend into interconnected quarried limestone caverns where shafts of overhead daylight illuminate textured walls."
        },
        {
          title: "Step inside St. Paul’s Church & Diu Museum",
          body: "Read the sculpted white facade of St. Paul’s and carved relics housed in neighboring St. Thomas Church."
        },
        {
          title: "Catch sunset at Nagoa & open sea cliffs",
          body: "Walk the crescent shoreline or limestone headlands in gentle evening light rather than peak midday glare."
        },
        {
          title: "Watch morning fishing boats at Vanakbara",
          body: "Observe wooden trawlers unloading coastal catches along the island’s western jetty, keeping work paths clear."
        }
      ],
      nearby: [
        {
          id: "somnath",
          blurb: "Coastal temple precinct at Prabhas Patan near Veraval."
        },
        {
          id: "gir-national-park",
          blurb: "Forest sanctuary and Asiatic lion habitat at Sasan Gir."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Old Diu guesthouses & Nagoa coast",
            body: "Stay inside the calm lanes of Diu town for walkability to the fort, or near palm-lined Nagoa for breezy evenings."
          }
        ],
        eat: [
          {
            title: "Coastal seafood & Saurashtra thalis",
            body: "Enjoy fresh grilled catch, light prawn curries, and Gujarati vegetarian meals near the waterfront."
          }
        ]
      },
      travellerNotes: [
        {
          title: "Watch wet cave steps & surf",
          body: "Wear sturdy shoes inside Naida Caves and heed posted sea-swimming warnings during breezy swells or monsoon months."
        },
        {
          title: "Time Naida Caves before noon",
          body: "Overhead sunbeams drop cleanly through the openings between roughly 10:00 AM and midday."
        },
        {
          title: "Respect church & fishing harbour etiquette",
          body: "Keep voices soft inside St. Paul’s Church and ask before photographing fisherfolk sorting nets at Vanakbara."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Bicycles, scooters, and auto-rickshaws cover the compact 13 km island comfortably between Diu town, Nagoa, and Vanakbara.",
        ferryRoutes: "Verify regional DIU flight schedules in advance; Veraval Junction (VRL) provides dependable mainland train backup.",
        acclimatisation: "Pair early fort and harbour walks with shaded afternoon museum stops and dusk coastal vistas."
      }
    },
    nearby: [
      "somnath",
      "gir-national-park"
    ]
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
    id: "agatti-island",
    status: "published",
    tier: "standard",
    title: "Agatti Island",
    name: "Agatti Island",
    state: "lakshadweep",
    region: "Islands",
    treasures: [
      "nature",
      "places"
    ],
    treasureTags: [
      "nature",
      "places"
    ],
    moods: [
      "Coral Atoll",
      "Lagoon",
      "Marine Life"
    ],
    tagline: "An eight-kilometre coral ribbon bordered by luminous turquoise lagoons and living reefs.",
    lastVerified: "2026-12-22",
    quickFacts: {
      idealDuration: "3 to 4 days",
      bestSeason: "October to March",
      nearestAirport: "Agatti Airport (AGX)",
      nearestRailway: "Ernakulam / Kochi (via COK flights)",
      languages: [
        "Malayalam (Jeseri)",
        "English",
        "Hindi"
      ]
    },
    facts: {
      bestSeason: {
        value: {
          summary: "October to March offers calm turquoise lagoons, clear dive visibility, and reliable flights and boats. Late May to September monsoon swells halt most water sports and reef crossings.",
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
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestAirport: {
        value: {
          name: "Agatti Airport",
          iata: "AGX",
          city: "Agatti Island",
          summary: "Lakshadweep’s sole civil airstrip on the southern coral spit, served by short commercial flights from Kochi (COK)."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      nearestRailway: {
        value: {
          station: "Ernakulam / Kochi (ERS / ERN)",
          summary: "Lakshadweep has no railway; rail travellers disembark in Kochi before boarding AGX flights or authorized passenger ships."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      roads: {
        value: {
          summary: "One flat palm-shaded road runs the length of Agatti (~8 km), best explored by bicycle, auto-rickshaw, or on foot. Authorized lagoon boats cross to Bangaram and Thinnakara."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      permits: {
        value: {
          summary: "Every visitor (including Indian citizens) must obtain an official Lakshadweep Entry Permit (ePermit) online at lak.e-permit.utl.gov.in before boarding; airlines deny check-in without it. List every island to visit and await approval before buying non-refundable fares."
        },
        sources: [
          {
            label: "Lakshadweep ePermit Portal",
            url: "https://lak.e-permit.utl.gov.in/"
          },
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      heritage: {
        value: {
          summary: "Centuries-old Arabian Sea coral-masonry mosques, wooden boatbuilding, and traditional pole-and-line tuna fisheries connect Agatti to wider Malabar maritime history."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      culture: {
        value: {
          summary: "Jeseri-speaking island households maintain close-knit maritime community life; modest clothing away from resort beaches and respect for island prayer rhythms are deeply appreciated."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      ecology: {
        value: {
          summary: "Agatti’s shallow lagoon shelters seagrass beds, sea turtles, crinoid feather stars, and fragile coral shelves. Strictly avoid touching corals, anchoring on reefs, or bringing single-use plastics."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      },
      cuisine: {
        value: {
          summary: "Fresh pole-and-line skipjack tuna (mas), grated coconut curries, crisp flatbreads, and sweet island rice dishes define everyday coastal tables."
        },
        sources: [
          {
            label: "Lakshadweep Tourism (SPORTS)",
            url: "https://lakshadweeptourism.com/"
          }
        ],
        lastVerified: "2026-12-22"
      }
    },
    images: [
      "lakshadweep-agatti-island-lakshadweep-agatti-islands-59924868"
    ],
    gallery: [
      "lakshadweep-agatti-island-anthan-beach-in-agatti-130102807",
      "lakshadweep-agatti-island-bangaram-island-lakshadweep-20160325-dsc1780-60464005",
      "lakshadweep-agatti-island-agatti-island-lakshadweep-188184036",
      "lakshadweep-agatti-island-feather-star-coral-reef-58610900"
    ],
    whyVisit: [
      "A slender ribbon of white coral sand framed by coconut groves and luminous shallow turquoise water, Agatti is the quiet gateway to India’s Arabian Sea atolls. Every horizon stays low and elemental: thatched palm edges by morning, clear seagrass beds and living reef drop-offs beneath the surface, and weathered timber jetty pilings silhouetted against pastel twilight.",
      "Moving slowly matches the scale of an eight-kilometre island. Cycle from airstrip to harbor jetty, join licensed guides over coral heads and turtle habitats, and cross by wooden boat to uninhabited sandbars at Bangaram and Thinnakara—always carrying your approved ePermit and leaving fragile reef ecosystems untouched."
    ],
    editorial: {
      thingsToDo: [
        {
          title: "Snorkel & dive the sheltered coral lagoon",
          body: "Spot feather stars, shoaling reef fish, and grazing green turtles with licensed local dive guides practicing strict no-touch ethics."
        },
        {
          title: "Cycle the palm-shaded island lane",
          body: "Pedal peacefully from the southern tip toward the lagoon jetty as pole-and-line tuna boats return toward dusk."
        },
        {
          title: "Cross to Bangaram & Thinnakara sandbars",
          body: "Book lagoon day boats only for islands explicitly approved on your issued ePermit."
        },
        {
          title: "Pause at the lagoon jetty for twilight",
          body: "Weathered timber pilings and glassy western horizons catch calm purple-amber dusk light across the reef flat."
        },
        {
          title: "Respect working tuna-drying & boatyards",
          body: "Observe local maritime craft quietly and ask permission before photographing islanders or homes."
        }
      ],
      nearby: [
        {
          id: "bangaram",
          blurb: "Uninhabited teardrop coral island ~45 min north across the lagoon."
        }
      ],
      stayAndEat: {
        stay: [
          {
            title: "Registered cottages & SPORTS packages",
            body: "Book official approved accommodations well ahead; sponsorship details are tied to your ePermit application."
          }
        ],
        eat: [
          {
            title: "Skipjack tuna & coconut curries",
            body: "Enjoy freshly caught local tuna, mild Malabar-style curries, and simple rice breakfasts."
          }
        ]
      },
      travellerNotes: [
        {
          title: "No boarding without an approved ePermit",
          body: "Carry printed and digital copies of your issued ePermit and valid ID at Cochin Airport check-in—airlines deny boarding otherwise."
        },
        {
          title: "Protect seagrass & live corals",
          body: "Do not collect dead or live corals, shells, or sand; use biodegradable reef-safe sun protection and refill bottles rather than discarding plastic."
        },
        {
          title: "Dress modestly in village lanes",
          body: "Agatti is a conservative, close-knit community; cover shoulders and knees when walking beyond beach cottages, and note alcohol restrictions on inhabited islands."
        }
      ],
      practicalGuide: {
        houseboatAccess: "Bicycles, walks, and local autos cover the 8 km island cleanly; arrange lagoon boat transfers through your registered host.",
        ferryRoutes: "Small turboprop flights from Kochi (COK) carry tight baggage caps—confirm airline allowances and weather buffers before travel.",
        acclimatisation: "Plan three to four unhurried nights so island rhythms settle well beyond transit days."
      }
    },
    nearby: [
      "bangaram"
    ]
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
