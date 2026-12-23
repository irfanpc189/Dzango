import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Government of Gujarat · History', url: 'https://nri.gujarat.gov.in/Home/HistoryofGujarat' },
  census: { label: 'Census of India · C-16 mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  cag: { label: 'Comptroller and Auditor General · Gujarat profile, 2024–25', url: 'https://digitalreports.cag.gov.in/sfar/gujarat/chapter/1' },
  dholavira: { label: 'UNESCO · Dholavira', url: 'https://whc.unesco.org/en/list/1645/' },
  stepwell: { label: 'UNESCO · Rani-ki-Vav', url: 'https://whc.unesco.org/en/list/922/' },
  ahmedabad: { label: 'UNESCO · Historic City of Ahmadabad', url: 'https://whc.unesco.org/en/list/1551/' },
  route: { label: 'Gujarat Tourism · Ahmedabad, Patan and Modhera', url: 'https://www.gujarattourism.com/content/dam/gujrattourism/images/travel-itinerary/Ahmedabad_Trip.pdf' },
  patola: { label: 'Gujarat Tourism · Patola', url: 'https://gujarattourism.com/north-zone/patan/patola.html' },
  garba: { label: 'UNESCO · Garba of Gujarat', url: 'https://ich.unesco.org/en/RL/garba-of-gujarat-01962' },
  thali: { label: 'Gujarat Tourism · Gujarati Thali', url: 'https://gujarattourism.com/gujarati-cuisines/gujarati-thali.html' },
  forest: { label: 'Gujarat Forest Department · Gir booklet', url: 'https://girlion.gujarat.gov.in/Documents/Uploads/NewsUpdates/GirBooklet.pdf' },
  wildass: { label: 'Gujarat Tourism · Wild Ass Sanctuary', url: 'https://gujarattourism.com/saurashtra/surendranagar/wild-ass-sanctuary-in-little-rann-of-kutch.html' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const gujarat: RegionalEntry = {
  sections: [
    {
      id: 'gujarat-geography',
      title: 'From the salt flats to the coast',
      claims: [
        fact('gujarat-bombay-reorganisation', 'identity', 'The Bombay State reorganisation brought Gujarat into being on 1 May 1960. Its present outline includes mainland districts, the peninsula of Saurashtra and Kachchh, whose salt flats give the western border a very different appearance in the dry season.', sources.state),
        fact('gujarat-peninsulas-and-climate', 'geography', 'Two gulfs divide the Gujarat coast. The Gulf of Kachchh lies between Kachchh and Saurashtra, while the Gulf of Khambhat opens farther east. The drier northwest and the wetter south experience the monsoon differently, so a climate description of the salt flats does not describe the entire state.', sources.state, sources.cag),
        fact('gujarat-2011-languages', 'languages', 'Gujarati is a useful starting point for the state’s language geography. The Census of India’s 2011 mother-tongue tables supply a dated record of linguistic diversity, including returns beyond Gujarati. A state total cannot describe language use in a single town or border district.', sources.census),
      ],
      photograph: {
        imageId: 'gujarat-indian-wild-ass-at-the-little-rann-of-kutch-49789109',
        caption: 'Indian wild asses standing on the dry flats of the Little Rann of Kachchh. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'dholavira-water',
      title: 'Water storage in a Harappan city',
      claims: [
        fact('dholavira-reservoirs', 'history', 'UNESCO describes Dholavira as a Harappan city on Khadir island in the Great Rann of Kachchh. Its reservoirs and channels helped its inhabitants collect and manage water. Their layout makes water storage part of the history of the settlement, alongside its enclosures and streets.', sources.dholavira),
      ],
      photograph: {
        imageId: 'gujarat-system-of-reservoirs-and-canals-found-at-dholavira-72267431',
        caption: 'Stone channels and excavated reservoirs at Dholavira beneath a cloudy sky. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'patan-stepwell',
      title: 'A descent through Rani-ki-Vav',
      claims: [
        fact('rani-ki-vav-architecture', 'architecture', 'Patan’s Rani-ki-Vav descends in levels lined with sculpture. UNESCO dates the stepwell to the eleventh century and describes the structure as an inverted temple. The repeated levels make the relationship between the stairs, the decorated walls and the water shaft visible.', sources.stepwell),
      ],
      photograph: {
        imageId: 'gujarat-rani-ki-vav-step-well-in-patan-gujarat-123028877',
        caption: 'A carved figure stands in a sculpted stone niche at Rani-ki-Vav in Patan. Web copy resized and recompressed.',
        width: 1315, height: 2400,
      },
    },
    {
      id: 'modhera-sun-temple',
      title: 'From the tank to Modhera’s temple',
      claims: [
        fact('modhera-sun-temple-region', 'destinations', 'Modhera is a separate stop from the stepwell and textile workshops of Patan. At the Sun Temple, start at the stepped tank and follow the relationship between open water, stairs and the main structure.', sources.route),
      ],
      photograph: {
        imageId: 'gujarat-sun-temple-modhera-28545269',
        caption: 'Steps surround the tank at the Sun Temple complex in Modhera. Web copy resized and recompressed.',
        width: 2400, height: 683,
      },
    },
    {
      id: 'ahmedabad-neighbourhoods',
      title: 'Behind Ahmedabad’s street façades',
      claims: [
        fact('ahmedabad-pol-houses', 'culture', 'The historic city’s residential pols cluster around routes, entrances and shared spaces. UNESCO’s description places the timber houses alongside civic and religious buildings, giving the neighbourhood pattern as much significance as individual monuments.', sources.ahmedabad),
        fact('gujarat-urban-walk', 'experiences', 'A walk through the historic city lets visitors compare the scale of a lane, the depth of a carved timber frontage and the more open spaces of a market or religious precinct. Follow local guidance in residential lanes and seek permission before photographing interiors.', sources.ahmedabad, sources.route),
      ],
      photograph: {
        imageId: 'gujarat-heritage-haveli-17899184',
        caption: 'An elaborately carved timber window on a haveli in an Ahmedabad pol. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'patola-on-the-loom',
      title: 'Patan’s pattern begins before the loom',
      claims: [
        fact('patan-double-ikat', 'arts', 'Patan patola is a double-ikat tradition. Dyed patterns are prepared in both the warp and the weft before weaving. As those threads meet, the weaver brings separate sets of marks into alignment to form the design.', sources.patola),
        fact('patan-workshop-livelihood', 'livelihoods', 'The Patan textile account describes the preparatory work behind double ikat and its transmission through specialist weaving families. Learning about the labour means looking beyond the finished cloth to tying, dyeing and aligning the yarn.', sources.patola),
      ],
      photograph: {
        imageId: 'gujarat-loom-to-weave-patola-31365910',
        caption: 'Colourful patterned threads and wooden bars on Patola looms in Patan. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'garba-circle',
      title: 'The circle in Navratri',
      claims: [
        fact('gujarat-garba', 'festivals', 'UNESCO describes Garba as a devotional dance for Navratri, often organised around a lamp or image of the goddess. The circular movement can accommodate many participants and allows the rhythm to build as the dancers move together.', sources.garba),
      ],
      photograph: {
        imageId: 'gujarat-garba-dance-41476962',
        caption: 'Dancers in brightly coloured clothing perform Garba during Navratri in Vadodara. Web copy resized and recompressed.',
        width: 1532, height: 2400,
      },
    },
    {
      id: 'gujarati-thali',
      title: 'The Gujarati thali as a meal',
      claims: [
        fact('gujarati-thali-cuisine', 'cuisine', 'Gujarat Tourism’s thali brings together breads or rice, pulses, vegetables, savouries and sweets in individual servings. The arrangement makes contrasts in flavour and texture part of the meal. The contents vary with locality, season and kitchen.', sources.thali),
      ],
      photograph: {
        imageId: 'gujarat-gujarati-thali-ahmedabad-203613311',
        caption: "Traditional Gujarati thali served in Ahmedabad with rotli, dal, kadhi, farsan and seasonal dishes. Web copy resized and recompressed.",
        width: 1800,
        height: 1304,
      },
    },
    {
      id: 'gujarat-protected-landscapes',
      title: 'Lion country and the open salt flats',
      claims: [
        fact('gujarat-gir-and-rann', 'nature', 'Gir and the Little Rann protect very different animals and habitats. The Gir landscape is associated with Asiatic lions, while the Little Rann’s open saline landscape is associated with the Indian wild ass. Each reserve has its own access arrangements.', sources.forest, sources.wildass),
        fact('gujarat-practical-access', 'practical', 'Confirm permitted routes, current opening periods and local travel conditions before visiting a reserve. Patan, Modhera and old Ahmedabad offer alternatives on different days, with their own opening and access arrangements.', sources.forest, sources.wildass, sources.route),
      ],
      photograph: {
        imageId: 'gujarat-asiatic-lions-in-gir-national-park-49275370',
        caption: 'Asiatic lions resting on dry ground among trees in Gir. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
  ],
};
