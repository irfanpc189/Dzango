import type { Destination } from './types';

export default {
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
  } satisfies Destination;
