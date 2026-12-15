import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · The Punjab Reorganisation Act, 1966 (Act No. 31)', url: 'https://www.indiacode.nic.in/' },
  census: { label: 'Census of India · Chandigarh C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42525' },
  chdPortal: { label: 'Chandigarh Administration · City profile, master plan and sectors', url: 'https://chandigarh.gov.in/' },
  chdTourism: { label: 'Chandigarh Tourism · Architecture, gardens and Sukhna sanctuary', url: 'https://chandigarhtourism.gov.in/' },
  unescoCapitol: { label: 'UNESCO World Heritage Centre · The Architectural Work of Le Corbusier (Capitol Complex, Site 132bis)', url: 'https://whc.unesco.org/en/list/132/' },
  moefSukhna: { label: 'Ministry of Environment · Sukhna Wildlife Sanctuary notification', url: 'https://moef.gov.in/' },
  incredibleChd: { label: 'Incredible India · Chandigarh modern heritage', url: 'https://www.incredibleindia.gov.in/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const chandigarh: RegionalEntry = {
  sections: [
    {
      id: 'union-territory-and-post-1947-plan',
      title: 'A post-Independence capital at the Shivalik edge',
      claims: [
        claim('chandigarh-ut-1966-status', 'identity', 'Commissioned after the 1947 Partition as Punjab’s new capital, Chandigarh became a Union Territory under the Punjab Reorganisation Act, 1966 (1 November 1966), serving simultaneously as the shared capital of Punjab and Haryana.', sources.reorganisation, sources.chdPortal),
        claim('chandigarh-shivalik-geography', 'geography', 'Laid across a gentle alluvial slope between seasonal Patiala-ki-Rao and Sukhna Choe streams directly beneath the Shivalik foothills, the city divides into orthogonal 800-by-1,200-metre neighbourhood sectors threaded by green belts.', sources.chdPortal, sources.chdTourism),
        claim('chandigarh-census-languages', 'languages', 'In the 2011 Census mother-tongue table (C-16) for Chandigarh, Hindi and Punjabi dominate reported household mother tongues alongside smaller Urdu, Nepali, Bhojpuri and Haryanvi rows typical of an administrative service city; tables document 2011 Census mother-tongue returns.', sources.census),
      ],
    },
    {
      id: 'capitol-complex-open-hand',
      title: 'Emblem of the Capitol Complex',
      claims: [
        claim('chandigarh-open-hand-sculpture', 'architecture', 'Inscribed as part of UNESCO’s transnational Architectural Work of Le Corbusier (Site No. 132bis, 2016), Chandigarh’s Sector 1 Capitol Complex is crowned by the pivoted Open Hand sculpture symbolising open civic exchange.', sources.unescoCapitol, sources.chdPortal),
      ],
      photograph: {
        imageId: 'chandigarh-the-open-hand-monument-capitol-complex-chandigarh-51124833',
        caption: 'Wind-pivoting Open Hand Monument inside the Sector 1 Capitol Complex. Web copy resized and recompressed.',
        width: 1990,
        height: 2400,
      },
    },
    {
      id: 'palace-of-assembly-geometry',
      title: 'Legislature chamber in sculptural concrete',
      claims: [
        claim('chandigarh-assembly-hall', 'history', 'Designed in the 1950s and inaugurated in the early 1960s alongside India’s newly built provincial institutions, the Palace of Assembly pairs raw board-formed beton brut concrete colonnades with a hyperbolic paraboloid assembly tower reflected in ceremonial pools.', sources.unescoCapitol, sources.chdTourism),
      ],
      photograph: {
        imageId: 'chandigarh-assembly-building-chandigarh-50720275',
        caption: 'Dusk illumination across the Palace of Assembly reflection pool in Sector 1. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'secretariat-and-brise-soleil',
      title: 'Solar louvres across the Secretariat elevation',
      claims: [
        claim('chandigarh-secretariat-climate', 'architecture', 'The eight-storey Secretariat integrates deep concrete brise-soleil grilles to shade workspaces from harsh northern plains sun while preserving views toward the Shivalik horizon.', sources.unescoCapitol, sources.chdPortal),
      ],
      photograph: {
        imageId: 'chandigarh-chandigarh-secretariat-2816943',
        caption: 'Reinforced-concrete brise-soleil grid facade of the Chandigarh Secretariat. Web copy resized and recompressed.',
        width: 2048,
        height: 1365,
      },
    },
    {
      id: 'tower-of-shadows-climatic-study',
      title: 'Seasonal light inside the Tower of Shadows',
      claims: [
        claim('chandigarh-tower-of-shadows-solar', 'experiences', 'Positioned on the Capitol Complex promenade between the Assembly and High Court, the open-sided Tower of Shadows demonstrates solar orientation by calibrating horizontal and vertical concrete baffles to block direct summer sun.', sources.unescoCapitol, sources.chdTourism),
      ],
      photograph: {
        imageId: 'chandigarh-the-shadow-tower-capitol-complex-chandigarh-51123680',
        caption: 'Concrete louvres and columns of the Tower of Shadows at Capitol Complex. Web copy resized and recompressed.',
        width: 2400,
        height: 1350,
      },
    },
    {
      id: 'gandhi-bhawan-and-campus-modernism',
      title: 'Pierre Jeanneret’s campus auditorium',
      claims: [
        claim('chandigarh-gandhi-bhawan-university', 'arts', 'Beyond Sector 1, Panjab University’s Sector 14 campus preserves key mid-century buildings led by Pierre Jeanneret and Indian collaborators—exemplified by Gandhi Bhawan hovering in a shallow pool—alongside Chandigarh’s legacy of architectural, mural and sculptural craft.', sources.chdTourism, sources.incredibleChd),
      ],
      photograph: {
        imageId: 'chandigarh-gandhi-bhawan-chandigarh-163540089',
        caption: 'Angular concrete planes of Gandhi Bhawan reflected in its pool at Panjab University. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'museum-and-art-gallery-sector-10',
      title: 'Gandhara stone, Pahari miniatures and city archives',
      claims: [
        claim('chandigarh-museum-collections', 'history', 'Housed in a cantilevered Sector 10 pavilion designed under Le Corbusier’s studio plan, the Government Museum and Art Gallery preserves post-Partition distributed collections of Gandhara sculptures, Kangra and Basohli Pahari miniatures and modern Indian painting.', sources.chdPortal, sources.chdTourism),
      ],
      photograph: {
        imageId: 'chandigarh-a-rather-industrial-looking-building-of-the-chandigarh-museum-4355459442-87674729',
        caption: 'Exposed concrete facade of the Government Museum and Art Gallery in Sector 10. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'sector-17-livelihoods-and-public-squares',
      title: 'Pedestrian piazzas, services and civic markets',
      claims: [
        claim('chandigarh-sector17-livelihoods', 'livelihoods', 'Without heavy rural agriculture inside the core urban grid, Chandigarh’s economy centres on provincial administration, university education, health services and pedestrian commercial piazzas led by Sector 17 alongside street-food and evening markets blending Punjabi and Haryanvi kitchens.', sources.chdPortal, sources.chdTourism),
        claim('chandigarh-cuisine-civic-culture', 'cuisine', 'Everyday kitchens and Sector markets serve northern wheat rotis, kulchas, tandoori snacks and winter mustard greens alongside pan-regional café culture shaped by university students and public-sector families.', sources.chdTourism, sources.incredibleChd),
      ],
      photograph: {
        imageId: 'chandigarh-rooster-fountain-sector-17-chandigarh-137572719',
        caption: 'Public fountain square inside Sector 17 pedestrian piazza, Chandigarh. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'leisure-valley-and-rose-festivals',
      title: 'Linear botanical parks and spring flower fairs',
      claims: [
        claim('chandigarh-rose-garden-festivals', 'festivals', 'Structured along a continuous green valley running northeast to southwest, the Zakir Hussain Rose Garden hosts annual spring botanical displays alongside community Lohri, Teej and autumn art gatherings across Chandigarh’s Leisure Valley.', sources.chdTourism, sources.chdPortal),
      ],
      photograph: {
        imageId: 'chandigarh-rose-garden-chandigarh-116556581',
        caption: 'Spring flowering avenues inside Zakir Hussain Rose Garden in Sector 16. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'sukhna-reservoir-and-watershed-ecology',
      title: 'Shivalik reservoir and Sukhna wildlife watershed',
      claims: [
        claim('chandigarh-sukhna-ecology', 'nature', 'Dammed in 1958 across the seasonal Sukhna Choe at the foot of the hills, Sukhna Lake and the adjoining Sukhna Wildlife Sanctuary protect seasonal migratory waterfowl, sambhar deer and dry-deciduous Shivalik scrub forests at the city’s northern edge.', sources.moefSukhna, sources.chdTourism),
        claim('chandigarh-destinations-and-practical', 'destinations', 'While DZÖNGA’s Rock Garden entry stays in draft review, walking tours connect Sector 1’s Capitol Complex and Sector 10’s museum zone with Sector 17 plazas and morning bund walks along Sukhna Lake.', sources.chdTourism, sources.unescoCapitol),
        claim('chandigarh-culture-cycling-practical', 'culture', 'Tree-lined V7 cycle tracks and quiet sector greenways remain central to neighbourhood walking life; book free guided visits to the Capitol Complex through the official tourist bureau with valid photo identification and observe Sukhna boating and no-plastic rules.', sources.chdPortal, sources.chdTourism),
        claim('chandigarh-practical-checklist', 'practical', 'Confirm Capitol Complex entry pass hours prior to weekday visits, carry photo ID for high-security government grounds, and check winter fog conditions or migratory bird-watching timings before dawn walks along Sukhna Dam.', sources.chdTourism, sources.chdPortal),
      ],
      photograph: {
        imageId: 'chandigarh-sukhna-lake-chandigarh-india-60249859',
        caption: 'Lit walkway curving beside twilight waters of Sukhna Lake against the Shivalik foothills. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
  ],
};
