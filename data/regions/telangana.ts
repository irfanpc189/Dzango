import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Government of Telangana · State profile', url: 'https://www.telangana.gov.in/About/State-Profile/' },
  statistics: { label: 'Government of Telangana · Statistical Abstract 2021', url: 'https://telangana.gov.in/wp-content/uploads/2023/05/Telangana-Statistical-Abstract-2021.pdf#page=7' },
  census: { label: 'Census of India · Andhra Pradesh C-16 mother tongues (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10193' },
  hyderabad: { label: 'Hyderabad district · History and culture', url: 'https://hyderabad.telangana.gov.in/history/' },
  heritage: { label: 'Hyderabad district · Culture and heritage', url: 'https://hyderabad.telangana.gov.in/culture-heritage/' },
  ramappa: { label: 'UNESCO World Heritage Centre · Kakatiya Rudreshwara (Ramappa) Temple', url: 'https://whc.unesco.org/en/list/1570/' },
  ikat: { label: 'National Portal of India · Pochampalli Ikat', url: 'https://www.india.gov.in/explore-india/odop/details/pochampalli-ikat' },
  festivals: { label: 'Telangana Tourism · Festivals and fairs', url: 'https://tourism.telangana.gov.in/page/festivals-and-fairs' },
  bonalu: { label: 'Hyderabad district · Bonalu', url: 'https://hyderabad.telangana.gov.in/festival/bonalu/' },
  medaram: { label: 'Mulugu district · Medaram Jathara', url: 'https://mulugu.telangana.gov.in/tourist-place/medaram-jathara/' },
  food: { label: 'Hyderabad district · Culinary traditions', url: 'https://hyderabad.telangana.gov.in/culinary-delight/culinary-delight/' },
  haleem: { label: 'Intellectual Property India · Hyderabad Haleem', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/193' },
  reserves: { label: 'National Tiger Conservation Authority · Tiger reserves and official booking', url: 'https://ntca.gov.in/tiger-reserves/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const telangana: RegionalEntry = {
  sections: [
    {
      id: 'telangana-plateau-and-state',
      title: 'A Deccan state with an older history',
      claims: [
        fact('telangana-formation', 'identity', 'Telangana became a state on 2 June 2014. The new state boundary provides one way to organize its records. Its towns, rural communities and earlier political histories predate that boundary.', sources.state),
        fact('telangana-river-basins', 'geography', 'The Godavari and Krishna are major river systems in the Telangana state profile. Their basins connect areas of the Deccan plateau that have different slopes and drainage routes. A description of one valley or city cannot stand in for the entire plateau.', sources.state, sources.statistics),
        fact('telangana-census-language-borders', 'languages', 'The 2011 Census mother-tongue workbook lists Telangana’s districts within the Andhra Pradesh of 2011. For a historical language comparison, read the district rows with their census boundaries. State totals from the undivided state have a different denominator from the present-day Telangana profile.', sources.census, sources.state),
      ],
    },
    {
      id: 'palampet-kakatiya-craft',
      title: 'Brick and stone at Palampet',
      claims: [
        fact('ramappa-kakatiya-heritage', 'history', 'The Kakatiya Rudreshwara temple at Palampet is also called Ramappa Temple. UNESCO describes its construction beginning in 1213, during the Kakatiya period. The sculpted stone supports and the brick superstructure show how builders combined materials in one building.', sources.ramappa),
        fact('ramappa-carvings-and-structure', 'architecture', 'At Ramappa, UNESCO draws attention to carved stone, decorative brackets and lightweight bricks in the upper structure. Read the carving in relation to the supports and walls around it. Follow the site’s posted restrictions on where to stand and photograph.', sources.ramappa),
      ],
      photograph: {
        imageId: 'telangana-ramappa-temple-complex-unesco-world-heritage-site-at-palampet-29-154801480',
        caption: 'A shrine in the Ramappa Temple complex at Palampet. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'hyderabad-street-and-table',
      title: 'Hyderabad from the market street',
      claims: [
        fact('qutb-shahi-city', 'history', 'Hyderabad district’s history places the foundation of the city under Muhammad Quli Qutb Shah in 1591. Charminar is an anchor for reading the old city. The market streets around it remain active commercial spaces.', sources.hyderabad, sources.heritage),
        fact('hyderabad-biryani-and-haleem', 'cuisine', 'Hyderabad’s district guide documents biryani and haleem among the city’s foods. Hyderabad Haleem also has a geographical indication. They are separate dishes, with the rice and meat of biryani offering a different preparation from the slow-cooked grain and meat of haleem.', sources.food, sources.haleem),
        fact('hyderabad-and-palampet', 'destinations', 'Plan Hyderabad and Palampet as different visits. The old city is read through streets and markets as well as monuments. At Palampet, time in the temple precinct makes it possible to compare structure, carving and setting at a different scale.', sources.heritage, sources.ramappa),
      ],
      photograph: {
        imageId: 'telangana-view-of-charminar-from-laad-bazzar-hyderabad-10320-198846109',
        caption: 'The Charminar seen from Laad Bazaar, Hyderabad. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'flowers-and-processions',
      title: 'Flowers and neighbourhood observances',
      claims: [
        fact('bathukamma-flower-stacks', 'festivals', 'Bathukamma centres on arrangements of flowers. The period of celebration includes gatherings and immersion at some sites. Details vary by group and neighbourhood, so use local information when deciding where and how to attend.', sources.festivals),
        fact('bonalu-and-medaram', 'culture', 'Hyderabad district describes Bonalu as a festival in which offerings are made to the goddess. In Mulugu district, Medaram Jathara commemorates Sammakka and Saralamma and has roots in a local tribal tradition. They are distinct observances, with different communities, settings and stories.', sources.bonalu, sources.medaram),
      ],
      photograph: {
        imageId: 'telangana-bathukamma-celebrations-at-ramalayam-temple-kukatpally-110843001',
        caption: 'Bathukamma at the Ramalayam Temple in Kukatpally. Web copy resized and recompressed.',
        width: 2400, height: 1349,
      },
    },
    {
      id: 'pattern-before-weaving',
      title: 'Making a pattern before the cloth',
      claims: [
        fact('pochampally-ikat-process', 'arts', 'Pochampalli ikat forms patterns by tying and dyeing sections of yarn before weaving. Aligning the pre-dyed threads as the cloth is made brings those separate marks into a design.', sources.ikat),
        fact('ikat-workshop-credit', 'livelihoods', 'A piece of ikat records different workshop tasks, from marking and dyeing threads to setting up and working the loom. When a maker offers a visit, ask which steps are done there and credit the people who explain their work.', sources.ikat),
      ],
    },
    {
      id: 'telangana-forest-visits',
      title: 'Forest visits beyond the capital',
      claims: [
        fact('telangana-tiger-reserves', 'nature', 'The National Tiger Conservation Authority lists Amrabad and Kawal as tiger reserves in Telangana. Both are places to learn about protected habitats. A designation alone gives no assurance of a wildlife encounter.', sources.reserves),
        fact('telangana-reserve-visit', 'practical', 'Use the reserve’s official visitor information to check gates, access and transport before setting out. Keep to authorized routes and follow local guidance about noise and wildlife.', sources.reserves),
        fact('telangana-visit-workshop', 'experiences', 'A host-led visit to a Pochampally workshop offers a way to follow a pattern backwards from the finished cloth to the dyed yarn. Arrange it in advance and ask before photographing work in progress.', sources.ikat),
      ],
    },
  ],
};
