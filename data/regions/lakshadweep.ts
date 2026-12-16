import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · Laccadive, Minicoy and Amindivi Islands (Alteration of Name) Act, 1973', url: 'https://www.indiacode.nic.in/' },
  admin: { label: 'Administration of Lakshadweep · Official UT Overview', url: 'https://lakshadweep.gov.in/about-lakshadweep/' },
  portal: { label: 'Administration of Lakshadweep · Union Territory Portal', url: 'https://lakshadweep.gov.in/' },
  epermit: { label: 'Lakshadweep Administration · Official ePermit Portal', url: 'https://lak.e-permit.utl.gov.in/' },
  sports: { label: 'SPORTS Lakshadweep · Island Tourism & Reef Etiquette', url: 'https://lakshadweeptourism.com/' },
  census: { label: 'Census of India · Lakshadweep C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10210' },
  dgll: { label: 'Directorate General of Lighthouses and Lightships · Maritime Beacons', url: 'https://www.dgll.nic.in/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-16' };
}

export const lakshadweep: RegionalEntry = {
  sections: [
    {
      id: 'ld-atolls-from-orbit',
      title: 'Coral atolls, Eight and Nine Degree Channels and the 1973 renaming',
      claims: [
        fact('ld-ut-identity', 'identity', 'Constituted as a Union Territory on 1 November 1956 as the Laccadive, Minicoy and Amindivi Islands and renamed Lakshadweep from 1 November 1973 under Act No. 34 of 1973, India’s smallest Union Territory governs a 32-square-kilometre land area distributed across thirty-six islands (with Kavaratti as capital).', sources.law, sources.admin),
        fact('ld-atoll-geography', 'geography', 'Spread across 12 atolls, 3 reefs and 5 submerged banks in the southeastern Arabian Sea, Lakshadweep’s Amindivi and Laccadive island clusters sit north of the Nine Degree Channel, which separates them from southern Minicoy (Maliku), while the Eight Degree Channel separates Minicoy from the Maldives.', sources.admin, sources.portal),
      ],
      photograph: {
        imageId: 'lakshadweep-iss073-e-1131662-view-of-india-202841450',
        caption: 'Elliptical Lakshadweep coral atoll rings enclosing bright turquoise shallow lagoons seen from orbit. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'ld-minicoy-lighthouse-history',
      title: 'Minicoy maritime history, Jeseri Malayalam and Mahl',
      claims: [
        fact('ld-maritime-history', 'history', 'Positioned squarely beside historic Arabian Sea pepper, coir and cowrie trade lanes through the Eight and Nine Degree Channels, the atolls lived under Chera–Kolathiri and Cannanore Arakkal suzerainty and colonial treaties before 1956 integration; on Minicoy Island, the masonry tower built by the British in 1885 still guides shipping entering the Nine Degree Channel.', sources.admin, sources.dgll),
        fact('ld-dual-languages', 'languages', 'Census of India 2011 mother-tongue data (Catalog 10210) record two distinctive island tongues: Jeseri (Dweep Bhasha), a coastal Malayalam variety with Arabic and archaic Dravidian lexicon across nine northern and central inhabited islands, and Mahl (a dialect of Dhivehi) spoken distinctly on Minicoy.', sources.census, sources.admin),
      ],
      photograph: {
        imageId: 'lakshadweep-minicoy-island-lakshadweep-60506816',
        caption: 'Coconut palm belt and white fringing reef surf stretching northward along Minicoy Island. Web copy resized and recompressed.',
        width: 2400, height: 1351,
      },
    },
    {
      id: 'ld-kavaratti-beacons',
      title: 'Lighthouse navigation towers and carved driftwood mosques',
      claims: [
        fact('ld-architecture-beacons', 'architecture', 'Beside circular concrete-and-steel beacons at Kavaratti and Kalpeni maintaining shipping safety, historic mosques including the seventeenth-century Ujra (Mohideen) Mosque on Kavaratti feature stepped coral-limestone masonry, steep clay-tiled roofs and intricately carved ceilings crafted from local timber and driftwood.', sources.dgll, sources.admin),
      ],
      photograph: {
        imageId: 'lakshadweep-kavaratti-lighthouse-5800222232-112397631',
        caption: 'Winding spiral iron staircase descending inside Kavaratti Lighthouse in Lakshadweep. Web copy recompressed.',
        width: 2048, height: 1365,
      },
    },
    {
      id: 'ld-tuna-fishery-livelihoods',
      title: 'Pole-and-line skipjack tuna fishing and coir workshops',
      claims: [
        fact('ld-fishery-livelihoods', 'livelihoods', 'Skipjack tuna harvesting via low-bycatch pole-and-line methods and monsoon shore net fishing anchor island households—historically centred in Minicoy before expanding across Kavaratti, Agatti and Bitra—complemented on land by coconut cultivation, copra drying and retted coconut-husk coir twisting.', sources.admin, sources.portal),
      ],
      photograph: {
        imageId: 'lakshadweep-fishermen-at-kavarathi-lakshadweep-india-56038726',
        caption: 'Coastal fishermen in lungis drawing a nylon catch net through waist-deep Kavaratti lagoon waters. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'ld-dhoni-boatcraft',
      title: 'Wooden odam sailing vessels, Minicoy jahadhoni and island painting',
      claims: [
        fact('ld-boatcraft-arts', 'arts', 'Maritime carpenters still shape curved wooden lagoon boats (dhonis and fast oared Minicoy jahadhoni race vessels) alongside coral-shell craft and coir-mat weaving, while contemporary island artists including Lakshadweep-born painter N. K. P. Muthukoya brought atoll seascapes to national exhibitions.', sources.admin, sources.sports),
      ],
      photograph: {
        imageId: 'lakshadweep-boat-at-kavaratti-5800227258-112398350',
        caption: 'Traditional painted wooden fishing craft resting over deep cobalt reef swells off Kavaratti. Web copy recompressed.',
        width: 2048, height: 1365,
      },
    },
    {
      id: 'ld-kolkali-lava-festivals',
      title: 'Kolkali circles, Parichakali shield dances and Minicoy Lava',
      claims: [
        fact('ld-culture-festivals', 'culture', 'Islamic Eid prayers, Prophet’s birthday moulood recitals and monsoon boat races anchor civic life on every inhabited atoll alongside close matrilineal taravad household property customs on several islands.', sources.admin, sources.sports),
        fact('ld-performative-festivals', 'festivals', 'Island celebrations feature male dancers clashing short wooden batons in Kolkali and mock swords and shields in Parichakali across Kavaratti and Kalpeni, whereas Minicoy stages colourful costumed Lava drum dances led by striped waist-cloths and patterned headgear.', sources.admin, sources.sports),
      ],
      photograph: {
        imageId: 'lakshadweep-kolkali-parichakali-folk-dance-130103064',
        caption: 'Lakshadweep performers in green wraps dancing a synchronized Kolkali-Parichakali circle on beach sand. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ld-dweep-halva-table',
      title: 'Coconut-jaggery Dweep Halva and Malabar–Maliku kitchens',
      claims: [
        fact('ld-halva-cuisine', 'cuisine', 'Tuna, grated coconut, rice and palm jaggery form the backbone of daily meals—featured in steamed rice breads, spiced mus kavaab tuna curry, tender rice-batter pancakes (kilanzhi) and glossy leaf-wrapped Dweep Halva prepared during weddings and Eid feasts.', sources.admin, sources.sports),
      ],
      photograph: {
        imageId: 'lakshadweep-dweep-halva-20478946',
        caption: 'Traditional banana-leaf-wrapped bundles of dark coconut and palm-jaggery Dweep Halva served on a red platter. Web copy resized and recompressed.',
        width: 2400, height: 1671,
      },
    },
    {
      id: 'ld-artisanal-drying',
      title: 'Smoked masmin tuna and sun-cured reef seafood',
      claims: [
        fact('ld-curing-tradition', 'cuisine', 'Historically traded across the Malabar Coast in large wooden odam sailing vessels, lightly boiled, smoked and sun-dried tuna fillets (masmin) alongside sun-cured coastal octopus and reef fish preserve seasonal catches for monsoon months when rough swells halt offshore boats.', sources.admin, sources.portal),
      ],
      photograph: {
        imageId: 'lakshadweep-drying-the-octopus-49469160',
        caption: 'Cleaned marine catch suspended along woven coconut-palm drying lines beside the beach on Kadmat Island. Web copy recompressed.',
        width: 2048, height: 1536,
      },
    },
    {
      id: 'ld-seagrass-green-turtles',
      title: 'Seagrass grazing flats, green sea turtles and Pitti Island birds',
      claims: [
        fact('ld-turtle-seagrass', 'nature', 'Broad shallow lagoons sheltered behind western barrier reefs host extensive Thalassia and Cymodocea seagrass beds where green sea turtles (Chelonia mydas) graze, while uninhabited sand-cay Pitti (Dr Salim Ali Bird Sanctuary) shelters breeding pelagic sooty terns and brown noddies.', sources.admin, sources.portal),
      ],
      photograph: {
        imageId: 'lakshadweep-green-turtle-lakshadweep-58610906',
        caption: 'Wild green sea turtle swimming over sandy seagrass and coral rubble flats in Lakshadweep lagoon waters. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ld-minicoy-coral-reef',
      title: 'Giant clams, coral health and non-extractive reef stewardship',
      claims: [
        fact('ld-coral-stewardship', 'nature', 'Shallow coral gardens shelter Tridacna giant clams and dense reef fish assemblages, yet heat-induced coral bleaching, coastal erosion and finite freshwater lenses leave each atoll acutely vulnerable—prompting strict bans against anchoring on reefs or removing any live or dead coral.', sources.admin, sources.sports),
      ],
      photograph: {
        imageId: 'lakshadweep-giant-clam-minicoy-58610905',
        caption: 'Iridescent blue-fringed giant clam embedded among living Minicoy coral heads. Web copy resized and recompressed.',
        width: 2400, height: 1349,
      },
    },
    {
      id: 'ld-kalpeni-lagoons',
      title: 'Lagoon islands at Kalpeni, Kadmat, Kavaratti and Minicoy',
      claims: [
        fact('ld-lagoon-destinations', 'destinations', 'Each open atoll carries a distinct scale and rhythm—from narrow palm-shaded sandbars and small outrigger anchorages at Kalpeni and diving sandpits on Kadmat to Kavaratti’s administrative lagoon and southern Minicoy’s deep crescent bay.', sources.sports, sources.portal),
      ],
      photograph: {
        imageId: 'lakshadweep-boats-at-kalpeni-island-img-20190929-094901-92992346',
        caption: 'Small outrigger canoes moored across glass-clear turquoise shallows along palm-shaded Kalpeni Island. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ld-epermit-sea-routes',
      title: 'Mandatory ePermit rules, Kochi links and environmental restrictions',
      claims: [
        fact('ld-island-experiences', 'experiences', 'Non-motorized outrigger kayaking across sheltered shallows, buoyancy-verified snorkelling above seagrass beds and low-impact sailing preserve clear shallow lagoons without disturbing reef habitats.', sources.sports, sources.admin),
        fact('ld-practical-epermit', 'practical', 'Checked 16 December 2026. Under the Laccadive, Minicoy and Amindivi Islands (Restriction on Entry and Residence) Rules, 1967, every non-native visitor (including Indian citizens and foreign tourists) must secure an Entry Permit beforehand via lak.e-permit.utl.gov.in; under updated tourist portal procedures, Police Clearance Certificates and local sponsorship undertakings are no longer uploaded separately for tourist applications, though background checks still run internally. Apply at least 14 days ahead, name every specific island to visit or transit (Airlines deny boarding at Kochi without an approved permit), observe prohibition rules outside licensed Bangaram zones, and never collect coral or marine shells.', sources.epermit, sources.law, sources.sports),
      ],
      photograph: {
        imageId: 'lakshadweep-lakshdweep-sea-by-shagil-kannur-94111810',
        caption: 'Passenger launch and shuttle boat ferrying visitors across calm open Lakshadweep waters toward palm shorelines. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
  ],
};
