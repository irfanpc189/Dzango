import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  state: { label: 'Government of Meghalaya · State profile', url: 'https://megipr.gov.in/about-meghalaya.html' },
  census: { label: 'Census of India · Mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10191' },
  root: { label: 'UNESCO Tentative List · Jingkieng Jri living root bridge landscapes', url: 'https://whc.unesco.org/en/tentativelists/6606/' },
  community: { label: 'Meghalaya Biodiversity Board · Living root bridges', url: 'https://megbiodiversity.nic.in/sites/default/files/living-root-bridges-meghalaya.pdf' },
  tour: { label: 'Meghalaya Tourism · Destinations', url: 'https://www.meghalayatourism.in/explore/destinations/' },
  culture: { label: 'Meghalaya Tourism · Culture and everyday life', url: 'https://www.meghalayatourism.in/experiences/culture-%26-lifestyle/culture-of-meghalaya/' },
  market: { label: 'Meghalaya Tourism · Rural and cultural experiences', url: 'https://livingmeghalaya.net/experiences/' },
  grove: { label: 'Meghalaya Tourism · Mawphlang Sacred Forest', url: 'https://www.meghalayatourism.in/explore/destinations/by-interest/sacred-groves-%26-forest-sanctuaries/mawphlang/' },
  balpakram: { label: 'Meghalaya Tourism · Balpakram National Park', url: 'https://www.meghalayatourism.in/explore/destinations/by-interest/wildlife-parks-%26-sanctuaries/balpakram-national-park/' },
  nartiang: { label: 'West Jaintia Hills District · Nartiang Monoliths', url: 'https://westjaintiahills.gov.in/tourist-place/nartiang-monoliths/' },
  forest: { label: 'Meghalaya Biodiversity Board · State biodiversity strategy', url: 'https://megbiodiversity.nic.in/sites/default/files/MBSAP.pdf' },
  police: { label: 'Meghalaya Police · Tourist guide', url: 'https://megpolice.gov.in/tourist-guide' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const meghalaya: RegionalEntry = {
  sections: [
    {
      id: 'ml-hills-and-rain',
      title: 'Three upland plateaus: Khasi, Jaintia and Garo',
      claims: [
        fact('ml-statehood', 'identity', 'Meghalaya attained full statehood on 21 January 1972 under the North-Eastern Areas (Reorganisation) Act, 1971, uniting the Khasi, Jaintia and Garo Hills districts into an elevated plateau state centred on Shillong. Matrilineal inheritance and Sixth Schedule Autonomous District Councils anchor local governance across distinct hill traditions.', sources.state),
        fact('ml-escarpment-rain', 'geography', 'Along the southern Khasi and Jaintia scarp facing the Surma–Meghna plains, moisture-laden monsoon air rises sharply across Sohra (Cherrapunji) and Mawsynram, carving deep karst limestone caverns and amphitheatre waterfalls, while lower Garo ridges experience distinct western rainfall and drainage patterns.', sources.state, sources.forest),
        fact('ml-languages', 'languages', 'Khasi (an Austroasiatic Mon-Khmer language) and Garo (a Tibeto-Burman Bodo-Garo language) anchor separate linguistic families documented across the 2011 Census C-16 tables alongside Pnar (Jaintia), Hajong, Biate and Bengali. Names used by specific communities are more precise than broad statewide labels.', sources.state, sources.census),
      ],
      photograph: {
        imageId: 'meghalaya-shillong-meghalaya-81669247',
        caption: 'Hilltop neighbourhoods of Shillong spreading across green pine-clad Khasi slopes. Web copy resized and recompressed.',
        width: 2400, height: 1320,
      },
    },
    {
      id: 'ml-nartiang-stones',
      title: 'Megalithic alignments at Nartiang',
      claims: [
        fact('ml-nartiang-history', 'history', 'At Nartiang in the West Jaintia Hills—historic summer residence of the Jaintia rulers—clusters of upright menhirs (moo shynrang) and horizontal dolmens (moo kynthai) erected between the sixteenth and nineteenth centuries preserve ancestral clan and political memorials managed as an ASI heritage site.', sources.nartiang, sources.culture),
      ],
    },
    {
      id: 'ml-root-architecture',
      title: 'Living root crossings over torrent streams',
      claims: [
        fact('ml-root-bridge-building', 'architecture', 'Across deep southern Khasi and Jaintia gorges where heavy monsoons rot timber spans quickly, villagers guide aerial roots of Ficus elastica rubber figs through hollowed betel-nut trunks across streams into living bridges (Jingkieng Jri)—placed on India’s UNESCO Tentative List rather than inscribed status.', sources.root, sources.community),
      ],
      photograph: {
        imageId: 'meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901',
        caption: 'Double-decker Ficus elastica living root bridge spanning a stream in Nongriat, East Khasi Hills. Existing cleared photograph.',
        width: 2400, height: 1590,
      },
    },
    {
      id: 'ml-sohra-waterfall',
      title: 'The southern scarp at Nohkalikai',
      claims: [
        fact('ml-nohkalikai-visit', 'destinations', 'Just outside our published Cherrapunji destination coverage, plunges like Nohkalikai descend the southern sandstone scarp where clear winter dry-season vistas contrast sharply with dense cloud curtains during peak June–September monsoon discharge.', sources.tour, sources.forest),
      ],
      photograph: {
        imageId: 'meghalaya-cherrapunji-nohkalikai-falls-v2-wiki-103764866',
        caption: 'Nohkalikai Falls plunging off forested cliffs along the southern Sohra escarpment. Existing cleared photograph.',
        width: 2400, height: 1843,
      },
    },
    {
      id: 'ml-garo-wangala',
      title: 'Hundred Drums Wangala in the Garo Hills',
      claims: [
        fact('ml-wangala-harvest', 'festivals', 'Celebrated across the Garo Hills in autumn after shifting-cultivation harvests in honour of Saljong, the Wangala festival gathers ensembles of long oval dama drums, buffalo-horn trumpets and bamboo-plumed dancers in vibrant post-harvest thanksgiving.', sources.culture, sources.state),
      ],
      photograph: {
        imageId: 'meghalaya-wangala-dance-festival-145837684',
        caption: 'Garo drummers in feathered headdresses beating long dama drums during the Wangala harvest festival. Web copy recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'ml-khasi-nongkrem',
      title: 'Sacred dance at Smit during Nongkrem',
      claims: [
        fact('ml-nongkrem-observance', 'culture', 'Hosted annually in the Khasi hills at Smit by Hima Khyrim, Ka Pomblang Nongkrem honours ancestors and seeks harvest peace through solemn ceremonial rites followed by traditional dance in gold silk jainsem attire and silver crowns; observe perimeter etiquette during sacred sequences.', sources.culture, sources.state),
      ],
      photograph: {
        imageId: 'meghalaya-anutosh-deb-nongkrem-dance-of-meghalaya-2-201009529',
        caption: 'Khasi dancers in gold-toned jainsem silk robes and silver crowns performing during Nongkrem at Smit. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ml-bamboo-work',
      title: 'Bamboo split, woven and tensioned for hill work',
      claims: [
        fact('ml-basket-craft', 'arts', 'Meghalaya weavers strip locally grown bamboo and cane into conical carrying baskets (khoh), winnowing trays and rain shields (knup) shaped specifically for forest trails, sloped farming terraces and weekly market transport.', sources.market, sources.culture),
      ],
      photograph: {
        imageId: 'meghalaya-bamboo-basket-maker-86913118',
        caption: 'Artisan bending and lacing split bamboo strips beside completed woven conical carrying baskets. Web copy resized and recompressed.',
        width: 2400, height: 2017,
      },
    },
    {
      id: 'ml-markets-and-water',
      title: 'Highland produce and rural livelihoods',
      claims: [
        fact('ml-market-livelihoods', 'livelihoods', 'Smallholder terraces and mixed forest gardens supply ginger (including West Garo varieties such as Lakadong turmeric’s Garo-Jaintia counterparts), black pepper, bay leaf, wild honey and areca nut carried by head-strap baskets to weekly rural haats and urban markets.', sources.market, sources.culture),
      ],
      photograph: {
        imageId: 'meghalaya-basket-ginger-flowers-sasatgre-west-garo-oct24-a7cr-03711-154068379',
        caption: 'Woman carrying harvested ginger flowers inside a woven bamboo head-strap basket in Sasatgre, West Garo Hills. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'ml-local-kitchens',
      title: 'Red rice and smoked pork at a Khasi meal',
      claims: [
        fact('ml-jadoh-cuisine', 'cuisine', 'Khasi cooking centres on red hill rice—exemplified by jadoh (rice simmered slowly with pork or chicken, turmeric, ginger and shallots)—often paired with fermented soybean (tungrymbai), smoked dried fish and wild green salads in rural kitchens and Shillong tea shops.', sources.culture, sources.market),
      ],
      photograph: {
        imageId: 'meghalaya-jadoh-in-a-leaf-145845254',
        caption: 'Spiced Khasi red-rice jadoh served with local accompaniments on a fresh green leaf. Web copy resized and recompressed.',
        width: 2400, height: 1619,
      },
    },
    {
      id: 'ml-mawphlang-grove',
      title: 'Community stewardship inside Mawphlang',
      claims: [
        fact('ml-mawphlang-sacred-grove', 'nature', 'Customary Khasi village laws prohibit removing any branch, leaf, stone or flower from Law Kyntang sacred groves such as Mawphlang, leaving multi-century broadleaved oaks, orchids and leaf-litter soils intact under traditional ecological stewardship; enter strictly with local grove guides.', sources.grove, sources.forest),
      ],
      photograph: {
        imageId: 'meghalaya-trees-of-mawphlang-sacred-forest-meghalaya-105607204',
        caption: 'Undisturbed moss-covered trunks and leaf-littered floor inside Mawphlang Sacred Forest. Web copy recompressed.',
        width: 1920, height: 1080,
      },
    },
    {
      id: 'ml-balpakram-garo',
      title: 'Garo canyons and karst ridges at Balpakram',
      claims: [
        fact('ml-balpakram-ecology', 'nature', 'In South Garo Hills above the Simsang valley, Balpakram National Park protects steep plateau gorges, limestone formations and moist evergreen forests sheltering hoolock gibbons, Asian elephants and cloud-forest flora far removed from Shillong’s tourist circuit.', sources.balpakram, sources.forest),
      ],
      photograph: {
        imageId: 'meghalaya-balpakram-np-49710895',
        caption: 'Exposed stratified sandstone cliff face above wooded gorges in Balpakram National Park, Garo Hills. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'ml-umngot-crossing',
      title: 'The clear Umngot waters near Dawki',
      claims: [
        fact('ml-umngot-experience', 'experiences', 'Where the Umngot River leaves its narrow Jaintia gorge toward Dawki and Shnongpdeng, calm post-monsoon dry months (November–March) turn its rocky riverbed glassy clear before muddy summer flood pulses return; confirm safe boat operators and respect nearby international boundary notices.', sources.tour, sources.state),
      ],
      photograph: {
        imageId: 'meghalaya-the-umngot-river-boating-at-dawki-77383641',
        caption: 'Painted wooden rowboats resting along clear shallow teal water of the Umngot River near Dawki. Web copy resized and recompressed.',
        width: 2400, height: 1660,
      },
    },
    {
      id: 'ml-laitlum-ridge',
      title: 'Escarpment views and practical travel notes',
      claims: [
        fact('ml-laitlum-experience', 'experiences', 'Along East Khasi Hills’ eastern ridges, terraced footpaths above Laitlum Canyon reveal high grassland ledges dropping abruptly into forested ravines—best experienced with early morning visibility before cloud builds upward from the valley floor.', sources.tour, sources.state),
        fact('ml-access-advice', 'practical', 'Checked 15 December 2026. Neither an Inner Line Permit nor a Protected Area Permit currently applies to Indian citizens or general foreign passport holders entering Shillong, Sohra or Garo Hills destinations; check Meghalaya Police and state tourism advisories before travel for any newly notified visitor registration rules, slippery monsoon road warnings or sacred-grove photography policies.', sources.police, sources.tour),
      ],
      photograph: {
        imageId: 'meghalaya-laitlum-canyon-meghalaya-164068829',
        caption: 'High wind-swept grassland crest overlooking hazy ravines along Laitlum Canyon in East Khasi Hills. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
  ],
};
