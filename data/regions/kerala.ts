import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  geography: { label: 'Kerala Forest Department · Physiography', url: 'https://forest.kerala.gov.in/en/physiography/' },
  formation: { label: 'India Code · States Reorganisation Act, 1956, section 5', url: 'https://www.indiacode.nic.in/bitstream/123456789/1680/1/a1956-37.pdf' },
  climate: { label: 'Kerala Department of Economics and Statistics · Statistics for Planning 2009', url: 'https://www.ecostat.kerala.gov.in/publication-detail/statistics-for-planning-2009' },
  kuttanad: { label: 'FAO · Kuttanad Below Sea Level Farming System', url: 'https://www.fao.org/giahs/giahs-around-the-world/india-kuttanad-farming-system/en' },
  malabar: { label: 'Kerala Tourism · Malabar cuisine', url: 'https://www.keralatourism.org/malabar/malabar-cuisine/55' },
  sadya: { label: 'Kerala Tourism · Sadya', url: 'https://www.keralatourism.org/faq/what-is-kerala-sadya-and-what-is-special-about-it' },
  onam: { label: 'Kerala Tourism · Onam celebrations', url: 'https://www.keralatourism.org/faq/what-are-the-highlights-of-onam-celebration' },
  theyyam: { label: 'Kerala Tourism · Theyyam in North Malabar', url: 'https://www.keralatourism.org/malabar/theyyam/18' },
  kutiyattam: { label: 'UNESCO Intangible Cultural Heritage · Kutiyattam', url: 'https://ich.unesco.org/en/RL/kutiyattam-sanskrit-theatre-00010' },
  census: { label: 'Census of India · Kerala mother-tongue table C-16 (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10209' },
  kasaragod: { label: 'Kerala Tourism · Kasaragod district', url: 'https://www.keralatourism.org/districts/kasaragod/' },
  tuluEducation: { label: 'SCERT Kerala · Research abstract on learning support for Tulu-speaking pupils', url: 'https://scert.kerala.gov.in/wp-content/uploads/2023/06/National-Conclave-abstract_English.pdf#page=79' },
  pattanam: { label: 'Muziris Heritage Project · Pattanam excavations', url: 'https://www.keralatourism.org/muziris/historical-sites/pattanam' },
  pattanamCeramics: { label: 'Antiquity · The ceramic evidence from Early Historic Pattanam', url: 'https://www.antiquity.ac.uk/projgall/tomber315/' },
  proclamation: { label: 'Travancore Temple Entry Proclamation, 12 November 1936 · document facsimile', url: 'https://490kdbtemples.org/wp-content/uploads/2016/11/the-travancore-temple-entry-proclamation-12-11-1936.pdf' },
  wayanadFarms: { label: 'Kerala Tourism · Agriculture and spice cultivation in Wayanad', url: 'https://www.keralatourism.org/wayanad/agriculture-spice-cultivation.php' },
  coffeeRegions: { label: 'Coffee Board of India · Wayanad coffee-growing region', url: 'https://coffeeboard.gov.in/coffee-regions-india.html' },
  wayanadTea: { label: 'Kerala Tourism · Priyadarshini Tea Environs', url: 'https://www.keralatourism.org/malabar/priyadarshini-tea-environs/206' },
  handloom: { label: 'Kerala Tourism · Balaramapuram handloom', url: 'https://www.keralatourism.org/kerala-article/2024/balaramapuram-tradition-of-handloom-sarees-and-cotton-fabrics/1456' },
  handloomDirectorate: { label: 'Kerala Directorate of Handlooms and Textiles · Balaramapuram textiles', url: 'https://handloom.kerala.gov.in/2024/03/13/balaramapuram-sarees-and-fine-cotton-fabrics/' },
  handloomGi: { label: 'Intellectual Property India · Balaramapuram geographical indication', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/152' },
  palace: { label: 'Kerala Tourism · Mattancherry Palace', url: 'https://www.keralatourism.org/destination/mattancherry-palace-kochi/178/' },
  lighthouse: { label: 'Directorate General of Lighthouses and Lightships · Alappuzha Lighthouse', url: 'https://www.dgll.nic.in/DGLL-light-house-location/about-kochi/alappuzha-lighthouse' },
  sanctuaries: { label: 'Kerala Forest Department · Wildlife sanctuaries', url: 'https://forest.kerala.gov.in/en/wildlife-sanctuaries/' },
  periyar: { label: 'Periyar Tiger Reserve · Village eco-development and forest management', url: 'https://www.periyartigerreserve.org/Knowmore' },
  marineCensus: { label: 'ICAR–CMFRI · Marine Fisheries Census 2016, Kerala', url: 'https://eprints.cmfri.org.in/17497/2/KERALA%20Marine%20Fisheries%20Census%20India%202016.pdf#page=9' },
  fisheriesEnterprise: { label: 'Kerala State Planning Board · Economic Review 2022, Box 3.4.2', url: 'https://spb.kerala.gov.in/sites/default/files/inline-files/ER_2022_Eng.pdf#page=157' },
  village: { label: 'Kerala Responsible Tourism Mission · Village Life Experience', url: 'https://www.keralatourism.org/responsible-tourism/village-life-experience/12' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-14' };
}

export const kerala: RegionalEntry = {
  sections: [
    {
      id: 'land-and-water',
      title: 'From the Ghats to the backwaters',
      claims: [
        claim('state-landscape', 'identity', 'Read Kerala from east to west. The Western Ghats give way to rolling midlands, then to a low strip of coast where rivers meet estuaries, canals and lagoons.', sources.geography),
        claim('monsoon-seasons', 'geography', 'The southwest monsoon supplies much of Kerala’s rain. The northeast monsoon brings another rainy period later in the year. Rainfall differs across the state, so conditions on the coast are a poor guide to a day in the highlands.', sources.climate, sources.geography),
        claim('kuttanad-wetlands', 'livelihoods', 'In Kuttanad, farmers grow rice on drained delta land below sea level. The FAO records a system of paddy fields, home gardens and inland fishing waters. A canal here is part of a working agricultural landscape.', sources.kuttanad),
      ],
      photograph: {
        imageId: 'kerala-alleppey-kuttanad-beauty-68898630',
        caption: 'Ducks cross a canal in Kuttanad. Web copy resized from the original.',
        width: 2400,
        height: 1297,
      },
    },
    {
      id: 'state-and-port',
      title: 'The state and the port',
      claims: [
        claim('formation-1956', 'history', 'Kerala was formed on 1 November 1956. The States Reorganisation Act set out the combination of most of Travancore-Cochin with Malabar and the Kasaragod taluk of South Kanara, with specific territorial exceptions.', sources.formation, sources.climate),
        claim('mattancherry-palace', 'architecture', 'At Mattancherry Palace in Kochi, Portuguese construction and later Dutch alterations meet a courtyard plan associated with Kerala’s nalukettu houses. The Kochi rulers used the palace for ceremonies, and its mural rooms are part of that royal history.', sources.palace),
        {
          ...claim('census-language', 'languages', 'In the 2011 Census, the Kasaragod district mother-tongue rows recorded 1,081,126 people reporting Malayalam, 114,663 reporting Tulu, and 53,075 reporting Kannada. The district sits near the cultural regions of Tulunadu and Coorg. A Kerala education study developed learning materials in Tulu for pupils attending Kannada- or Malayalam-medium schools in the district.', sources.census, sources.kasaragod, sources.tuluEducation),
          lastVerified: '2026-12-15',
        },
        {
          ...claim('census-language-district-contrast', 'languages', 'In the same 2011 table, Thiruvananthapuram district recorded 3,243,539 people reporting Malayalam, 38,813 reporting Tamil, and 1,187 reporting Tulu as their mother tongue. These are district counts for selected responses in 2011. The table does not count everyone who could speak each language.', sources.census),
          lastVerified: '2026-12-15',
        },
        {
          ...claim('travancore-temple-entry', 'history', 'The Travancore Temple Entry Proclamation of 12 November 1936 ended birth- and caste-based exclusion from worship for Hindus at temples controlled by the ruler and his government, subject to the rules provided for in the proclamation. Its jurisdiction was Travancore, before the formation of the state of Kerala.', sources.proclamation, sources.formation),
          lastVerified: '2026-12-15',
        },
        claim('alappuzha-lighthouse', 'history', 'The Alappuzha lighthouse marks another part of the coastal story. Its light entered service in 1862, when Alappuzha was part of Travancore. The lighthouse authority records that an earlier harbour light stood on the pier head.', sources.lighthouse),
      ],
      photograph: {
        imageId: 'kerala-alleppey-alleppey-alappuzha-lighthouse-29029437323-153315480',
        caption: 'The lighthouse at Alappuzha. Web copy resized and recompressed from the original.',
        width: 1600,
        height: 2400,
      },
    },
    {
      id: 'pattanam-and-maritime-trade',
      title: 'Reading the coast through pottery',
      claims: [
        {
          ...claim('pattanam-imported-pottery', 'history', 'Excavations at Pattanam in Ernakulam district uncovered local and imported pottery. Archaeologists identified Roman transport-jar fragments in the Early Historic material, including pieces of wine amphorae. Clay and vessel shape help researchers trace where such jars were made and how goods crossed the Indian Ocean.', sources.pattanam, sources.pattanamCeramics),
          lastVerified: '2026-12-15',
        },
        {
          ...claim('pattanam-muziris-identification', 'history', 'The excavation account describes a wharf-like structure and a canoe found beside it. The finds support a picture of waterfront activity and long-distance exchange. Archaeologists have proposed Pattanam as a candidate for the port called Muziris in ancient sources. The identification remains open.', sources.pattanam, sources.pattanamCeramics),
          lastVerified: '2026-12-15',
        },
      ],
      photograph: {
        imageId: 'kerala-pattanam-excavation-museum-pattanam-76033257',
        caption: 'The Pattanam Excavation Museum. The photograph shows the modern museum building. Web copy resized and recompressed from the original.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'wayanad-upland-farms',
      title: 'Farms on the Wayanad uplands',
      claims: [
        {
          ...claim('wayanad-coffee-and-pepper', 'livelihoods', 'In Wayanad, coffee grows on estates and small farms. The Coffee Board identifies Robusta as the region’s main coffee type, and Kerala Tourism documents farms where pepper is grown alongside coffee. The slopes support several crops, while paddy is grown in valley fields.', sources.coffeeRegions, sources.wayanadFarms),
          lastVerified: '2026-12-15',
        },
        {
          ...claim('wayanad-tea-visits', 'experiences', 'Tea is another part of Wayanad’s farm economy. Kerala Tourism describes the Priyadarshini Tea Environs near Mananthavady as a place to learn about tea cultivation and processing. Confirm access with the operator before visiting and ask permission before photographing people at work.', sources.wayanadFarms, sources.wayanadTea),
          lastVerified: '2026-12-15',
        },
      ],
      photograph: {
        imageId: 'kerala-tea-plantation-at-wayanad-151206338',
        caption: 'Tea-covered hills in Wayanad. Web copy recompressed from the original.',
        width: 1600,
        height: 1200,
      },
    },
    {
      id: 'kitchens-and-celebrations',
      title: 'Banana leaves and Malabar kitchens',
      claims: [
        claim('onam-practices', 'festivals', 'Pookalam flower arrangements and the sadya feast are among the practices documented for Onam. Kerala Tourism also describes boat races and performance traditions associated with the season. Local programmes offer a better guide to what a visitor will encounter.', sources.onam),
        claim('sadya-and-malabar', 'cuisine', 'A sadya sets a vegetarian meal on a banana leaf, often for Onam or another celebration. Farther north, the Malabar repertoire includes thin rice pathiri, mussel preparations and biryani cooked dum-style in a sealed vessel. These meals belong to different occasions and culinary traditions.', sources.sadya, sources.malabar),
      ],
      photograph: {
        imageId: 'kerala-onam-sadhya-calicut-152672279',
        caption: "A complete Onam sadya served on a fresh banana leaf with rice, pappadam and seasonal accompaniments. Web copy resized and recompressed.",
        width: 1800,
        height: 930,
      },
    },
    {
      id: 'ritual-and-performance',
      title: 'Ritual, theatre and making',
      claims: [
        claim('north-malabar-theyyam', 'culture', 'Theyyam is a ritual tradition of North Malabar, where performance is tied to local shrines and observances. Treat a visit as an invitation to a community event. Ask locally about access and photography before attending.', sources.theyyam),
        claim('kutiyattam-theatre', 'arts', 'In Kutiyattam, trained performers use eye movements and hand gestures to convey a character’s interior life. UNESCO lists this Sanskrit theatre tradition, which is practised in Kerala, on the Representative List of the Intangible Cultural Heritage of Humanity.', sources.kutiyattam),
        claim('kannur-making', 'livelihoods', 'The Responsible Tourism Mission identifies weaving in Kalliasseri and bell-metal work in Kunhimangalam as examples of craft that visitors can learn about in Kannur district. Arrange a visit through a local host and ask permission before photographing people at work.', sources.village),
      ],
      photograph: {
        imageId: 'kerala-theyyam-of-kerala-by-shagil-kannur-120-100275346',
        caption: 'A Theyyam performer with attendants in northern Kerala. Web copy recompressed from the original.',
        width: 1620,
        height: 1080,
      },
    },
    {
      id: 'balaramapuram-textiles',
      title: 'The handlooms of Balaramapuram',
      claims: [
        claim('balaramapuram-handloom', 'arts', 'Balaramapuram, in southern Kerala, is known for fine cotton handloom saris with kasavu borders. Kerala Tourism traces the weaving tradition to artisans who came from Tamil Nadu to work for the Travancore court. Pit-loom weaving links the finished garment to that history of skilled labour.', sources.handloom),
        {
          ...claim('balaramapuram-gi', 'livelihoods', 'India’s geographical indications registry lists Balaramapuram Sarees and Fine Cotton Fabrics. The Kerala Handlooms Directorate describes a local repertoire that includes saris, mundus and the two-piece set mundu. Undyed cotton and jari are familiar features of the tradition.', sources.handloomGi, sources.handloomDirectorate),
          lastVerified: '2026-12-15',
        },
      ],
      photograph: {
        imageId: 'kerala-balaramapuram-handloom-house-123321597',
        caption: 'The Balaramapuram Handloom House, a weavers’ cooperative. Web copy resized and recompressed from the original.',
        width: 2400,
        height: 1351,
      },
    },
    {
      id: 'coastal-fishing-livelihoods',
      title: 'Fishing work on the coast',
      claims: [
        {
          ...claim('marine-fisheries-census', 'livelihoods', 'The 2016 Marine Fisheries Census recorded 220 marine fishing villages and 174 marine fish landing centres in Kerala. Thiruvananthapuram district had the most villages in the survey. The two counts describe different things: settlements where fishing families live and places where crews bring their catch ashore.', sources.marineCensus),
          lastVerified: '2026-12-15',
        },
        {
          ...claim('chellanam-fish-processing', 'livelihoods', 'Fishing livelihoods extend beyond the boat. Kerala’s 2022 Economic Review documents a group of three fisherwomen in Chellanam, Ernakulam district, who sold dried fish using fresh fish sourced nearby. Their enterprise is one documented example of how processing and sales connect a coastal catch to households and markets.', sources.fisheriesEnterprise),
          lastVerified: '2026-12-15',
        },
      ],
      photograph: {
        imageId: 'kerala-fishermen-repairing-their-fishing-net-146115332',
        caption: 'Fishers tend their nets at Kovalam. Web copy resized and recompressed from the Commons derivative.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'field-notes',
      title: 'Places to read in the field',
      claims: [
        claim('protected-habitats', 'nature', 'Periyar and Thattekad offer two different entries into Kerala’s protected habitats. The Forest Department lists Periyar as a tiger reserve and Thattekad as a bird sanctuary. Read each through its habitat and conservation work, and treat sightings as uncertain.', sources.sanctuaries),
        {
          ...claim('periyar-village-ecodevelopment', 'livelihoods', 'At Periyar, conservation also involves the people who depend on the forest. The reserve describes village eco-development as a way to support local livelihoods through participation in forest management.', sources.periyar),
          lastVerified: '2026-12-15',
        },
        claim('three-field-stops', 'destinations', 'Use Alappuzha for the backwater country and nearby Kuttanad, Mattancherry for Kochi’s palace and murals, and Periyar for protected forest. Each stop gives a different lens on how the coast, wetlands and hill country have been inhabited and managed.', sources.kuttanad, sources.palace, sources.sanctuaries),
        claim('visit-working-landscape', 'experiences', 'The Responsible Tourism Mission offers village visits that can include farms, craft workshops and traditional fishing. Choose a visit for the activity and the people hosting it. A short conversation with a maker can tell you more than a circuit of unrelated stops.', sources.village),
        claim('responsible-visit', 'practical', 'Arrange craft and village visits through local hosts. Check access and weather with the operator shortly before a backwater or forest trip, especially during the rainier part of the year. Leave working banks, fields and paths as you found them.', sources.village, sources.climate),
      ],
      photograph: {
        imageId: 'kerala-periyar-tiger-reserve-periyar-lake-kerala-44134722',
        caption: 'Forested slopes above Periyar Lake. Web copy resized and recompressed from the original.',
        width: 2400,
        height: 1604,
      },
    },
  ],
};
