import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'State Finance Commission · Karnataka state profile', url: 'https://sfc.karnataka.gov.in/uploads/media_to_upload1712313467.pdf' },
  census: { label: 'Census of India · Karnataka C-16, mother tongue (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10208/study-description' },
  coffee: { label: 'Coffee Board of India · Coffee-growing regions', url: 'https://coffeeboard.gov.in/coffee-regions-india.html' },
  kodagu: { label: 'Kodagu district · Coffee Board', url: 'https://kodagu.nic.in/en/coffee-board/' },
  ghats: { label: 'UNESCO World Heritage Centre · Western Ghats', url: 'https://whc.unesco.org/en/list/1342/' },
  jogFalls: { label: 'Karnataka Tourism · Jog Falls', url: 'https://karnatakatourism.org/en/attractions/jog-falls/' },
  hampi: { label: 'UNESCO World Heritage Centre · Group of Monuments at Hampi', url: 'https://whc.unesco.org/en/list/241/' },
  pattadakal: { label: 'UNESCO World Heritage Centre · Group of Monuments at Pattadakal', url: 'https://whc.unesco.org/en/list/239/' },
  hoysala: { label: 'UNESCO World Heritage Centre · Sacred Ensembles of the Hoysalas', url: 'https://whc.unesco.org/en/list/1670/' },
  cuisine: { label: 'Karnataka State Tourism Development Corporation · Karnataka cuisine', url: 'https://kstdc.co/wp-content/uploads/2024/09/Food_Hi_RES_compressed.pdf#page=6' },
  foodTrail: { label: 'Karnataka Tourism · South Karnataka food traditions', url: 'https://karnatakatourism.org/en/experiences/south-karnataka-food-trail/' },
  yakshagana: { label: 'Karnataka Tourism · Yakshagana', url: 'https://karnatakatourism.org/en/experiences/yakshagana/' },
  dasara: { label: 'Karnataka Tourism · Mysuru Dasara', url: 'https://karnatakatourism.org/en/blogs/mysuru-dasara/' },
  toys: { label: 'Karnataka Tourism · Channapatna toy making', url: 'https://karnatakatourism.org/en/experiences/channapatna-toys/' },
  toysGi: { label: 'Intellectual Property India · Channapatna Toys and Dolls', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/23' },
  reserves: { label: 'National Tiger Conservation Authority · Tiger reserves and official booking', url: 'https://ntca.gov.in/tiger-reserves/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const karnataka: RegionalEntry = {
  sections: [
    {
      id: 'karnataka-across-the-ghats',
      title: 'Between the coast and the plateau',
      claims: [
        fact('karnataka-regional-landscape', 'identity', 'Karnataka stretches from the Arabian Sea over the Western Ghats to the Deccan plateau. The state contains coastal, hill and inland landscapes, including sharp western escarpments where west-flowing rivers like the Sharavathi plunge at Jog Falls. The national boundaries of the Western Ghats World Heritage property extend well beyond Karnataka, but its designated components include sites within the state.', sources.state, sources.ghats, sources.jogFalls),
        fact('karnataka-mother-tongues', 'languages', 'Kannada is central to Karnataka’s identity, but a state name cannot describe everyone’s language. The 2011 Census C-16 table separates reported mother tongues by district and by rural or urban residence. It is a historical record of how people answered the mother-tongue question in that enumeration.', sources.state, sources.census),
      ],
      photograph: {
        imageId: 'karnataka-jog-falls-karnataka-49394216',
        caption: 'Monsoon plunge cascades along the Sharavathi escarpment at Jog Falls. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'kodagu-coffee-landscape',
      title: 'Coffee under trees in Kodagu',
      claims: [
        fact('kodagu-hill-coffee', 'geography', 'Kodagu lies in the Western Ghats, and the district’s Coffee Board account places its coffee cultivation within that hilly setting. The Coffee Board lists both Arabica and Robusta in the region. The same shaded hills may contain different farms, crops and ways of managing the trees above them.', sources.kodagu, sources.coffee),
        fact('kodagu-coffee-work', 'livelihoods', 'Coffee growing is more than the cup served to visitors. The Coffee Board’s account follows work from tending bushes to harvesting and preparing the fruit. If visiting a farm, ask a host which stage is underway and whether the work area is open to visitors.', sources.kodagu, sources.coffee),
      ],
      photograph: {
        imageId: 'karnataka-coffee-coorg-60447582',
        caption: 'Coffee cherries on the branch in Kodagu. Web copy resized and recompressed.',
        width: 2400, height: 1582,
      },
    },
    {
      id: 'temple-builders',
      title: 'Early Chalukya stone at Pattadakal',
      claims: [
        fact('pattadakal-chalukya-complex', 'history', 'Pattadakal’s monuments belong to the Chalukya era. UNESCO describes a group of Hindu temples and a Jain sanctuary, where architectural forms associated with northern and southern India appear together. The Virupaksha temple is one of the buildings in that group.', sources.pattadakal),
      ],
      photograph: {
        imageId: 'karnataka-pattadakal-virupaksa-temple-9842959473-47414328',
        caption: 'Virupaksha Temple at Pattadakal. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'hoysala-somanathapura',
      title: 'Star plans at Somanathapura',
      claims: [
        fact('hoysala-temple-ensembles', 'architecture', 'The Sacred Ensembles of the Hoysalas comprise temples at Belur, Halebidu and Somanathapura. Their stone carving is part of the building’s design. The raised star-shaped platforms, walls and trikuta shrines show how architectural form gives those carvings a place in the circuit around the temple.', sources.hoysala),
      ],
      photograph: {
        imageId: 'karnataka-somnathpur-keshava-temple-9902722016-47414341',
        caption: 'Twin carved vimana towers of the Keshava Temple at Somanathapura. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'hoysala-halebidu-friezes',
      title: 'Carved soapstone at Halebidu',
      claims: [
        fact('halebidu-soapstone-reliefs', 'architecture', 'Built in chloritic schist (soapstone) during the twelfth century, the Hoysaleswara temple complex at Halebidu pairs sprawling horizontal narrative friezes with deeply undercut doorways and pillared halls.', sources.hoysala),
      ],
      photograph: {
        imageId: 'karnataka-hoysaleswara-temple-halebidu-60021762',
        caption: 'Star-planned platform and carved exterior of the Hoysaleswara Temple at Halebidu. Web copy resized and recompressed.',
        width: 2400, height: 1311,
      },
    },
    {
      id: 'river-city-hampi',
      title: 'An imperial city beside the Tungabhadra',
      claims: [
        fact('hampi-vijayanagara', 'history', 'Hampi was the capital of Vijayanagara. The remains occupy a landscape of rock formations and the Tungabhadra River, with temples, market streets and other civic and royal structures. The ruins are the remains of a city, with more to read than any one temple or sculpture.', sources.hampi),
        fact('hampi-regional-reading', 'destinations', 'Hampi, Pattadakal and Somanathapura provide three different ways to read Karnataka’s built heritage. Their dates, uses and locations matter. Give each site enough time to follow its precincts and keep to permitted routes around historic structures.', sources.hampi, sources.pattadakal, sources.hoysala),
      ],
    },
    {
      id: 'workshop-and-stage',
      title: 'Lacquer on the lathe in Channapatna',
      claims: [
        fact('channapatna-toy-making', 'arts', 'Channapatna Toys and Dolls are registered as a geographical indication. Karnataka Tourism describes a wood-turning and lacquering tradition. On a lathe, cylindrical and rounded forms emerge as material is cut away, then colour is applied to the turned surface.', sources.toys, sources.toysGi),
        fact('workshop-visit', 'experiences', 'If a Channapatna workshop welcomes visitors, watch how a maker moves from shaping wood to applying colour. Ask before photographing the maker or equipment, and use a locally arranged visit that leaves room for the work to continue.', sources.toys),
      ],
      photograph: {
        imageId: 'karnataka-channapatna-artist-making-toy-63651603',
        caption: 'Turning a wooden piece in a Channapatna workshop. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'yakshagana-and-dasara',
      title: 'Coastal stages and seasonal processions',
      claims: [
        fact('yakshagana-coast', 'culture', 'In coastal Karnataka, Yakshagana brings music, dialogue, dance and costume together in a staged story. The sung narrative and the characters’ spoken exchanges are part of the same performance. The masks of make-up and large headgear help performers project a character across the audience.', sources.yakshagana),
        fact('mysuru-dasara-observance', 'festivals', 'Mysuru Dasara includes public celebrations and a procession associated with the city’s royal history. It is one local expression of Dasara. Check the current programme before travelling, since procession routes, viewing arrangements and traffic restrictions can change.', sources.dasara),
      ],
      photograph: {
        imageId: 'karnataka-yakshagana-from-karnataka-india-128769054',
        caption: 'Yakshagana artist in traditional headgear performing with accompanists. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'kitchens-across-the-state',
      title: 'Temple kitchens, millet and coastal meals',
      claims: [
        fact('karnataka-food-geographies', 'cuisine', 'Karnataka’s food traditions differ across the coast and interior. Udupi’s vegetarian and tiffin cooking—including crisp masala dosa and temple-style meals—sits alongside coastal seafood traditions. Inland, ragi mudde and thick accompaniments belong to one set of meal patterns, and jowar breads appear in northern Karnataka.', sources.cuisine, sources.foodTrail),
      ],
      photograph: {
        imageId: 'karnataka-rava-masala-dosa-bengaluru-176159338',
        caption: "Crisp golden masala dosa plated on a banana leaf beside sambar and coconut chutney in Bengaluru. Web copy resized and recompressed.",
        width: 1800,
        height: 1350,
      },
    },
    {
      id: 'watching-forests-responsibly',
      title: 'Entering the forest on its terms',
      claims: [
        fact('karnataka-reserve-network', 'nature', 'Bhadra and Nagarahole are two of Karnataka’s tiger reserves listed by the National Tiger Conservation Authority. Forest visits take place within managed areas. The conservation designation describes habitat and protection. An animal sighting depends on the place, season and conditions.', sources.reserves),
        fact('forest-visit-practical', 'practical', 'Use the reserve’s official visitor booking information and confirm the gate before setting out. Keep to the authorized route, take litter back and follow the guide’s instructions if wildlife is close.', sources.reserves),
      ],
      photograph: {
        imageId: 'karnataka-elephant-in-nagarhole-9435103',
        caption: 'Wild Asian elephant inside Nagarahole National Park. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
  ],
};
