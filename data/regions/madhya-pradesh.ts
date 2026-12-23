import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · Formation of Madhya Pradesh under the States Reorganisation Act', url: 'https://www.indiacode.nic.in/bitstream/123456789/1680/1/a1956-37.pdf#page=6' },
  boundary: { label: 'Chhattisgarh Finance Department · Madhya Pradesh Reorganisation Act 2000', url: 'https://finance.cg.gov.in/Rules_Act/Reorganisation%20Act-2000/Reorganisation%20Act%2C2000%28English%29.PDF' },
  census: { label: 'Census of India · C-16 mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  sanchi: { label: 'UNESCO · Buddhist Monuments at Sanchi', url: 'https://whc.unesco.org/en/list/524/' },
  bhimbetka: { label: 'UNESCO · Rock Shelters of Bhimbetka', url: 'https://whc.unesco.org/en/list/925/' },
  khajuraho: { label: 'UNESCO · Khajuraho Group of Monuments', url: 'https://whc.unesco.org/en/list/240/' },
  mp: { label: 'Ministry of Tourism · Madhya Pradesh', url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh' },
  workshops: { label: 'Madhya Pradesh Tourism · Maheshwar weaving and Bagh printing', url: 'https://www.mptourism.com/the-heritage-weave-of-maheshwar-and-the-prints-of-bagh.html' },
  arts: { label: 'Madhya Pradesh Tourism · Arts and handicrafts', url: 'https://www.mptourism.com/timeless-art-and-handicrafts-of-madhya-pradesh.html' },
  festival: { label: 'Madhya Pradesh Tourism · Bhagoria Festival', url: 'https://www.mptourism.com/bhagoria-festival-of-madhya-pradesh.html' },
  river: { label: 'Madhya Pradesh Tourism · Bhedaghat guide', url: 'https://www.mptourism.com/pdf/Jabalpur/bhedaghat%20Destination%20Brochure.pdf' },
  kanha: { label: 'Madhya Pradesh Tourism · Kanha and regional itinerary', url: 'https://www.mptourism.com/bhopal-pachmarhi-jabalpur-kanha-itinerary.aspx' },
  indore: { label: 'Ministry of Tourism · Indore street food', url: 'https://www.incredibleindia.gov.in/en/madhya-pradesh/indore/must-try-street-food-in-indore-by' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const madhyaPradesh: RegionalEntry = {
  sections: [
    {
      id: 'mp-regional-identity',
      title: 'A central state with changing borders',
      claims: [
        fact('mp-1956-2000-borders', 'identity', 'The States Reorganisation Act formed a new Madhya Pradesh in 1956. The 2000 legislation separated Chhattisgarh. Those dates matter when reading old maps and statistical accounts whose boundaries differ from the present state.', sources.law, sources.boundary),
        fact('mp-language-returns', 'languages', 'Hindi is prominent in the 2011 mother-tongue tables. The records also contain distinct returns for languages and varieties used across central India. A dated census table is a starting point for further district and community research.', sources.census),
      ],
    },
    {
      id: 'sanchi-gateways',
      title: 'Circling the stupa at Sanchi',
      claims: [
        fact('mp-sanchi-buddhist-record', 'history', 'The Buddhist monuments at Sanchi include stupas, pillars and other structures built across centuries. The carved gateways at the Great Stupa signal a route of approach and movement around the monument.', sources.sanchi),
      ],
      photograph: {
        imageId: 'madhya-pradesh-great-stupa-of-sanchi-madhya-pradesh-199204221',
        caption: 'The stone railing and upper dome of the Great Stupa at Sanchi. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'bhimbetka-painted-shelters',
      title: 'Painting on the shelter walls',
      claims: [
        fact('mp-bhimbetka-shelters', 'culture', 'UNESCO describes Bhimbetka as rock shelters in sandstone outcrops, with paintings attributed to different periods. The pictures belong inside a landscape of shelter and repeated human use. Their age and setting call for care rather than touching or tracing the painted surfaces.', sources.bhimbetka),
      ],
      photograph: {
        imageId: 'madhya-pradesh-bhimbetka-rock-shelter-paintings-49540090',
        caption: 'Pigment traces on the sandstone wall inside a Bhimbetka rock shelter. Web copy recompressed.',
        width: 2340, height: 2233,
      },
    },
    {
      id: 'khajuraho-temple-form',
      title: 'Reading Khajuraho from the ground up',
      claims: [
        fact('mp-khajuraho-architecture', 'architecture', 'The Khajuraho group includes temples built under the Chandelas. The curving towers, layered platforms and sculptural bands are parts of a single architectural sequence, so the exterior can be read in the order in which a visitor approaches it.', sources.khajuraho),
      ],
      photograph: {
        imageId: 'madhya-pradesh-kandariya-mahadeva-temple-at-khajuraho-madhya-pradesh-198773680',
        caption: 'A path leads towards the carved towers of Kandariya Mahadeva Temple. Web copy resized and recompressed.',
        width: 1802, height: 2400,
      },
    },
    {
      id: 'mandus-water-and-palaces',
      title: 'Between Mandu’s tanks',
      claims: [
        fact('mp-mandu-jahaz-mahal', 'destinations', 'Mandu’s Jahaz Mahal occupies a narrow position between bodies of water. Its elongated plan reads differently from a palace built around one large courtyard. Walk the permitted approach to understand the connection between plan, tanks and setting.', sources.mp),
      ],
      photograph: {
        imageId: 'madhya-pradesh-jahaz-mahal-mandu-21604100',
        caption: 'A wide view of Jahaz Mahal and the surrounding grounds in Mandu. Web copy resized and recompressed.',
        width: 2400, height: 633,
      },
    },
    {
      id: 'maheshwar-textiles',
      title: 'Thread and work in Maheshwar',
      claims: [
        fact('mp-maheshwar-weaving', 'livelihoods', 'Maheshwar’s handloom industry survives at the Narmada town through workshop work and the circulation of finished cloth. The craft account describes how the designs of Maheshwari fabrics relate to borders and the selection of threads.', sources.workshops),
      ],
      photograph: {
        imageId: 'madhya-pradesh-handloom-weaver-in-maheshwar-fort-khargone-district-madhya-pradesh-82529359',
        caption: 'A weaver operates a handloom in Maheshwar Fort. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'bagh-printed-cloth',
      title: 'Repeating a block design in Bagh',
      claims: [
        fact('mp-bagh-block-print', 'arts', 'Bagh printing uses carved blocks to repeat patterns on cloth. The craft has stages of preparation, printing and washing, so the final repeated design is only the most visible part of the work.', sources.workshops, sources.arts),
      ],
      photograph: {
        imageId: 'madhya-pradesh-a-traditional-bagh-print-craftsman-mohammed-bilal-khatri-from-bagh-madhy-43275647',
        caption: 'Bagh print craftsperson Mohammed Bilal Khatri displays patterned textiles at a crafts fair. Web copy resized and recompressed.',
        width: 2400, height: 1697,
      },
    },
    {
      id: 'bhagoria-haat',
      title: 'Market gatherings before Holi',
      claims: [
        fact('mp-bhagoria-festival', 'festivals', 'Bhagoria in western Madhya Pradesh is associated with Bhil and Bhilala communities and a sequence of village markets before Holi. Its civic and social context matters alongside the music and dancing that a visitor sees.', sources.festival),
      ],
      photograph: {
        imageId: 'madhya-pradesh-bhagoria-festival-149100351',
        caption: 'People in bright clothing gather at a Bhagoria celebration. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'indore-breakfast',
      title: 'A morning meal in Indore',
      claims: [
        fact('mp-indore-poha', 'cuisine', 'Poha uses flattened rice, dressed with seasoning and garnishes. In Indore it is commonly encountered as breakfast, and it can be served alongside jalebi as part of the city’s street-food tradition.', sources.indore),
      ],
      photograph: {
        imageId: 'madhya-pradesh-indori-poha-jalebi-40761441',
        caption: "Spiced flattened-rice poha topped with sev and paired with crisp coiled jalebi. Web copy resized and recompressed.",
        width: 1800,
        height: 1350,
      },
    },
    {
      id: 'bhedaghat-narmada',
      title: 'The Narmada through marble',
      claims: [
        fact('mp-bhedaghat-river', 'geography', 'At Bhedaghat the Narmada flows between marble cliffs. The views from the water and from the banks show different aspects of the same gorge. Seasonal river conditions affect access to on-water viewpoints.', sources.river),
        fact('mp-bhedaghat-experiences', 'experiences', 'Compare the calmer reach around the Marble Rocks with the movement of the river near Dhuandhar. Ask locally about navigation, visibility and current restrictions before settling on one way to see the river.', sources.river),
      ],
      photograph: {
        imageId: 'madhya-pradesh-marble-rocks-bhedaghat-49799102',
        caption: 'The Narmada winds through a rocky gorge at Bhedaghat. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'kanha-grassland',
      title: 'Kanha’s grassland and forest',
      claims: [
        fact('mp-kanha-barasingha', 'nature', 'Kanha’s habitats include forest and grassland, and the reserve is associated with the conservation of the hard-ground barasingha. Grassland is part of the conservation story rather than a gap between forested areas.', sources.kanha),
        fact('mp-field-practical', 'practical', 'Book forest visits with the authorised operator and check current river and monument access independently. Allow for different travel distances between the Bhopal heritage sites, the Narmada around Jabalpur and Kanha.', sources.kanha, sources.river, sources.mp),
      ],
      photograph: {
        imageId: 'madhya-pradesh-barasingha-at-kanha-national-park-49799251',
        caption: 'A barasingha stands among dry grasses in Kanha National Park. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
  ],
};
