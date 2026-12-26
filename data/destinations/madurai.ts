import type { Destination } from './types';

export default {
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
      'tamil-nadu-madurai-the-court-hall-thirumalai-nayakkar-mahal-madurai-82058720',
      'tamil-nadu-madurai-meenakshi-temple-pillars-madurai-india-194228263',
      'tamil-nadu-madurai-pxl-20250706-055635019-portrait-original-169342262',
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
  } satisfies Destination;
