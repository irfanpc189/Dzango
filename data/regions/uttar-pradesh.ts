import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  upPortal: { label: 'Government of Uttar Pradesh · State profile and divisions', url: 'https://up.gov.in/' },
  upTourism: { label: 'Uttar Pradesh Tourism · Heritage circuits, festivals and cuisine', url: 'https://uptourism.gov.in/' },
  census: { label: 'Census of India · Uttar Pradesh C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42528' },
  tajUnesco: { label: 'UNESCO World Heritage Centre · Taj Mahal (Site 252)', url: 'https://whc.unesco.org/en/list/252/' },
  agraFortUnesco: { label: 'UNESCO World Heritage Centre · Agra Fort (Site 251)', url: 'https://whc.unesco.org/en/list/251/' },
  sikriUnesco: { label: 'UNESCO World Heritage Centre · Fatehpur Sikri (Site 255)', url: 'https://whc.unesco.org/en/list/255/' },
  kumbhUnesco: { label: 'UNESCO Intangible Cultural Heritage · Kumbh Mela', url: 'https://ich.unesco.org/en/RL/kumbh-mela-01258' },
  asiUp: { label: 'Archaeological Survey of India · Sarnath, Lucknow and Jhansi Circles', url: 'https://asi.nic.in/' },
  banarasGi: { label: 'Intellectual Property India · Banaras Brocades and Sarees GI (App. No. 99)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/99' },
  chikanGi: { label: 'Intellectual Property India · Lucknow Chikan Craft GI (App. No. 119)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/119' },
  upForest: { label: 'Uttar Pradesh Forest Department · Dudhwa Tiger Reserve & wetlands', url: 'https://upforest.gov.in/' },
  incredibleUp: { label: 'Incredible India · Cultural traditions of Uttar Pradesh', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const uttarPradesh: RegionalEntry = {
  sections: [
    {
      id: 'gangetic-doab-and-subregions',
      title: 'Across Awadh, Braj, Bundelkhand and Purvanchal',
      claims: [
        claim('up-1950-state-reorganisation', 'identity', 'Renamed Uttar Pradesh on 24 January 1950 from the former United Provinces (before Uttarakhand separated in November 2000), India’s most populous state spans distinct cultural zones across western Doab–Rohilkhand, Braj, Awadh, Bundelkhand and eastern Purvanchal.', sources.upPortal, sources.upTourism),
        claim('up-alluvial-terai-vindhya-geography', 'geography', 'Bound along the north by the Terai marsh-and-sal belt below Nepal, drained centrally by the Ganga, Yamuna, Gomti and Ghaghara floodplains, and lifted across granite Bundelkhand plateaus along the southern Vindhya fringe, the state connects riverine plains with peninsular uplands.', sources.upPortal, sources.upForest),
        claim('up-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Uttar Pradesh, Hindi encompasses standard, Bhojpuri, Awadhi, Brajbhasha and Bundeli returns alongside Urdu as a major literary and spoken language; census counts reflect 2011 primary mother-tongue classification.', sources.census),
      ],
    },
    {
      id: 'sarnath-and-early-gangetic-monuments',
      title: 'Brick-and-stone stupas of Sarnath',
      claims: [
        claim('up-sarnath-dhamek-history', 'history', 'Northeast of Varanasi in the lower Gomti-Ganga corridor, ASI excavations at Sarnath preserve the monumental cylindrical brick-and-stone Dhamek Stupa beside Ashokan-era monastic plinths marking the site of the Buddha’s first sermon.', sources.asiUp, sources.upTourism),
      ],
      photograph: {
        imageId: 'uttar-pradesh-dhamek-stupa-sarnath-36340130',
        caption: 'Brick-and-stone cylindrical drum of Dhamek Stupa at Sarnath. Web copy resized and recompressed.',
        width: 1600,
        height: 2400,
      },
    },
    {
      id: 'agra-fort-red-sandstone-citadel',
      title: 'Imperial sandstone walls on the Yamuna bend',
      claims: [
        claim('up-agra-fort-unesco', 'architecture', 'Inscribed by UNESCO in 1983 (Site No. 251), the red-sandstone crescent ramparts of Agra Fort enclose Jahangiri Mahal, Diwan-i-Am and white marble Shah Jahani pavilions overlooking the Yamuna bend.', sources.agraFortUnesco, sources.asiUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-agra-fort-views-inside-and-outside-41-18979790',
        caption: 'Red-sandstone ramparts of Agra Fort overlooking the Yamuna corridor. Web copy resized and recompressed.',
        width: 2400,
        height: 1378,
      },
    },
    {
      id: 'fatehpur-sikri-planned-city',
      title: 'Sixteenth-century sandstone courts at Fatehpur Sikri',
      claims: [
        claim('up-fatehpur-sikri-unesco', 'architecture', 'Built on a rocky sandstone ridge southwest of Agra under Akbar in the 1570s and inscribed as UNESCO Site No. 255 in 1986, Fatehpur Sikri integrates five-tiered colonnaded Panch Mahal halls, Jama Masjid and Buland Darwaza in carved red sandstone.', sources.sikriUnesco, sources.asiUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-fatehpur-sikri-13-28609392',
        caption: 'Carved red-sandstone courtyards and chhatris of Fatehpur Sikri. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'taj-mahal-pietra-dura-geometry',
      title: 'Makrana marble symmetry on the Yamuna bank',
      claims: [
        claim('up-taj-mahal-unesco', 'architecture', 'Completed across 1632–1648 on the right bank of the Yamuna at Agra and inscribed by UNESCO in 1983 (Site No. 252), the Taj Mahal pairs white Makrana marble pietra dura botanical inlay and four tapering minarets with balanced charbagh water gardens.', sources.tajUnesco, sources.asiUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-taj-mahal-agra-india-11204972',
        caption: 'Marble mausoleum, flanking minarets and cypress walks of the Taj Mahal in Agra. Web copy resized and recompressed.',
        width: 2400,
        height: 1578,
      },
    },
    {
      id: 'lucknow-awadhi-vaults',
      title: 'Nawabi brick vaults and Awadhi court architecture',
      claims: [
        claim('up-bara-imambara-awadh', 'history', 'In eighteenth-century Awadh, Nawab Asaf-ud-Daula constructed the Bara Imambara in Lucknow using interlocking lakhori brick and lime-plaster vaulting without iron girders—framing a monumental central hall and labyrinthine upper galleries (Bhulbhulaiya).', sources.upTourism, sources.incredibleUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-a-view-at-bada-imambara-lucknow-21128111',
        caption: 'Arched lakhori-brick elevation and cupolas of the Bara Imambara in Lucknow. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'jhansi-granite-bundelkhand',
      title: 'Granite citadels of Bundelkhand',
      claims: [
        claim('up-jhansi-fort-1857', 'history', 'South of the Yamuna on Bangira hill in Bundelkhand, seventeenth-century Jhansi Fort stands as an ASI-protected granite stronghold remembered for Rani Lakshmibai’s 1857 uprising resistance alongside Bundeli hill temple towns like Deogarh.', sources.asiUp, sources.upTourism),
      ],
      photograph: {
        imageId: 'uttar-pradesh-jhansi-fort-72614653',
        caption: 'Hilltop granite bastions and landscaped terraces of Jhansi Fort in Bundelkhand. Web copy resized and recompressed.',
        width: 2400,
        height: 1350,
      },
    },
    {
      id: 'triveni-sangam-and-kumbh-festivals',
      title: 'River confluences and seasonal congregations',
      claims: [
        claim('up-kumbh-and-sangam-festivals', 'festivals', 'At Prayagraj where the Ganga, Yamuna and mythical Saraswati streams meet at Triveni Sangam, seasonal Magh Mela and periodic Kumbh Mela gatherings (inscribed on UNESCO’s Intangible Cultural Heritage list in 2017) converge alongside Braj’s Holi celebrations and Muharram–Eid observances.', sources.kumbhUnesco, sources.upTourism),
        claim('up-awadhi-mughlai-braj-cuisine', 'cuisine', 'Culinary geographies shift from slow-sealed Awadhi dum biryani, galouti kebabs and kulchas in Lucknow to Braj temple milk sweets, Mathura peda, Agra petha and spiced Gangetic kachori-jalebi breakfasts.', sources.upTourism, sources.incredibleUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-boat-pilgrims-triveni-sangam-allahabad-jan24-a7c-08513-144305426',
        caption: 'Wooden river boat crossing shallow channels toward Quila Ghat at Triveni Sangam in Prayagraj. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'lucknow-chikan-and-urban-arts',
      title: 'Whitework embroidery and Hindustani gharana culture',
      claims: [
        claim('up-lucknow-chikankari-gi', 'arts', 'Lucknow Chikan Craft (GI App. No. 119) registers delicate hand-stitched cotton embroidery combining shadow-work tepchi, bakhiya and jali patterns over fine muslin, complementing Lucknow and Varanasi’s classical Hindustani vocal, kathak and thumri gharana traditions.', sources.chikanGi, sources.incredibleUp),
        claim('up-culture-literature-music', 'culture', 'Sacred river town performances, Lucknow Urdu poetry mushairas and Braj folk theatre (raslila) reflect layered classical and vernacular traditions across river and palace cities.', sources.upTourism, sources.incredibleUp),
      ],
      photograph: {
        imageId: 'uttar-pradesh-chikan-embroidery-lucknow-10616892',
        caption: 'Hand-worked white chikan floral stitchwork stretched in a wooden embroidery frame in Lucknow. Web copy resized and recompressed.',
        width: 1600,
        height: 1200,
      },
    },
    {
      id: 'banarasi-looms-and-agrarian-plains',
      title: 'Pit-loom brocades and Gangetic farming',
      claims: [
        claim('up-banarasi-brocade-livelihoods', 'livelihoods', 'Across eastern alluvial plains, sugarcane, wheat and rice farming employ rural households while artisanal weaving clusters in Varanasi sustain Banaras Brocades and Sarees (GI App. No. 99) woven with silk and metallic zari on pit and jacquard looms.', sources.banarasGi, sources.upPortal),
      ],
      photograph: {
        imageId: 'uttar-pradesh-alkama-ansari-a-banarasi-saree-weaver-164402260',
        caption: 'Handloom weaver checking fine metallic zari warp threads for a Banarasi silk textile in Varanasi. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'dudhwa-terai-swamps-and-travel',
      title: 'Terai grasslands, wetlands and overland routes',
      claims: [
        claim('up-dudhwa-terai-ecology', 'nature', 'Along the northern Nepal border in Lakhimpur Kheri, Dudhwa National Park and Kishanpur preserve wet Terai tall elephant-grasslands, sal woodlands and swamp deer (barasingha) alongside state Ramsar bird marshes such as Sur Sarovar and Nawabganj.', sources.upForest, sources.upTourism),
        claim('up-destinations-draft-note', 'destinations', 'While DZÖNGA’s Varanasi destination profile remains in draft review, statewide routes span Agra’s marble and sandstone monuments, Sarnath, Lucknow’s Awadhi quarters, Jhansi’s Bundeli plateau and Dudhwa’s northern forests.', sources.tajUnesco, sources.upTourism),
        claim('up-experiences-and-practical', 'experiences', 'Pairing early-morning walks at Fatehpur Sikri or Sarnath with slow visits to Chikankari and Varanasi weaving workshops or winter Terai safaris between November and March reveals daily craft beneath major monument circuits.', sources.upTourism, sources.banarasGi),
        claim('up-practical-heritage-rules', 'practical', 'Note Taj Mahal’s weekly Friday closure and Agra slot ticketing rules before arrival, confirm Dudhwa reserve safari seasons (typically mid-November to mid-June), and seek verified GI-tagged craft workshops across Lucknow and Varanasi.', sources.tajUnesco, sources.upForest),
      ],
      photograph: {
        imageId: 'uttar-pradesh-isolated-trails-through-the-dense-dudhwa-national-park-49229733',
        caption: 'Misty woodland trail cutting beneath tall sal canopy inside Dudhwa National Park. Web copy resized and recompressed.',
        width: 2400,
        height: 1688,
      },
    },
  ],
};
