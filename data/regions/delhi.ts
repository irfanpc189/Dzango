import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  nctAct: { label: 'India Code · The Government of National Capital Territory of Delhi Act, 1991', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · NCT of Delhi C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42527' },
  delhiPortal: { label: 'Government of NCT of Delhi · Official portal', url: 'https://delhi.gov.in/' },
  delhiTourism: { label: 'Delhi Tourism · Monuments, festivals and trails', url: 'https://www.delhitourism.gov.in/' },
  humayunUnesco: { label: 'UNESCO World Heritage Centre · Humayun’s Tomb, Delhi (Site 232)', url: 'https://whc.unesco.org/en/list/232/' },
  qutbUnesco: { label: 'UNESCO World Heritage Centre · Qutb Minar and its Monuments (Site 233)', url: 'https://whc.unesco.org/en/list/233/' },
  redFortUnesco: { label: 'UNESCO World Heritage Centre · Red Fort Complex (Site 231)', url: 'https://whc.unesco.org/en/list/231/' },
  asiDelhi: { label: 'Archaeological Survey of India · Delhi Circle monuments', url: 'https://asi.nic.in/' },
  moefAsola: { label: 'Ministry of Environment · Delhi wildlife sanctuaries and Yamuna floodplains', url: 'https://moef.gov.in/' },
  incredibleDelhi: { label: 'Incredible India · Delhi culture and culinary streets', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const delhi: RegionalEntry = {
  sections: [
    {
      id: 'national-capital-territory-and-ridge',
      title: 'A capital built between Quartzite Ridge and Yamuna',
      claims: [
        claim('delhi-nct-constitutional-frame', 'identity', 'Reconstituted under Article 239AA and the Government of National Capital Territory of Delhi Act, 1991, Delhi functions as a Union Territory with an elected legislature while hosting India’s Union Parliament, Supreme Court and diplomatic quarter.', sources.nctAct, sources.delhiPortal),
        claim('delhi-ridge-and-yamuna-geography', 'geography', 'Set along the western bank of the Yamuna where rocky Aravalli quartzite spurs (the Delhi Ridge) angle northward toward Wazirabad, the terrain anchored historic fortified cites from Mehrauli and Tughlaqabad to Shahjahanabad and Lutyens New Delhi.', sources.delhiPortal, sources.asiDelhi),
        claim('delhi-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for the NCT of Delhi, Hindi is followed prominently by Punjabi, Urdu, Bengali, Maithili and diverse regional mother tongues brought by national migration; census entries capture 2011 primary household returns.', sources.census),
      ],
    },
    {
      id: 'qutb-and-early-sultanate-stonework',
      title: 'Sandstone towers of the twelfth-century Mehrauli citadel',
      claims: [
        claim('delhi-qutb-minar-unesco', 'history', 'Inscribed on UNESCO’s World Heritage List in 1993 (Site No. 233), the Qutb Minar and surrounding Quwwat-ul-Islam ensemble in Mehrauli rise in five tapered fluted sandstone and marble storeys initiated at the close of the twelfth century.', sources.qutbUnesco, sources.asiDelhi),
      ],
      photograph: {
        imageId: 'delhi-blue-sky-behind-qutb-minar-170244505',
        caption: 'Fluted red-sandstone and marble tiers of Qutb Minar rising in Mehrauli. Web copy resized and recompressed.',
        width: 1800,
        height: 2400,
      },
    },
    {
      id: 'tughlaqabad-rubble-and-battered-walls',
      title: 'Fourteenth-century ridge fortifications',
      claims: [
        claim('delhi-tughlaqabad-military-plan', 'history', 'Founded on an elevated rocky outcrop southeast of Mehrauli in 1321 under Ghiyas-ud-din Tughlaq, Tughlaqabad encloses sloping battered quartzite bastions, royal cisterns and the adjacent fortified mausoleum within a southern stone causeway.', sources.asiDelhi, sources.delhiTourism),
      ],
      photograph: {
        imageId: 'delhi-a-girl-playing-insidetughlaqabad-fort-21205463',
        caption: 'Fourteenth-century battered quartzite fortification walls inside Tughlaqabad Fort. Web copy resized and recompressed.',
        width: 2048,
        height: 1536,
      },
    },
    {
      id: 'lodi-gardens-and-octagonal-domes',
      title: 'Sayyid and Lodi garden tombs',
      claims: [
        claim('delhi-lodi-gardens-architecture', 'architecture', 'Across the manicured parklands of Lodi Gardens in central New Delhi, fifteenth- and early sixteenth-century domed tombs—including Bara Gumbad, Shisha Gumbad and Sikandar Lodi’s walled octagon—exemplify the pre-Mughal rubble masonry and glazed-tile ornament.', sources.asiDelhi, sources.delhiTourism),
      ],
      photograph: {
        imageId: 'delhi-a-look-of-lodi-garden-delhi-51097187',
        caption: 'Lodi-era stone domes silhouetted against twilight foliage in Lodi Gardens. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'purana-qila-qila-i-kuhna',
      title: 'Yamuna-side ramparts of Purana Qila',
      claims: [
        claim('delhi-purana-qila-heritage', 'architecture', 'Rising along what was once the western bank of the Yamuna, sixteenth-century Purana Qila preserves Sher Shah Suri’s Qila-i-Kuhna Mosque and octagonal Sher Mandal library beside stratified archaeological trenches reaching back into early Historic settlement layers.', sources.asiDelhi, sources.delhiTourism),
      ],
      photograph: {
        imageId: 'delhi-purana-qila-a-family-visiting-qila-i-kuhna-mosque-97759560',
        caption: 'Arched courtyard before the sixteenth-century Qila-i-Kuhna Mosque inside Purana Qila. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'humayuns-tomb-charbagh-paradigm',
      title: 'Imperial Mughal garden-tomb geometry',
      claims: [
        claim('delhi-humayun-tomb-unesco', 'architecture', 'Commissioned in 1569–70 and inscribed by UNESCO in 1993 (Site No. 232), Humayun’s Tomb pioneered the monumental Indian Mughal charbagh garden mausoleum in dressed red sandstone and inlaid white marble.', sources.humayunUnesco, sources.asiDelhi),
      ],
      photograph: {
        imageId: 'delhi-pxl-20231129-052234620-humayun-s-tomb-new-delhi-delhi-110013-19-182608698',
        caption: 'Sandstone-and-marble pishtaq arches and double dome on Humayun’s Tomb. Web copy resized and recompressed.',
        width: 1807,
        height: 2400,
      },
    },
    {
      id: 'agrasen-stepwell-groundwater',
      title: 'Subterranean stepwell stone corridors',
      claims: [
        claim('delhi-agrasen-baoli-hydraulics', 'architecture', 'Hidden beside modern office towers off Connaught Place, the arched three-tier Agrasen ki Baoli stepwell descends along over a hundred quartzite steps into a protected groundwater shaft—reflecting historic urban rainwater harvesting.', sources.asiDelhi, sources.delhiTourism),
      ],
      photograph: {
        imageId: 'delhi-agrasen-ki-baoli-new-delhi-india-20070127-1605382',
        caption: 'Stepped arched galleries descending into Agrasen ki Baoli near Connaught Place. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'jantar-mantar-astronomical-masonry',
      title: 'Eighteenth-century astronomical instruments',
      claims: [
        claim('delhi-jantar-mantar-science', 'arts', 'Erected in 1724 under Sawai Jai Singh II, Delhi’s Jantar Mantar constructs monumental masonry equinoctial dials (Samrat, Ram and Misra Yantras) to calculate planetary positions, merging sculptural architecture with observational astronomy alongside Delhi’s contemporary theatre, crafts haats and Urdu–Hindi literary circles.', sources.asiDelhi, sources.delhiTourism),
        claim('delhi-culture-livelihoods-syncretism', 'culture', 'Living cultural quarters pair Nizamuddin Sufi qawwali evenings and Mehrauli’s Phool Walon Ki Sair inter-faith floral procession with Connaught Place bookstores, Mandi House auditoriums and artisan fairs at Dilli Haat.', sources.delhiTourism, sources.incredibleDelhi),
        claim('delhi-festivals-phool-walon-and-republic', 'festivals', 'Civic calendars span Republic Day processions on Kartavya Path, Sufi qawwali urs gatherings in Nizamuddin, Diwali bazaar illuminations in Old Delhi and international book and crafts festivals at Pragati Maidan.', sources.delhiTourism, sources.incredibleDelhi),
        claim('delhi-livelihoods-trade-services', 'livelihoods', 'With little remaining farmland inside metropolitan districts, Delhi’s livelihoods concentrate in Union governance, wholesale spice, cloth and paper trades anchored in Shahjahanabad (Chandni Chowk and Khari Baoli), software services and hospitality.', sources.delhiPortal, sources.redFortUnesco),
      ],
      photograph: {
        imageId: 'delhi-india-delhi-jantar-mantar-observatory-1-123280207',
        caption: 'Sculptural brick-and-plaster astronomical yantras at Jantar Mantar in New Delhi. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'okhla-and-yamuna-floodplains',
      title: 'Yamuna floodplains and ridge woodlands',
      claims: [
        claim('delhi-okhla-ridge-ecology', 'nature', 'Despite dense metropolitan urbanisation, the southern Ridge protected at Asola Bhatti Wildlife Sanctuary and the Yamuna impoundment at Okhla Bird Sanctuary sustain native scrub woodland, blackbuck habitats and wintering wetland waterfowl.', sources.moefAsola, sources.delhiTourism),
      ],
      photograph: {
        imageId: 'delhi-okhla-bird-sanctuary-okhla-noida-49600979',
        caption: 'Morning mist over reedbeds and waterbirds along Okhla Bird Sanctuary on the Yamuna edge. Web copy resized and recompressed.',
        width: 2400,
        height: 1171,
      },
    },
    {
      id: 'shahjahanabad-kitchens-and-urban-travel',
      title: 'Walled-city kitchens and navigating Delhi by rail and foot',
      claims: [
        claim('delhi-street-and-sultanate-cuisine', 'cuisine', 'Culinary traditions fuse Shahjahanabad Mughlai slow-cooked nihari, kebabs and sweet jalebis with post-1947 Punjabi refugee breads such as puffed chole bhature, spiced Old Delhi chaat and parathas.', sources.incredibleDelhi, sources.delhiTourism),
        claim('delhi-destinations-draft-note', 'destinations', 'While DZÖNGA’s Old Delhi destination guide remains in draft review (alongside Red Fort, UNESCO Site No. 231), Delhi spans medieval Mehrauli and Tughlaqabad ruins, Humayun’s garden-tomb ensemble and Lutyens avenues.', sources.redFortUnesco, sources.humayunUnesco),
        claim('delhi-experiences-and-practical', 'experiences', 'Using the Delhi Metro network connects Qutb’s sandstone courts, morning bird walks in Lodi Gardens or Okhla and evening lanes through Nizamuddin or Chandni Chowk without crossing traffic bottlenecks.', sources.delhiTourism, sources.delhiPortal),
        claim('delhi-practical-season-air', 'practical', 'Plan extended monument walks between October and early March, monitor official air-quality advisories during late-autumn crop-smoke and winter inversions, and note that major ASI sites close or run adjusted ticketing on Mondays or national holidays.', sources.asiDelhi, sources.delhiPortal),
      ],
      photograph: {
        imageId: 'delhi-chole-bhature-01-203813529',
        caption: 'Crisp leavened bhatura flatbread served with spiced chickpea chole and pickle in Delhi. Web copy resized and recompressed.',
        width: 1800,
        height: 2400,
      },
    },
  ],
};
