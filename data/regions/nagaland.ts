import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · State of Nagaland Act, 1962 (Act No. 27)', url: 'https://www.indiacode.nic.in/' },
  state: { label: 'Government of Nagaland · State profile & Article 371A', url: 'https://nagaland.gov.in/' },
  ignca: { label: 'IGNCA · Introduction to Nagaland', url: 'https://ignca.gov.in/divisionss/janapada-sampada/northeastern-regional-centre/introduction-nagaland/' },
  tourism: { label: 'Nagaland Tourism Department · Culture, heritage & festivals', url: 'https://tourism.nagaland.gov.in/' },
  census: { label: 'Census of India · Nagaland C-16 mother-tongue table, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/42410/' },
  dimapur: { label: 'Dimapur District Administration · Kachari Ruins', url: 'https://dimapur.nic.in/tourist-place/kachari-ruins/' },
  cwgc: { label: 'Commonwealth War Graves Commission · Kohima War Cemetery', url: 'https://www.cwgc.org/visit-us/find-cemeteries-memorials/cemetery-details/2059300/kohima-war-cemetery/' },
  mirchaGi: { label: 'Intellectual Property India · Naga Mircha GI (App. No. 109)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/109' },
  tomatoGi: { label: 'Intellectual Property India · Naga Tree Tomato GI (App. No. 374)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/374' },
  shawlGi: { label: 'Intellectual Property India · Chakhesang Shawls GI (App. No. 585)', url: 'https://search.ipindia.gov.in/GIRPublicSearch/Application/Details/585' },
  falcon: { label: 'Nagaland Forest & Government · Amur Falcon Conservation', url: 'https://nagaland.gov.in/' },
  ilp: { label: 'Government of Nagaland · Online Inner Line Permit portal', url: 'https://ilp.nagaland.gov.in/' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Protected Area Permit portal', url: 'https://indianfrro.gov.in/eservices/home.jsp' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const nagaland: RegionalEntry = {
  sections: [
    {
      id: 'nl-state-and-diversity',
      title: 'Sixteen tribes, Article 371A and eastern Patkai ridges',
      claims: [
        fact('nl-statehood-1963', 'identity', 'Inaugurated on 1 December 1963 under the State of Nagaland Act, 1962, Nagaland became India’s sixteenth state with Kohima as capital. Article 371A protects Naga religious and social practices, customary law, administration of traditional justice, and land and mineral ownership unless the Nagaland Legislative Assembly resolves to apply Parliamentary enactments.', sources.law, sources.state),
        fact('nl-hill-geography', 'geography', 'Forming part of the north–south Naga–Patkai hill belt between Assam’s alluvial plain and Myanmar’s Chindwin basin, parallel ridges rise eastward past 3,800 metres at Mount Saramati, feeding the Doyang, Dikhow and Dhansiri drainage systems through narrow deep valleys.', sources.ignca, sources.state),
        fact('nl-census-languages', 'languages', 'Across the 2011 Census C-16 mother-tongue tables, Nagaland records separate Tibeto-Burman languages belonging to distinct Naga and Kuki-Chin communities—among them Konyak, Ao, Lotha, Angami, Sumi, Chakhesang, Yimkhiung and Sangtam—using Nagamese creole as an everyday cross-community lingua franca alongside English in administration.', sources.census, sources.ignca),
      ],
    },
    {
      id: 'nl-kachari-ruins',
      title: 'Medieval Kachari monoliths at Dimapur',
      claims: [
        fact('nl-kachari-heritage', 'history', 'In the foothill plain of Dimapur, a grid of intricately carved sandstone mushroom-cap and forked monolith pillars protected by the Archaeological Survey of India survives from the medieval Dimasa Kachari Kingdom before their sixteenth-century seat shifted southwest into Maibang.', sources.dimapur, sources.tourism),
      ],
      photograph: {
        imageId: 'nagaland-kachari-ruins-dimapur-nagaland-152978474',
        caption: 'Carved sandstone mushroom-domed monoliths lined along the Medieval Kachari Ruins in Dimapur. Web copy resized and recompressed.',
        width: 2400, height: 1414,
      },
    },
    {
      id: 'nl-kohima-cemetery',
      title: 'Garrison Hill and April 1944 in Kohima',
      claims: [
        fact('nl-kohima-history', 'history', 'Preserved on terraced stone lawns atop Garrison Hill in Kohima by the Commonwealth War Graves Commission, the Kohima War Cemetery commemorates soldiers of the 1944 Second World War Battle of Kohima, where fighting halted the advance across the Deputy Commissioner’s former tennis court.', sources.cwgc, sources.tourism),
      ],
      photograph: {
        imageId: 'nagaland-kohima-war-cemetery-kohima-nagaland-153048857',
        caption: 'Stepped stone retaining walls and bronze markers of the Kohima War Cemetery overlooking Kohima hills. Web copy resized and recompressed.',
        width: 2400, height: 1479,
      },
    },
    {
      id: 'nl-morung-kisama',
      title: 'Carved Morung gables at Kisama Heritage Village',
      claims: [
        fact('nl-morung-architecture', 'architecture', 'At Kisama Heritage Village south of Kohima, community-specific pavilions model the traditional Morung—a village youth dormitory, watchhouse and woodcarving archive—demonstrating how roof pitch, crossed gable horns and log drums (tongten/kham) vary substantially between Ao, Konyak, Angami and Chang designs.', sources.tourism, sources.ignca),
      ],
      photograph: {
        imageId: 'nagaland-naga-morung-kisama-heritage-village-159146252',
        caption: 'Steep-roofed timber Naga morung house with crossed gable horns at Kisama Heritage Village. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'nl-hornbill-festival',
      title: 'Hornbill gathering versus village festivals',
      claims: [
        fact('nl-hornbill-observance', 'festivals', 'Staged annually from 1 to 10 December by the State Government at Kisama, the Hornbill Festival showcases dance, folk songs and indigenous sports across Nagaland’s tribes; each community separately celebrates its own agrarian festivals—such as Angami Sekrenyi, Ao Moatsü, Sumi Tuluni and Konyak Aoling—in home villages.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'nagaland-hornbill-festival-158895463',
        caption: 'Performer wearing traditional red woven cloth and feathered headgear at the Hornbill Festival in Kisama. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'nl-naga-textiles',
      title: 'Band, diamond and lineage on the backstrap loom',
      claims: [
        fact('nl-naga-weaving', 'arts', 'Naga women weave cotton and wool shawls and wrap-skirts on tensioned backstrap loin looms (illustrated by GI-registered Chakhesang weaves, App. No. 585), using distinct red, black, indigo and white bands and woven motifs traditionally governed by village custom, social standing and clan identity.', sources.shawlGi, sources.ignca),
      ],
      photograph: {
        imageId: 'nagaland-naga-traditional-shawl-78660494',
        caption: 'Two Yimkhiung Naga women tensioning warp threads on a backstrap loom to weave a striped traditional shawl. Web copy resized and recompressed.',
        width: 2400, height: 2061,
      },
    },
    {
      id: 'nl-khonoma-terraces',
      title: 'Terraced agriculture and community forests at Khonoma',
      claims: [
        fact('nl-khonoma-conservation', 'livelihoods', 'West of Kohima, Angami farmers at Khonoma manage centuries-old stone-bunded wet-rice terraces (pani kheti) interplanted with nitrogen-fixing Himalayan alder trees (Alnus nepalensis), paired since 1998 with a village-declared forest sanctuary that halted local hunting to shelter Blyth’s tragopan.', sources.state, sources.tourism),
        fact('nl-khonoma-culture', 'culture', 'Decision-making through village councils and age-grade khels (ward kinship quarters) sustains collective terrace canal maintenance and forest protection across Angami and Chakhesang villages; always enlist a village guide before exploring terraces or ancestral gates.', sources.state, sources.ignca),
      ],
      photograph: {
        imageId: 'nagaland-khonoma-02-92586698',
        caption: 'Irrigated contour paddy terraces climbing misty forested slopes around Khonoma village. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'nl-naga-kitchen',
      title: 'Fermented soybeans, yam leaves and smoked meats',
      claims: [
        fact('nl-naga-cuisine', 'cuisine', 'Distinctive preservation traditions—slow-smoked meats, dried bamboo shoots, fermented soybean cake (axone) and Ao fermented taro-leaf cakes (anishi)—season daily rice meals alongside GI-registered Naga Mircha chillies (App. No. 109) and tangy Naga Tree Tomato (App. No. 374) chutneys.', sources.mirchaGi, sources.tomatoGi),
      ],
      photograph: {
        imageId: 'nagaland-naga-smoked-pork-with-anishi-curry-sticky-rice-and-axone-chutney-203608166',
        caption: 'Bowl of smoked pork in anishi yam-leaf gravy served alongside steamed sticky rice and axone chutney. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'nl-doyang-amur-falcons',
      title: 'Autumn migration stopover at Doyang Reservoir',
      claims: [
        fact('nl-doyang-falcons', 'nature', 'Every October and November, vast flocks of migratory Amur falcons (Falco amurensis) rest along forested hills bordering Doyang Reservoir in Wokha district between Siberia and southern Africa; after village–government conservation compacts ended mass net trapping after 2012, Wokha hosts internationally noted community-led raptor protection.', sources.falcon, sources.state),
      ],
      photograph: {
        imageId: 'nagaland-amur-falcon-from-doyang-reservoir-region-in-nagaland-jeg4837-66711256',
        caption: 'Flock of migratory Amur falcons perching along wires and circling above the Doyang reservoir area. Web copy resized and recompressed.',
        width: 1590, height: 2400,
      },
    },
    {
      id: 'nl-dzukou-valley',
      title: 'Dwarf bamboo basins of Dzükou Valley',
      claims: [
        fact('nl-dzukou-experience', 'experiences', 'Lying near 2,450 metres straddling the Kohima–Senapati border south of Viswema and Zakhama villages, Dzükou Valley’s rolling frost-hardy dwarf bamboo slopes and cold streams flower in summer with endemic lilies; hire approved village guides, pay community conservation fees and pack out all plastic waste.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'nagaland-dzukou-valley-in-the-nagaland-manipur-border-49636892',
        caption: 'Sweeping emerald hills covered in dwarf bamboo enclosing the broad hollow of Dzükou Valley. Web copy resized and recompressed.',
        width: 2400, height: 1624,
      },
    },
    {
      id: 'nl-mokokchung-hills',
      title: 'Ridge towns beyond the state capital',
      claims: [
        fact('nl-mokokchung-destination', 'destinations', 'North along steep mountain highways lies Mokokchung—cultural hub of the Ao Naga hills, flanked by historic villages like Longkhum and Ungma—illustrating how overland travel across Nagaland connects distinct district hill towns rather than radiating out from a single centre.', sources.tourism, sources.state),
      ],
      photograph: {
        imageId: 'nagaland-mokokchung-town-80056997',
        caption: 'Colourful hillside houses stepping down wooded ridges of Mokokchung town under grey clouds. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'nl-permits-and-access',
      title: 'Entry permits and cross-district planning',
      claims: [
        fact('nl-entry-advice', 'practical', 'Checked 15 December 2026. Domestic Indian visitors require an Inner Line Permit via ilp.nagaland.gov.in (now covering Dimapur as well as hill districts). Following the Ministry of Home Affairs order of 17 December 2024 reimposing the Protected Area Regime in Nagaland, Manipur and Mizoram, foreign nationals must obtain an electronic Protected Area Permit through e-FRRO before arrival and register with local FRO authorities within 24 hours.', sources.ilp, sources.frro),
      ],
    },
  ],
};
