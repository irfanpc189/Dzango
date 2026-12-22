import type { Destination } from './types';

export default {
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
  } satisfies Destination;
