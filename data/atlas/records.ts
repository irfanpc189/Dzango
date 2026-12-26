import { getPublishedDestinations } from '../destinations';
import { getImage, type ImageId } from '../images';

export const lenses = ['places', 'nature'] as const;
export type Lens = typeof lenses[number];

type Observation = {
  title: string;
  note: string;
  image: ImageId;
  position?: string;
};

type SiteDefinition = {
  id: string;
  shortTitle?: string;
  locator: string;
  coordinates: readonly [longitude: number, latitude: number];
  observations: Record<Lens, Observation>;
};

const definitions: SiteDefinition[] = [
  {
    id: 'ladakh', locator: 'Leh · Western Himalaya', coordinates: [77.58, 34.15],
    observations: {
      places: {
        title: 'A monastery on the ridge',
        note: 'At Thiksey, the whitewashed quarters follow the slope. The red chapels occupy the crest, where the buildings give way to bare rock and sky.',
        image: 'ladakh-thikse-monastery-leh-jammu-and-kashmir-han004-94619069', position: '50% 59%',
      },
      nature: {
        title: 'Where the valley widens',
        note: 'In Nubra, the Shyok floodplain opens below Diskit Monastery. Seen from above, the riverbed and the bare mountains read as two very different surfaces.',
        image: 'ladakh-nubra-valley-landscape-59732962', position: '42% 54%',
      },
    },
  },
  {
    id: 'cherrapunji', shortTitle: 'Cherrapunji', locator: 'Sohra · Meghalaya', coordinates: [91.73, 25.27],
    observations: {
      places: {
        title: 'A crossing grown from roots',
        note: 'In Nongriat, Khasi communities guide living fig roots across streams. In this photograph, two levels of woven roots span the same crossing.',
        image: 'meghalaya-cherrapunji-living-root-bridges-of-nongriat-village-in-east-khasi-hills-district-meg-56351901',
      },
      nature: {
        title: 'Where the plateau falls away',
        note: 'Nohkalikai Falls drops from the lip of the plateau into the forest below. The narrow white fall makes the full height of the surrounding cliff apparent.',
        image: 'meghalaya-cherrapunji-nohkalikai-falls-v2-wiki-103764866', position: '50% 60%',
      },
    },
  },
  {
    id: 'alleppey', locator: 'Alappuzha · Kerala', coordinates: [76.34, 9.49],
    observations: {
      places: {
        title: 'An evening on the backwaters',
        note: 'Timber houseboats line the bank at dusk. From the water, their curved roofs and the line of palms give the shoreline its rhythm.',
        image: 'kerala-alleppey-alleppey-boat-houses-90449257',
      },
      nature: {
        title: 'Water beside the paddy fields',
        note: 'Ducks cross a backwater canal in Kuttanad. The paddy fields beyond the bank sit low against the water, a relationship easiest to see from the canal itself.',
        image: 'kerala-alleppey-kuttanad-beauty-68898630', position: '50% 66%',
      },
    },
  },
  {
    id: 'hampi', locator: 'Vijayanagara · Karnataka', coordinates: [76.46, 15.34],
    observations: {
      places: { title: 'The stone chariot', note: 'The chariot stands in the Vitthala temple complex.', image: 'karnataka-hampi-vittala-temple-garuda-stone-chariot-rupesh-sarkar-24-123136690' },
      nature: { title: 'The Tungabhadra at Hampi', note: 'Boulders frame the river beside the historic settlement.', image: 'karnataka-hampi-hampi-tungabhadra-river-india-122687260' },
    },
  },
  {
    id: 'madurai', locator: 'Vaigai basin · Tamil Nadu', coordinates: [78.12, 9.92],
    observations: {
      places: { title: 'The Nayak court hall', note: 'Scalloped arches frame the throne beneath the palace dome.', image: 'tamil-nadu-madurai-the-court-hall-thirumalai-nayakkar-mahal-madurai-82058720' },
      nature: { title: 'Water at Teppakulam', note: 'The temple tank opens up the view across the surrounding neighbourhood.', image: 'tamil-nadu-madurai-pxl-20250706-055635019-portrait-original-169342262' },
    },
  },
  {
    id: 'araku-valley', locator: 'Eastern Ghats · Andhra Pradesh', coordinates: [82.87, 18.33],
    observations: {
      places: { title: 'The Araku Tribal Museum', note: 'The museum introduces material culture from the surrounding region.', image: 'andhra-pradesh-araku-valley-tribal-museum-at-araku-24891136' },
      nature: { title: 'Katiki Waterfall', note: 'A narrow waterfall descends through the forested hills.', image: 'andhra-pradesh-araku-valley-katiki-waterfall-49237260' },
    },
  },
  {
    id: 'hyderabad', locator: 'Deccan · Telangana', coordinates: [78.48, 17.36],
    observations: {
      places: { title: 'Charminar in the Old City', note: 'The four minarets rise over the historic street network.', image: 'telangana-hyderabad-charminar-at-sunset-21814592' },
      nature: { title: 'The ridge at Golconda', note: 'The view from Golconda puts the rocky ground and the spread of the city in the same frame.', image: 'telangana-hyderabad-view-of-hyderabad-from-golconda-fort-02-201228960' },
    },
  },
  {
    id: 'puducherry', locator: 'Coromandel Coast · Puducherry', coordinates: [79.81, 11.93],
    observations: {
      places: { title: 'The Sacred Heart Basilica', note: 'The basilica adds a Gothic silhouette to the town’s streets.', image: 'puducherry-basilica-of-the-sacred-heart-of-jesus-pondicherry-1907-3-36804518614-69739984' },
      nature: { title: 'Green space at Matrimandir', note: 'Planting frames the open grounds around Matrimandir at nearby Auroville.', image: 'puducherry-matrimandir-auroville-03-113888664' },
    },
  },
  {
    id: 'srinagar', locator: 'Dal Lake · Jammu & Kashmir', coordinates: [74.80, 34.08],
    observations: {
      places: { title: 'Hazratbal Shrine on Dal Lake', note: 'The white dome and minaret sit near the shoreline against the Zabarwan slopes.', image: 'jammu-and-kashmir-srinagar-hazratbal-shrine-4652248' },
      nature: { title: 'Water terraces at Shalimar Bagh', note: 'Chinar shade and stepped marble cascades shape the Mughal garden’s microclimate.', image: 'jammu-and-kashmir-srinagar-shalimar-bagh-srinagar-49471089' },
    },
  },
  {
    id: 'spiti-valley', shortTitle: 'Spiti', locator: 'Kaza · Himachal Pradesh', coordinates: [78.07, 32.22],
    observations: {
      places: { title: 'Key Monastery above the river', note: 'Whitewashed monastic tiers step down a steep rocky spur above the valley floor.', image: 'himachal-pradesh-spiti-valley-key-monastery-spiti-valley-may-2016-49377169' },
      nature: { title: 'Pasture near Mudh in Pin Valley', note: 'Horses graze high-altitude stony meadow framed by cold-desert scree slopes.', image: 'himachal-pradesh-spiti-valley-horses-in-a-field-in-mudh-himachal-pradesh-india-82677912' },
    },
  },
  {
    id: 'rishikesh', locator: 'Shivalik Foothills · Uttarakhand', coordinates: [78.27, 30.09],
    observations: {
      places: { title: 'Chaurasi Kutia domes', note: 'Curved river-cobble meditation chambers sit tucked among foothill forest trees.', image: 'uttarakhand-rishikesh-meditation-chambers-at-the-old-maharishi-mahesh-yogi-ashram-now-in-ruins-68492849' },
      nature: { title: 'Where the Ganga meets the hills', note: 'Emerald water emerges past wooded Shivalik slopes on the approach to the plains.', image: 'uttarakhand-rishikesh-ganges-and-the-shivalik-ranges-near-rishikesh-7317362' },
    },
  },
  {
    id: 'amritsar', locator: 'Majha Plain · Punjab', coordinates: [74.87, 31.63],
    observations: {
      places: { title: 'Town Hall & Partition Museum', note: 'Historic brick arcades house oral testimony and objects recording 1947.', image: 'punjab-amritsar-amritsar-s-town-hall-now-houses-the-partition-museum-171011232' },
      nature: { title: 'The Amrit Sarovar at night', note: 'Still water doubles the illuminated shrine precinct across the surrounding pool.', image: 'punjab-amritsar-photograph-of-the-golden-temple-at-night-amritsar-punjab-india-april-202-170975730' },
    },
  },
  {
    id: 'rock-garden', locator: 'Sector 1 · Chandigarh', coordinates: [76.81, 30.75],
    observations: {
      places: { title: 'Ceramic mosaic bridge', note: 'Salvaged broken porcelain shards dress the footbridge and columns above the canal.', image: 'chandigarh-rock-garden-a-bridge-embellished-with-broken-ceramic-tiles-44223568502-87674220' },
      nature: { title: 'Dusk across Sukhna Lake', note: 'Calm reservoir water mirrors the sky and lower Shivalik ridge beside Sector 1.', image: 'chandigarh-rock-garden-sukhna-lake-chandigarh-evening-98017247' },
    },
  },
  {
    id: 'old-delhi', locator: 'Shahjahanabad · Delhi', coordinates: [77.24, 28.66],
    observations: {
      places: { title: 'Courtyard of Jama Masjid', note: 'Red sandstone arcades and marble domes open across the elevated congregational terrace.', image: 'delhi-old-delhi-20191203-jama-masjid-delhi-0707-6468-dxo-86924108' },
      nature: { title: 'Spice harvests at Khari Baoli', note: 'Whole pods, seeds, and dried teas fill trays along Old Delhi’s historic wholesale lane.', image: 'delhi-old-delhi-shop-selling-spices-at-khari-baoli-old-delhi-16471940' },
    },
  },
  {
    id: 'kurukshetra', locator: 'Thanesar · Haryana', coordinates: [76.84, 29.97],
    observations: {
      places: { title: 'Sheikh Chilli’s Tomb', note: 'A marble Mughal dome rises beside brick madrasa courtyards in old Thanesar.', image: 'haryana-kurukshetra-sheikh-chilli-tomb-kurukshetra-haryana-india-40162544' },
      nature: { title: 'The banyan shade at Jyotisar', note: 'Broad spreading fig boughs arch over the quiet sacred tank west of the town.', image: 'haryana-kurukshetra-banyan-tree-at-jyotisar-34604121' },
    },
  },
  {
    id: 'varanasi', locator: 'Kashi · Uttar Pradesh', coordinates: [83.01, 25.31],
    observations: {
      places: { title: 'Sandstone tiers at Munshi Ghat', note: 'Layered balconies and bastions drop directly into moored rowboats on the Ganga.', image: 'uttar-pradesh-varanasi-varanasi-munshi-ghat3-14647396' },
      nature: { title: 'Open lawns around Dhamek Stupa', note: 'Monumental brickwork meets quiet tree-lined grounds on the northeast edge of the city.', image: 'uttar-pradesh-varanasi-14-dhamek-stupa-sarnath-73246669' },
    },
  },
  {
    id: 'jaipur', locator: 'Dhundhar · Rajasthan', coordinates: [75.82, 26.92],
    observations: {
      places: { title: 'The lattice of Hawa Mahal', note: 'Five tiers of sandstone jharokhas rise directly above the east-facing bazaar avenue.', image: 'rajasthan-jaipur-hawa-mahal-in-jaipur-india-140798068' },
      nature: { title: 'First light across Man Sagar Lake', note: 'Birds cross the golden basin around Jal Mahal beneath the Aravalli silhouette.', image: 'rajasthan-jaipur-water-palace-jaipur-62587209' },
    },
  },
  {
    id: 'bodh-gaya', locator: 'Magadha · Bihar', coordinates: [84.99, 24.70],
    observations: {
      places: { title: 'Mahabodhi Temple spire', note: 'Gupta-era pyramidal brickwork rises above gardens and stone votive stupas.', image: 'bihar-bodh-gaya-mahabodhi-temple-complex-bodhgaya-23-138059160' },
      nature: { title: 'Bakraur’s brick stupa & canopy', note: 'Across the Niranjana River, a lone tree crowns the terraced earth-and-brick mound of Sujata Stupa.', image: 'bihar-bodh-gaya-sujata-stupa-3-137997800' },
    },
  },
  {
    id: 'kutch', locator: 'Dhordo · Gujarat', coordinates: [69.67, 23.83],
    observations: {
      places: { title: 'Across the White Rann', note: 'Winter light settles over the vast seasonal salt desert of western Kachchh.', image: 'gujarat-kutch-rann-utsav-01-146641330' },
      nature: { title: 'Pastoral dusk in Banni', note: 'Maldhari herders guide Kankrej cattle through rising evening dust across the grasslands.', image: 'gujarat-kutch-maldhari-with-cattle-kutch-gujarat-148294956' },
    },
  },
  {
    id: 'ajanta-ellora', shortTitle: 'Ajanta & Ellora', locator: 'Sahyadri · Maharashtra', coordinates: [75.18, 20.03],
    observations: {
      places: { title: 'Kailasa carved from one cliff', note: 'Courtyard walls and narrative stone reliefs rise inside Ellora’s monolithic Cave 16.', image: 'maharashtra-ajanta-ellora-courtyard-and-mahabharata-reliefs-at-the-kailasa-temple-ellora-01-175855418' },
      nature: { title: 'The basalt escarpment at Ellora', note: 'Multi-storey rock-cut sanctuaries follow the volcanic ridge overlooking the Deccan plain.', image: 'maharashtra-ajanta-ellora-ellora-caves-india-rock-cut-monastery-temple-caves-97156050' },
    },
  },
  {
    id: 'old-goa', locator: 'Mandovi · Goa', coordinates: [73.91, 15.50],
    observations: {
      places: { title: 'Basilica of Bom Jesus', note: 'Unplastered red laterite gives the Baroque facade its weathered coastal depth.', image: 'goa-old-goa-front-elevation-of-basilica-of-bom-jesus-152249538' },
      nature: { title: 'Ruined belfry among palms', note: 'St. Augustine’s solitary tower stands above quiet lawns and monsoon greenery.', image: 'goa-old-goa-old-goa-church-of-st-augustine-101265568' },
    },
  },
  {
    id: 'diu', locator: 'Saurashtra Coast · DNH & DD', coordinates: [70.98, 20.71],
    observations: {
      places: { title: 'Bastions of Diu Fort', note: 'Sixteenth-century masonry archways anchor the island citadel above the Arabian Sea.', image: 'dadra-and-nagar-haveli-and-daman-and-diu-diu-diu-img-122681691' },
      nature: { title: 'Light inside Naida Caves', note: 'Midday sun drops straight through quarried limestone openings onto warm rock walls.', image: 'dadra-and-nagar-haveli-and-daman-and-diu-diu-naida-caves-l-diu-60529821' },
    },
  },
  {
    id: 'khajuraho', locator: 'Bundelkhand · Madhya Pradesh', coordinates: [79.92, 24.83],
    observations: {
      places: { title: 'Kandariya Mahadeva shikhara', note: 'Cascading miniature sandstone spires lift the Nagara tower cleanly skyward.', image: 'madhya-pradesh-khajuraho-kandariya-mahadeva-temple-khajuraho-madhya-pradesh-india-002-186361431' },
      nature: { title: 'Lawns around Lakshmana Temple', note: 'Open Bundelkhand trees frame the Western Group’s raised stone plinth.', image: 'madhya-pradesh-khajuraho-lakshmana-temple-in-khajuraho-123588190' },
    },
  },
  {
    id: 'chitrakote-falls', shortTitle: 'Chitrakote', locator: 'Bastar · Chhattisgarh', coordinates: [81.70, 19.21],
    observations: {
      places: { title: 'Horseshoe rim of the Indravati', note: 'Twin winter drops spill over broad stratified basalt ledges across Bastar.', image: 'chhattisgarh-chitrakote-falls-citrakoot-chitar-kot-water-falls-at-bastar-chhattisgarh-98199675' },
      nature: { title: 'Tirathgarh in Kanger Valley', note: 'Clear forest water drops cleanly down sandstone shelves inside sal woodland.', image: 'chhattisgarh-chitrakote-falls-tirathgarh-jagdalpur-bastar-94065157' },
    },
  },
  {
    id: 'konark', locator: 'Kalinga Coast · Odisha', coordinates: [86.09, 19.89],
    observations: {
      places: { title: 'Jagamohana of the Sun Temple', note: 'Khondalite masonry lifts the porch hall toward the morning Bay of Bengal horizon.', image: 'odisha-konark-konark-sun-temple-puri-district-odisha-india-178873944' },
      nature: { title: 'Sundial wheel in stone', note: 'Intricate medallions and spokes align the thirteenth-century chariot temple to solar time.', image: 'odisha-konark-wheel-engraved-in-the-13th-century-built-konark-sun-temple-in-orissa-ind-178874997' },
    },
  },
  {
    id: 'darjeeling', locator: 'Eastern Himalaya · West Bengal', coordinates: [88.26, 27.04],
    observations: {
      places: { title: 'Batasia Loop in cloud', note: 'Steam plumes rise across the spiral railway garden along the ridge.', image: 'west-bengal-darjeeling-batasia-loop-in-the-mist-134477650' },
      nature: { title: 'Dawn on Kangchenjunga', note: 'First light strikes the glacial summit walls visible north from Darjeeling.', image: 'west-bengal-darjeeling-morning-sunlight-on-kangchenjunga-summit-view-from-darjeeling-west-benga-49409435' },
    },
  },
  {
    id: 'netarhat', locator: 'Chotanagpur · Jharkhand', coordinates: [84.27, 23.47],
    observations: {
      places: { title: 'Amber dusk on the ridge', note: 'Layered Chotanagpur hills fade into cool evening haze below Magnolia Point.', image: 'jharkhand-netarhat-sunset-in-netarhatt-jharkhand-51928531' },
      nature: { title: 'Mist through pine avenues', note: 'Planted pine trunks line quiet red-earth walking paths atop the Pat plateau.', image: 'jharkhand-netarhat-netarhat-pine-forest-197728550' },
    },
  },
  {
    id: 'havelock-island', shortTitle: 'Havelock', locator: 'Swaraj Dweep · A&N Islands', coordinates: [92.98, 11.98],
    observations: {
      places: { title: 'Arc of Radhanagar Beach', note: 'Tall rainforest canopies meet pale sand along the calm Bay of Bengal curve.', image: 'andaman-and-nicobar-islands-havelock-island-havelock-island-radhanagar-beach-before-sunset-andaman-islands-102119668' },
      nature: { title: 'Coastal mangrove in shallows', note: 'Tidal roots anchor clear turquoise water along the sheltered island edge.', image: 'andaman-and-nicobar-islands-havelock-island-havelock-island-mangrove-tree-on-the-beach-andaman-islands-102119646' },
    },
  },
  {
    id: 'agatti-island', shortTitle: 'Agatti', locator: 'Coral Atolls · Lakshadweep', coordinates: [72.19, 10.86],
    observations: {
      places: { title: 'Thatched palms of Bangaram', note: 'Low timber roofs tuck quietly beneath coconut crowns facing the coral lagoon.', image: 'lakshadweep-agatti-island-bangaram-island-lakshadweep-20160325-dsc1780-60464005' },
      nature: { title: 'Turquoise flats at Anthan Beach', note: 'Pale coral sand borders calm shallow water across the slender eight-kilometre atoll.', image: 'lakshadweep-agatti-island-anthan-beach-in-agatti-130102807' },
    },
  },
  {
    id: 'tawang', locator: 'Monpa Ridge · Arunachal Pradesh', coordinates: [91.87, 27.59],
    observations: {
      places: { title: 'Galden Namgyal Lhatse above the valley', note: 'Whitewashed monastic walls crown the eastern Himalayan spur above Tawang.', image: 'arunachal-pradesh-tawang-tawang-monastery-tibetan-buddhist-38093219' },
      nature: { title: 'Glacial stillness at Sangetsar Tso', note: 'Submerged conifers rise through snow-fed alpine water beneath granite crags.', image: 'arunachal-pradesh-tawang-sangestar-tso-tawang-arunachal-pradesh-india-171055849' },
    },
  },
  {
    id: 'kaziranga', locator: 'Brahmaputra Plains · Assam', coordinates: [93.36, 26.58],
    observations: {
      places: { title: 'One-horned rhino in open grass', note: 'Alluvial floodplain meadows sustain the world’s largest breeding population.', image: 'assam-kaziranga-indian-one-horned-rhinoceros-in-kaziranga-national-park-180312561' },
      nature: { title: 'Swamp deer inside emerald beels', note: 'Seasonal wetlands feed dense elephant grass and aquatic habitat across Kaziranga.', image: 'assam-kaziranga-kaziranga-national-park-swamp-deer-169240229' },
    },
  },
  {
    id: 'gangtok', locator: 'Eastern Himalaya · Sikkim', coordinates: [88.61, 27.33],
    observations: {
      places: { title: 'Courtyard galleries at Rumtek', note: 'Carved timber pillars and red-white masonry anchor the historic Karma Kagyu seat.', image: 'sikkim-gangtok-rumtek-monastery-05-77581213' },
      nature: { title: 'High mirror of Tsomgo Lake', note: 'Steep ridges cradle sacred glacial water high above Gangtok along the eastern frontier.', image: 'sikkim-gangtok-tsomgo-lake-alias-tsongmo-lake-or-changgu-lake-in-east-sikkim-02-148880563' },
    },
  },
  {
    id: 'loktak-lake', shortTitle: 'Loktak', locator: 'Moirang Valley · Manipur', coordinates: [93.81, 24.53],
    observations: {
      places: { title: 'Still hills around Moirang', note: 'Open freshwater plains stretch calmly across southern Manipur beneath wooded ridges.', image: 'manipur-loktak-lake-loktak-lake-manipur-01-104414504' },
      nature: { title: 'Lily pads across calm shallows', note: 'Floating organic biomass supports fisheries and rare Ramsar wetland life.', image: 'manipur-loktak-lake-loktak-lake-manipur-07-104414527' },
    },
  },
  {
    id: 'aizawl', locator: 'Lushai Hills · Mizoram', coordinates: [92.72, 23.73],
    observations: {
      places: { title: 'Chaltlang ridge over the valley', note: 'Steep hillside houses step neatly down the narrow crest above the Tlawng gorge.', image: 'mizoram-aizawl-chaltlang-veng-view-aizawl-city-mizoram-panoramio-57271075' },
      nature: { title: 'Wind-swept crest at Reiek Tlang', note: 'Grassy sandstone bluffs drop west across layered blue ridges in Mizoram.', image: 'mizoram-aizawl-reiek-31019826' },
    },
  },
  {
    id: 'kohima', locator: 'Angami Hills · Nagaland', coordinates: [94.11, 25.67],
    observations: {
      places: { title: 'Terraced stone of Garrison Hill', note: 'Quiet lawns preserve the 1944 wartime memorial overlooking the Kohima ridge.', image: 'nagaland-kohima-kohima-war-cemetery-34-142911937' },
      nature: { title: 'Rolling ridges of Dzukou Valley', note: 'Dwarf-bamboo meadows fold softly along the high Nagaland–Manipur watershed.', image: 'nagaland-kohima-breathtaking-beauty-of-dzukou-valley-in-manipur-nagaland-border-edit-167262514' },
    },
  },
  {
    id: 'agartala', locator: 'Manikya Plains · Tripura', coordinates: [91.29, 23.83],
    observations: {
      places: { title: 'White domes of Ujjayanta Palace', note: 'Formal reflecting gardens frame the Manikya royal palace housing Tripura’s museum.', image: 'tripura-agartala-right-facade-of-ujjayanta-palace-agartala-tripura-06-169021971' },
      nature: { title: 'Rudrasagar water around Neermahal', note: 'Red-and-cream pavilions float calmly across the wide Tripura wetland basin.', image: 'tripura-agartala-neer-mahal-the-water-palace-of-tripura-06-177638413' },
    },
  },
];

const published = new Map(getPublishedDestinations().map((destination) => [destination.id, destination]));

export const sites = definitions.flatMap((site) => {
  const destination = published.get(site.id);
  if (!destination) return [];

  for (const lens of lenses) {
    const image = getImage(site.observations[lens].image);
    if (image?.status !== 'cleared' || image.destinationId !== site.id) {
      throw new Error(`The atlas requires a cleared ${lens} photograph for ${site.id}`);
    }
  }

  // Match the plate carrée projection of the Natural Earth SVG's 500 × 500 viewBox.
  const [longitude, latitude] = site.coordinates;
  return [{
    ...site,
    title: site.shortTitle ?? destination.title,
    point: { left: `${((longitude - 64) * 12.7 + 36) / 5}%`, top: `${((39 - latitude) * 13.1 + 21) / 5}%` },
  }];
});
