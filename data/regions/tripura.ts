import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · North-Eastern Areas (Reorganisation) Act, 1971 (Act No. 81)', url: 'https://www.indiacode.nic.in/' },
  state: { label: 'Government of Tripura · State Portal', url: 'https://tripura.gov.in/' },
  tourism: { label: 'Tripura Tourism · Destinations & heritage', url: 'https://tripuratourism.gov.in/' },
  ignca: { label: 'IGNCA · Introduction to Tripura', url: 'https://ignca.gov.in/divisionss/janapada-sampada/northeastern-regional-centre/introduction-tripura/' },
  census: { label: 'Census of India · Tripura C-16 mother-tongue table, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/42360/' },
  unakoti: { label: 'Unakoti District Administration · Unakoti Heritage Site', url: 'https://unakoti.nic.in/tourist-place/unakoti-heritage-site/' },
  pilak: { label: 'South Tripura District · Pilak Archaeological Site', url: 'https://southtripura.nic.in/tourist-place/pilak/' },
  chabimura: { label: 'Gomati District · Chabimura cliff carvings', url: 'https://gomati.nic.in/tourist-place/chabimura/' },
  sepahijala: { label: 'Sepahijala District · Neermahal & Rudrasagar', url: 'https://sepahijala.nic.in/tourist-place/neermahal/' },
  westtripura: { label: 'West Tripura District · Ujjayanta Palace State Museum', url: 'https://westtripura.nic.in/tourist-place/ujjayanta-palace/' },
  rudrasagar: { label: 'Ramsar Sites Information Service · Rudrasagar Lake (Site 1572)', url: 'https://rsis.ramsar.org/ris/1572' },
  pineappleGi: { label: 'Intellectual Property India · Tripura Queen Pineapple GI (App. No. 436)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/436' },
  asi: { label: 'Archaeological Survey of India · Guwahati Circle monuments', url: 'https://www.asiguwahaticircle.gov.in/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const tripura: RegionalEntry = {
  sections: [
    {
      id: 'tr-state-and-landscape',
      title: 'Manikya plains, five parallel ridges and two official languages',
      claims: [
        fact('tr-statehood-1972', 'identity', 'Ruled for centuries by the Manikya dynasty before signing its merger with India on 15 October 1949 and serving as a Union Territory, Tripura became a full-fledged state on 21 January 1972 under the North-Eastern Areas (Reorganisation) Act, 1971, with Agartala as capital and the Tripura Tribal Areas Autonomous District Council governing interior hill tracts under the Sixth Schedule.', sources.law, sources.state),
        fact('tr-ridges-geography', 'geography', 'Encircled on three sides by riverine Bangladesh plains and connected eastward to Assam and Mizoram, Tripura crosses five north–south forested anticline ranges—Baramura/Devtamura, Atharamura, Longtharai, Sakhantlang and Jampui Hills—draining west and south via the Gomati, Howrah, Manu, Khowai and Muhuri rivers.', sources.ignca, sources.state),
        fact('tr-languages-census', 'languages', 'Tripura accords official status to both Bengali (widely spoken across plains towns and valleys) and Kokborok (the Tibeto-Burman language of the Tripuri/Tiprasa communities), while 2011 Census C-16 tables record distinct Reang (Bru), Jamatia, Chakma, Halam, Garo and Manipuri mother-tongue communities across districts.', sources.census, sources.state),
      ],
    },
    {
      id: 'tr-unakoti-rock-cut',
      title: 'Colossal cliff-cut reliefs in Unakoti ravines',
      claims: [
        fact('tr-unakoti-history', 'history', 'Set beside seasonal forest springs near Kailashahar, the ASI-protected Shaivite sanctuary at Unakoti preserves seventh–ninth-century colossal bas-reliefs carved directly into weathered sandstone ravines, led by the thirty-foot central head of Unakotiswara Kal Bhairava flanked by Ganesha and Nandi sculptures.', sources.unakoti, sources.asi),
      ],
      photograph: {
        imageId: 'tripura-unakuti-1-tripura-21804334',
        caption: 'Monumental rock-cut head of Shiva carved directly into the hillside outcrop at Unakoti. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'tr-pilak-syncretism',
      title: 'Buddhist and Brahmanical antiquity at Pilak',
      claims: [
        fact('tr-pilak-history', 'history', 'Excavated across Santirbazar in South Tripura and conserved by the Archaeological Survey of India, eighth–twelfth-century brick mounds and stone panels at Pilak reveal rare syncretic coexistence—preserving Buddhist votive stupas and Avalokitesvara bronzes alongside Surya, Narasimha and sandstone terracotta plaques.', sources.pilak, sources.asi),
      ],
      photograph: {
        imageId: 'tripura-pilak-buddhist-stupa-and-emblem-of-surya-deva-63259194',
        caption: 'Brick-laid courtyard and excavated mound foundations at the Pilak archaeological site in South Tripura. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'tr-chabimura-devtamura',
      title: 'River-side rock reliefs on the Gomati at Chabimura',
      claims: [
        fact('tr-chabimura-experience', 'experiences', 'Carved between the fifteenth and sixteenth centuries high into sandstone cliff faces overhanging the narrow Gomati gorge near Amarpur, Chabimura (Devtamura) presents monumental panels of Shiva, Vishnu, Ganesha and a soaring Chakrakma Durga reachable primarily by guided community boats during fair river conditions.', sources.chabimura, sources.tourism),
      ],
      photograph: {
        imageId: 'tripura-chabimura-carving-on-a-steep-cliff-192659165',
        caption: 'Sixteenth-century rock-cut multi-armed deity relief framed by lush green ferns on the Chabimura cliff. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'tr-ujjayanta-manikya',
      title: 'White domes of Ujjayanta Palace in Agartala',
      claims: [
        fact('tr-ujjayanta-architecture', 'architecture', 'Constructed in 1901 by Maharaja Radha Kishore Manikya after the 1897 Assam earthquake and named Ujjayanta by Rabindranath Tagore, Agartala’s neoclassical lakeside palace now houses the Tripura State Museum preserving excavated Pilak sculptures, Manikya epigraphy and regional Northeast ethnographic galleries.', sources.westtripura, sources.tourism),
      ],
      photograph: {
        imageId: 'tripura-the-ujjayanta-palace-94209543',
        caption: 'White neoclassical domes and colonnaded facade of Ujjayanta Palace facing lawns in Agartala. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'tr-neermahal-rudrasagar',
      title: 'Water palace and wetland fisheries at Rudrasagar',
      claims: [
        fact('tr-rudrasagar-ramsar', 'nature', 'Designated a Ramsar Wetland of International Importance on 8 November 2005 (Site No. 1572, 240 hectares), lowland Rudrasagar Lake at Melaghar sustains local boat fisheries and migratory waterfowl while framing the 1930s brick-and-plaster summer palace of Neermahal rising across mid-lake waters.', sources.rudrasagar, sources.sepahijala),
        fact('tr-neermahal-palace', 'architecture', 'Commissioned in the 1930s under Maharaja Bir Bikram Kishore Manikya Bahadur, Neermahal blends Rajput chhatris and Mughal arches into eastern India’s largest water palace reachable by boat from Melaghar jetty.', sources.sepahijala, sources.tourism),
      ],
      photograph: {
        imageId: 'tripura-neermahal-palace-on-rudrasagar-01-153047829',
        caption: 'Person rowing a small wooden boat across Rudrasagar Lake toward the domed Neermahal water palace. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'tr-rignai-hojagiri-festivals',
      title: 'Handwoven rignai attire, Garia Puja and Hojagiri balance',
      claims: [
        fact('tr-hojagiri-festivals', 'festivals', 'Across Tripura’s indigenous and plains communities, springtime Garia Puja celebrates harvest fertility around bamboo shrines, midsummer Kharchi Puja at Old Agartala honours the fourteen state deities, and Reang (Bru) dancers wearing striped rignai wrap-skirts, silver coin necklaces and risa breastcloths balance earthen pots on lower-body movements during Hojagiri.', sources.tourism, sources.ignca),
        fact('tr-community-culture', 'culture', 'Alongside Tripuri, Reang, Jamatia and Chakma traditions, Bengali seasonal fairs and classical music institutions shaped by royal court patronage maintain a distinctly layered civic heritage across towns and hill councils.', sources.ignca, sources.state),
      ],
      photograph: {
        imageId: 'tripura-girl-from-reang-tribe-of-tripura-ready-for-hojagiri-dance-wearing-rignai-99969522',
        caption: 'Reang performer wearing striped handwoven rignai attire and layered silver coin necklaces for Hojagiri. Web copy resized and recompressed.',
        width: 1371, height: 2400,
      },
    },
    {
      id: 'tr-bamboo-and-handloom',
      title: 'Cane splitting, bamboo weave and backstrap rignai cloth',
      claims: [
        fact('tr-bamboo-craft', 'arts', 'Skilled Tripura artisans weave fine bamboo slats and cane into delicate coiled baskets, room screens, figurative relief panels and wind-instruments, complementing indigenous loin-loom risa and rignai stripe textiles woven across rural households.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'tripura-bamboo-handicraft-of-tripura-146457670',
        caption: 'Intricately woven split-bamboo figurative panel showcasing Tripura\'s bamboo craft tradition. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'tr-tripuri-cuisine',
      title: 'Mui Borok kitchens, Queen Pineapple and smallholder groves',
      claims: [
        fact('tr-cuisine-livelihoods', 'cuisine', 'Indigenous Tripuri (Mui Borok) meals steam vegetables, fresh bamboo shoots (muia) and aromatic wild herbs oil-free with fermented fish (berma), paired with bhangui banana-leaf rice and pork mosdeng—while hill gardens cultivate golden GI-registered Tripura Queen Pineapple (App. No. 436) alongside smallholder natural rubber and tea estates.', sources.pineappleGi, sources.tourism),
        fact('tr-horticulture-livelihoods', 'livelihoods', 'From pineapple orchards across Kumarghat and Jampui slopes to rubber tapping and wetland carp fisheries on Rudrasagar and Dumboor, village producers depend directly on alluvial and low-hill forest belts covering over half of the state.', sources.pineappleGi, sources.state),
      ],
      photograph: {
        imageId: 'tripura-a-women-serving-tripuri-traditional-dishes-146115976',
        caption: 'Traditional Tripuri dishes featuring leafy greens, stews and steamed accompaniments arranged for a feast. Web copy resized and recompressed.',
        width: 1863, height: 2400,
      },
    },
    {
      id: 'tr-trishna-wildlife',
      title: 'Trishna Wildlife Sanctuary and gaur habitat',
      claims: [
        fact('tr-trishna-nature', 'nature', 'In South Tripura’s Rajnagar block, moist deciduous Sal and bamboo corridors of Trishna Wildlife Sanctuary sustain one of Tripura’s flagship conservation populations of Indian bison (gaur) alongside capped and Phayre’s langurs; enter along permitted forest routes with ranger checkpost clearance.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'tripura-indian-bison-gobo-124585122',
        caption: 'Indian bison or gaur grazing amid tall green grass inside Trishna Wildlife Sanctuary. Web copy recompressed.',
        width: 2000, height: 1333,
      },
    },
    {
      id: 'tr-dumboor-highlands',
      title: 'Reservoir islands at Dumboor and eastern ridges',
      claims: [
        fact('tr-dumboor-destinations', 'destinations', 'Where the Raima and Sarma tributaries converge above Gomati gorge at Dumboor Lake, wooded hillocks, bird islands and nearby orchard slopes leading toward Jampui Hills reward quiet boat exploration away from urban Agartala.', sources.tourism, sources.chabimura),
      ],
      photograph: {
        imageId: 'tripura-forest-deep-dumboor-lake-59524762',
        caption: 'Dense tropical forest canopy meeting calm reservoir waters at Dumboor Lake in Tripura. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'tr-permits-and-access',
      title: 'Entry access and practical travel notes',
      claims: [
        fact('tr-entry-advice', 'practical', 'Checked 15 December 2026. Neither an Inner Line Permit nor a Protected Area Permit currently applies for domestic Indian citizens or general foreign tourists visiting Agartala, Unakoti, Neermahal, Pilak or Trishna with standard Indian visa documentation. Check river-boat timings for Chabimura and Rudrasagar and follow BSF/local notices when driving near fenced India–Bangladesh boundary roads.', sources.state, sources.tourism),
      ],
    },
  ],
};
