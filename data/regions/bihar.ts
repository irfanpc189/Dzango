import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  biharPortal: { label: 'Government of Bihar · State profile, geography and history', url: 'https://state.bihar.gov.in/' },
  biharTourism: { label: 'Bihar Tourism · Buddhist, heritage, Valmiki and cultural circuits', url: 'https://tourism.bihar.gov.in/' },
  census: { label: 'Census of India · Bihar C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42530' },
  nalandaUnesco: { label: 'UNESCO World Heritage Centre · Archaeological Site of Nalanda Mahavihara (Site 1502)', url: 'https://whc.unesco.org/en/list/1502/' },
  kanwarRamsar: { label: 'Ramsar Sites Information Service · Kabartal Wetland (Site 2436)', url: 'https://rsis.ramsar.org/ris/2436' },
  asiBihar: { label: 'Archaeological Survey of India · Patna Circle protected monuments', url: 'https://asi.nic.in/' },
  madhubaniGi: { label: 'Intellectual Property India · Madhubani Paintings GI Registry (App. No. 37)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/37' },
  biharenvis: { label: 'Bihar Forest / Valmiki Tiger Reserve · Ecological conservation', url: 'https://valmikitigerreserve.com/' },
  incredibleBihar: { label: 'Incredible India · Cultural traditions of Bihar', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const bihar: RegionalEntry = {
  sections: [
    {
      id: 'ganga-divide-and-modern-state',
      title: 'North and south of the lower middle Ganga',
      claims: [
        claim('bihar-1912-to-2000-identity', 'identity', 'Separated from the Bengal Presidency on 22 March 1912 (commemorated annually as Bihar Diwas) and reshaped when southern Chotanagpur districts formed Jharkhand on 15 November 2000, Bihar bridges fertile Himalayan river plains with ancient Magadhan foothills.', sources.biharPortal, sources.biharTourism),
        claim('bihar-river-basin-geography', 'geography', 'Bifurcated west-to-east by the broad Ganga River, Bihar pairs flood-prone Himalayan tributaries—the Gandak, Burhi Gandak, Koshi and Mahananda across northern Mithila and Tirhut—with drier southern Magadha plains irrigated by the Son and rocky Kaimur–Rajgir spurs.', sources.biharPortal),
        claim('bihar-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Bihar, Hindi appears alongside large regional Bhojpuri, Maithili and Magahi returns plus Urdu; Maithili holds Eighth Schedule constitutional recognition while census tables measure 2011 reported mother tongues.', sources.census),
      ],
    },
    {
      id: 'vaishali-licchavi-and-ashoka',
      title: 'Mauryan sandstone and Licchavi Vaishali',
      claims: [
        claim('bihar-vaishali-relic-stupa', 'history', 'North of the Ganga in Tirhut, excavated brick tiers around the Ananda Stupa and a monolithic sandstone Ashokan lion pillar at Kolhua mark ancient Vaishali—seat of the early Licchavi confederacy and sacred to both Buddhist and Jain traditions.', sources.asiBihar, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-ananda-stupa-with-ashok-lion-pillar-at-vaishali-bihar-03-138047736',
        caption: 'Hemispherical brick Ananda Stupa beside the polished sandstone Ashokan pillar at Vaishali. Web copy resized and recompressed.',
        width: 2400,
        height: 1601,
      },
    },
    {
      id: 'barabar-granite-chambers',
      title: 'Third-century BCE mirror-polished granite caves',
      claims: [
        claim('bihar-barabar-mauryan-rock-cut', 'architecture', 'Carved directly into dark gneissic granite boulders in Jehanabad district during the third century BCE reigns of Ashoka and Dasharatha, the Barabar Hill Caves feature barrel-vaulted interiors with mirror-smooth Mauryan stone polish and the famed curved chaitya arch at Lomas Rishi.', sources.asiBihar, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-barabar-caves-1-9053519',
        caption: 'Curved granite outcrop housing third-century BCE rock-cut chambers at Barabar Hills. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'nalanda-mahavihara-monastic-city',
      title: 'Terracotta stupas of Nalanda Mahavihara',
      claims: [
        claim('bihar-nalanda-unesco-university', 'history', 'Inscribed as a UNESCO World Heritage property in 2016 (Site No. 1502), Nalanda Mahavihara preserves eleven centuries (fifth to thirteenth century CE) of aligned red-brick viharas, lecture courts, drainage conduits and stucco-dressed Temple No. 3.', sources.nalandaUnesco, sources.asiBihar),
      ],
      photograph: {
        imageId: 'bihar-temple-no-3-nalanda-archaeological-site-121816476',
        caption: 'Stepped brick stupas and corner shrines of Temple No. 3 at Nalanda Mahavihara. Web copy resized and recompressed.',
        width: 2400,
        height: 1515,
      },
    },
    {
      id: 'vikramshila-eastern-scholarship',
      title: 'Cruciform Pala stupa at Vikramshila',
      claims: [
        claim('bihar-vikramshila-pala-learning', 'architecture', 'Established near modern Bhagalpur under the Pala dynasty around the eighth century, Vikramshila preserves a monumental cruciform terraced brick central stupa surrounded by monastic cells echoing Nalanda’s late Buddhist scholastic networks.', sources.asiBihar, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-vikramshila-bhagalpur-bihar-60247331',
        caption: 'Terraced cruciform brick central stupa inside the Vikramshila monastic courtyard near Bhagalpur. Web copy resized and recompressed.',
        width: 2400,
        height: 1353,
      },
    },
    {
      id: 'sasaram-sur-indo-islamic-dome',
      title: 'Chunar sandstone island tomb at Sasaram',
      claims: [
        claim('bihar-sher-shah-suri-tomb', 'architecture', 'Built in the 1540s above a stone square tank at Sasaram in Rohtas district, the three-storey octagonal Tomb of Sher Shah Suri adapts Lodi octagonal masonry into monumental Chunar sandstone terraces crowned by one of north India’s largest masonry domes.', sources.asiBihar, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-tomb-of-sher-shah-suri-sasaram-bihar-06-94365174',
        caption: 'Octagonal three-storey sandstone mausoleum of Sher Shah Suri reflected in its Sasaram tank. Web copy resized and recompressed.',
        width: 2400,
        height: 1350,
      },
    },
    {
      id: 'patna-granary-and-takht-heritage',
      title: 'Ganga riverfront granaries and Sikh sacred heritage',
      claims: [
        claim('bihar-golghar-patna-granary', 'architecture', 'Constructed in 1786 along the Patna Ganga bank after devastating eastern famines, the stupa-inspired dome of Golghar climbs through twin exterior spiral staircases designed for top-down grain storage.', sources.asiBihar, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-golghar-patna-bihar-india-81787422',
        caption: 'Curved stucco beehive silhouette and exterior stairs of Golghar in Patna. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'patna-sahib-and-seasonal-faiths',
      title: 'Birthplace of Guru Gobind Singh and river festivals',
      claims: [
        claim('bihar-patna-sahib-chhath-festivals', 'festivals', 'In eastern Patna City, Takht Sri Harmandir Ji Patna Sahib commemorates the birthplace of Guru Gobind Singh beside seasonal riverbanks where autumn and spring Chhath Puja sun-offering observances, Sonepur cattle fair and Prakash Parv gather communities across the Ganga plains.', sources.biharTourism, sources.incredibleBihar),
        claim('bihar-culture-river-and-folk', 'culture', 'Across Mithila, Bhojpur and Magadh households, folk song lineages (sohar and vidyapati verses), Chhath community water-ghat preparation and sacred pilgrimage hospitality shape rural and urban calendars.', sources.biharTourism, sources.incredibleBihar),
      ],
      photograph: {
        imageId: 'bihar-gurugobindbirthplace-11748857',
        caption: 'Ornate sanctum arches inside Takht Sri Patna Sahib in Patna City. Web copy resized and recompressed.',
        width: 1728,
        height: 1152,
      },
    },
    {
      id: 'mithila-madhubani-line-and-pigment',
      title: 'Mithila paintings and Bhagalpuri tussar silk',
      claims: [
        claim('bihar-madhubani-gi-art', 'arts', 'Originating in Mithila’s mud-wall domestic murals (goshain ghar and kohbar panels), Madhubani Paintings (GI App. No. 37) work natural bamboo nibs and mineral pigments into dense narrative geometry, complemented across eastern Bihar by Bhagalpur’s handspun tussar silk weaving.', sources.madhubaniGi, sources.biharTourism),
      ],
      photograph: {
        imageId: 'bihar-madhubani-painting-bihar-38646002',
        caption: 'Traditional Mithila geometric wall art showing floral borders and tiger linework from northern Bihar. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'valmiki-terai-wetlands-and-conservation',
      title: 'Gandak floodplains, Kabartal marshes and Valmiki sal forests',
      claims: [
        claim('bihar-valmiki-and-kabartal-ecology', 'nature', 'Spanning the Gandak river edge in West Champaran, Valmiki National Park and Tiger Reserve shelters Sub-Himalayan moist sal forest, tiger and Indian rhinoceros corridors, while Begusarai’s Kabartal Wetland (Ramsar Site No. 2436) and the lower Ganga dolphin stretch anchor wetland biodiversity.', sources.biharenvis, sources.kanwarRamsar),
      ],
      photograph: {
        imageId: 'bihar-valmiki-nagar-tiger-reserve-182403610',
        caption: 'Deciduous Himalayan-foothill forest road passing through Valmiki Tiger Reserve in West Champaran. Web copy resized and recompressed.',
        width: 2400,
        height: 1108,
      },
    },
    {
      id: 'sattu-hearths-rice-plains-and-travel',
      title: 'Roasted-gram hearths, river farming and slower routes',
      claims: [
        claim('bihar-livelihoods-and-cuisine', 'cuisine', 'Sustained by fertile alluvial paddy, wheat, makhana fox-nut ponds in Mithila and Shahi litchi orchards, Bihari kitchens elevate roasted Bengal gram flour (sattu) inside ember-baked litti paired with fire-roasted brinjal-tomato chokha, dal-pitha dumplings and festive thekua wheat biscuits.', sources.biharTourism, sources.biharPortal),
        claim('bihar-livelihoods-agrarian', 'livelihoods', 'Floodplain cultivation of paddy, pulses, northern Bihar pond makhana (aquatic fox nut) and Bhagalpuri sericulture looms form the backbone of regional agrarian livelihoods.', sources.biharPortal, sources.incredibleBihar),
        claim('bihar-destinations-draft-note', 'destinations', 'While DZÖNGA’s Bodh Gaya destination entry stays in draft review, Bihar connects Nalanda’s UNESCO monastic ruins, Barabar’s granite caves, Vaishali, Sasaram’s island tomb, Patna’s riverfront and Valmiki’s Terai foothills.', sources.nalandaUnesco, sources.biharTourism),
        claim('bihar-experiences-and-practical', 'experiences', 'Allow full days to walk Nalanda and Rajgir’s valley ruins, visit Mithila artist cooperatives in Madhubani and travel overland across the Ganga toward Sasaram or Valmikinagar during mild winter months.', sources.biharTourism, sources.madhubaniGi),
        claim('bihar-practical-monsoon-timing', 'practical', 'Note heavy monsoon river swelling across northern Mithila–Koshi plains between July and September, confirm Valmiki reserve safari seasons and carry light cottons and water for sunlit ruins across Nalanda and Sasaram between November and March.', sources.biharPortal, sources.biharenvis),
      ],
      photograph: {
        imageId: 'bihar-litti-chokha-145326538',
        caption: 'Ember-baked sattu-stuffed litti glazed with ghee alongside roasted chokha on a banana leaf. Web copy resized and recompressed.',
        width: 1920,
        height: 1280,
      },
    },
  ],
};
