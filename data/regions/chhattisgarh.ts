import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Chhattisgarh Revenue Department · State profile', url: 'https://revenue.cg.nic.in/StateProfile.aspx' },
  law: { label: 'Chhattisgarh Finance Department · Reorganisation Act 2000', url: 'https://finance.cg.gov.in/Rules_Act/Reorganisation%20Act-2000/Reorganisation%20Act%2C2000%28English%29.PDF' },
  map: { label: 'Survey of India · Chhattisgarh state map, 2025', url: 'https://surveyofindia.gov.in/UserFiles/files/Chhattisgarh-state-map-2025.pdf' },
  census: { label: 'Census of India · C-16 mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  falls: { label: 'Chhattisgarh Tourism Board · Chitrakote', url: 'https://tourism.cgstate.gov.in/destinations/Bastar/Chitrakote' },
  bastar: { label: 'Bastar district · Places of interest', url: 'https://bastar.gov.in/en/tourism/places-of-interest/' },
  sirpur: { label: 'Ministry of Tourism · Sirpur', url: 'https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/raipur/sirpur.html' },
  craft: { label: 'Bastar district · Handicraft', url: 'https://bastar.gov.in/en/departments/handicraft/' },
  dhokra: { label: 'Ministry of Tourism · Bastar Dhokra', url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/bastar-dhokra' },
  festival: { label: 'Ministry of Tourism · Bastar Dussehra', url: 'https://www.incredibleindia.gov.in/en/festivals-and-events/chhattisgarh/bastar-dussehra' },
  anthro: { label: 'Anthropological Survey of India · Ethnic groups in border regions of Chhattisgarh', url: 'https://ansi.gov.in/wp-content/uploads/2025/03/Report-on-Ethnic-Groups-in-Inter-State-Borders-of-Chhattisgarh-India-Identities-Intra-and-Inter-ethnic-relationships-and-Developmental-Concerns.pdf' },
  food: { label: 'Ministry of Tourism · Raipur food traditions', url: 'https://www.incredibleindia.gov.in/en/chhattisgarh/raipur/exploring-the-culinary-delights-of-raipur' },
  temple: { label: 'Kabirdham district · Bhoramdev Temple', url: 'https://kawardha.gov.in/en/tourist-place/bhoramdev-templekawardha/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const chhattisgarh: RegionalEntry = {
  sections: [
    {
      id: 'chhattisgarh-plains-and-borderlands',
      title: 'The central plains and their edges',
      claims: [
        fact('cg-statehood', 'identity', 'Chhattisgarh was formed from Madhya Pradesh on 1 November 2000. Raipur serves as the capital. Today’s boundary provides the frame for the entry, though communities in the north and south have histories and trade links that cross it.', sources.law, sources.state),
        fact('cg-plains-and-rivers', 'geography', 'The plains of the upper Mahanadi and the plateau and forest country of Bastar sit in different river systems. On the state map, the Indravati runs across the south towards the Godavari system.', sources.state, sources.map),
        fact('cg-census-mother-tongues', 'languages', 'The 2011 mother-tongue census records Chhattisgarhi and other language returns in the state. The Anthropological Survey’s border-region account offers a more local scale for understanding communities whose speech and everyday links cross state lines.', sources.census, sources.anthro),
      ],
    },
    {
      id: 'chitrakote-and-indravati',
      title: 'The Indravati at Chitrakote',
      claims: [
        fact('cg-chitrakote-landscape', 'destinations', 'At Chitrakote the Indravati spreads across a curved edge before dropping below the plateau. Visually it belongs to the whole river, so the breadth of the water and the appearance of the fall vary through the year.', sources.falls),
      ],
      photograph: {
        imageId: 'chhattisgarh-chitrakot-waterfall-bastar-178839167',
        caption: 'Mist rises beside the drop at Chitrakote Falls in Bastar. Web copy resized and recompressed.',
        width: 1802, height: 2400,
      },
    },
    {
      id: 'tirathgarh-water',
      title: 'Tirathgarh’s stepped descent',
      claims: [
        fact('cg-tirathgarh-visit', 'experiences', 'Tirathgarh descends in stages in the Kanger Valley landscape. A visit can reveal how water, rock steps and the wooded setting frame each other. Use open paths and check conditions before approaching a viewpoint.', sources.bastar),
      ],
      photograph: {
        imageId: 'chhattisgarh-tirathgarh-waterfall-bastar-60018896',
        caption: 'Water drops past a shaded rock face at Tirathgarh in Bastar. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'sirpur-bricks',
      title: 'Sirpur in brick and stone',
      claims: [
        fact('cg-sirpur-temple', 'history', 'Sirpur on the Mahanadi preserves evidence of more than one religious tradition. The Lakshmana temple gives a concrete place to start, with a brick superstructure and carved stone at the entrance.', sources.sirpur),
      ],
      photograph: {
        imageId: 'chhattisgarh-lakshmana-temple-site-sirpur-chhattisgarh-129575341',
        caption: 'The Lakshmana Temple rises from the excavated Sirpur site near the Mahanadi. Web copy resized and recompressed.',
        width: 2400, height: 1599,
      },
    },
    {
      id: 'bhoramdeo-stone',
      title: 'Layers of carving at Bhoramdeo',
      claims: [
        fact('cg-bhoramdeo-carving', 'architecture', 'The Bhoramdeo temple complex offers an example of stone-built architecture in the western part of Chhattisgarh. The carved exterior and the raised platform reward a reading around the whole structure.', sources.temple),
      ],
      photograph: {
        imageId: 'chhattisgarh-bhoramdev-temple-49378122',
        caption: 'A carved stone tower above the Bhoramdeo Temple entrance. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'bastar-dussehra-gathering',
      title: 'Bastar Dussehra in Jagdalpur',
      claims: [
        fact('cg-bastar-dussehra', 'festivals', 'Bastar Dussehra centres on Danteshwari and the ritual life of the region. The chariot and the involvement of communities across Bastar make the event a civic and religious gathering specific to Jagdalpur and its surroundings.', sources.festival),
      ],
      photograph: {
        imageId: 'chhattisgarh-famous-dussehra-bastar-jagdalpur-chhattisgarh-146813112',
        caption: 'Crowds gather before lit buildings during Bastar Dussehra in Jagdalpur. Web copy recompressed.',
        width: 1920, height: 1088,
      },
    },
    {
      id: 'bastar-weekly-market',
      title: 'Bastar\'s weekly markets',
      claims: [
        fact('cg-community-gathering', 'culture', 'Bastar’s gatherings bring communities into shared space through work, religion and exchange. A district festival account and the Anthropological Survey’s community research describe different scales of participation.', sources.festival, sources.anthro),
      ],
      photograph: {
        imageId: 'chhattisgarh-local-bazaar-100120999',
        caption: 'Two vendors interact at a weekly market in Bastar. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'bastar-metal-craft',
      title: 'Casting through a wax model',
      claims: [
        fact('cg-bastar-dhokra', 'arts', 'Bastar’s dhokra workers model a form in wax, encase it in a mould and cast metal into the space left by the wax. The resulting piece can retain textures made during modelling.', sources.craft, sources.dhokra),
      ],
      photograph: {
        imageId: 'chhattisgarh-dokra-from-tribes-of-bastar-dscn1172-01-99941905',
        caption: 'Three cast metal figures identified as Bastar dokra. Web copy resized and recompressed.',
        width: 2400, height: 2104,
      },
    },
    {
      id: 'bastar-workshop',
      title: 'At work in a Bastar workshop',
      claims: [
        fact('cg-bastar-workshops', 'livelihoods', 'Bastar district identifies metalwork and other craft production as local livelihoods. Learn how workshop steps and markets connect before interpreting one finished object as the full account of the craft.', sources.craft, sources.dhokra),
      ],
      photograph: {
        imageId: 'chhattisgarh-at-workshop-5751451',
        caption: 'A craftsperson works directly on a figure in a Kondagaon workshop. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'cg-rice-and-griddles',
      title: 'Rice at the table',
      claims: [
        fact('cg-chila-cuisine', 'cuisine', 'Rice cultivation is part of the economic geography of Chhattisgarh. Chila, a thin griddle preparation made in several ways, offers a small-scale look at how flour or batter enters everyday cooking.', sources.state, sources.food),
      ],
      photograph: {
        imageId: 'chhattisgarh-landscape-of-mandwa-jagdalpur-chhattisgarh-134556463',
        caption: 'Green agricultural fields beneath monsoon clouds near Mandwa in Bastar. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'kanger-valley-forest',
      title: 'Forest and limestone at Kanger Valley',
      claims: [
        fact('cg-kanger-habitat', 'nature', 'The Bastar district’s visitor information sets caves and waterfalls within the forested Kanger Valley. The valley’s habitat includes watercourses and limestone features as well as woodland.', sources.bastar),
        fact('cg-seasonal-travel', 'practical', 'Check road and cave access with the district and park authorities before travel, especially during the monsoon. Ask about local permissions when approaching markets, workshops and religious events.', sources.bastar, sources.falls),
      ],
      photograph: {
        imageId: 'chhattisgarh-kutumsar-caves-60541845',
        caption: 'Mineral formations hang from the ceiling inside Kutumsar Cave. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
  ],
};
