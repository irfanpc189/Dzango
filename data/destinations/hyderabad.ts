import type { Destination } from './types';

export default {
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
  } satisfies Destination;
