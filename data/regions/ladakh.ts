import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  reorganisation: { label: 'India Code · Jammu and Kashmir Reorganisation Act, 2019 (Act No. 34)', url: 'https://www.indiacode.nic.in/' },
  pibReorg: { label: 'Press Information Bureau · Creation of Union Territory of Ladakh (2019)', url: 'https://pib.gov.in/' },
  lehDistrict: { label: 'Leh District Administration · About Leh and geography', url: 'https://leh.nic.in/' },
  ladakhUt: { label: 'Administration of Union Territory of Ladakh · Heritage and tourism', url: 'https://ladakh.gov.in/' },
  kargilDistrict: { label: 'Kargil District Administration · Culture and apricots', url: 'https://kargil.nic.in/' },
  census: { label: 'Census of India · Jammu & Kashmir C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/42550' },
  tsoKar: { label: 'Ramsar Sites Information Service · Tso Kar Wetland Complex (Site 2443)', url: 'https://rsis.ramsar.org/ris/2443' },
  wii: { label: 'Wildlife Institute of India · Trans-Himalayan cold desert conservation', url: 'https://wii.gov.in/' },
  pashminaGi: { label: 'Intellectual Property India · Ladakh Pashmina / Changthang GI context', url: 'https://ipindia.gov.in/' },
  apricotApeda: { label: 'APEDA · Raktsey Karpo apricot GI promotion', url: 'https://apeda.gov.in/' },
  asiLeh: { label: 'Archaeological Survey of India · Leh Palace and protected monuments', url: 'https://asi.nic.in/' },
  incredibleLadakh: { label: 'Incredible India · Hemis Monastery and Ladakhi traditions', url: 'https://www.incredibleindia.gov.in/' },
  permits: { label: 'Leh District Administration · Tourists Management System & green fee', url: 'https://leh.nic.in/green-fee-shall-continue-to-remain-in-effect-for-domestic-tourists-visiting-leh/' },
} satisfies Record<string, FactSource>;

function claim(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const ladakh: RegionalEntry = {
  sections: [
    {
      id: 'union-territory-and-trans-himalaya',
      title: 'A cold desert shaped by passes and rivers',
      claims: [
        claim('ladakh-ut-formation', 'identity', 'Under the Jammu and Kashmir Reorganisation Act, 2019 (effective 31 October 2019), Ladakh was constituted as a separate Union Territory without a legislature, encompassing the districts of Leh and Kargil.', sources.reorganisation, sources.pibReorg),
        claim('ladakh-cold-desert-geography', 'geography', 'Positioned north of the Great Himalayan divide between the Karakoram and Zanskar ranges, Ladakh sits in an arid trans-Himalayan rain shadow drained chiefly by the Indus, Shyok and Suru river basins.', sources.lehDistrict, sources.ladakhUt),
        claim('ladakh-languages-census', 'languages', 'Before the 2019 reorganisation, the 2011 Census mother-tongue table (C-16) recorded Ladakhi (including Bhoti returns) alongside Balti, Purgi and Shina across Leh and Kargil. Those 2011 census groupings serve as a historical baseline rather than a post-2019 headcount.', sources.census, sources.kargilDistrict),
      ],
    },
    {
      id: 'zanskar-indus-confluence-rivers',
      title: 'Nimmu and the meeting of glacier rivers',
      claims: [
        claim('nimmu-indus-zanskar-sangam', 'geography', 'Downstream from Leh at Nimmu, the fast-flowing Zanskar River cuts northward from the Zanskar gorge to join the Indus corridor, marking one of Ladakh’s primary valley junctions between Leh and Kargil.', sources.lehDistrict, sources.ladakhUt),
      ],
      photograph: {
        imageId: 'ladakh-over-zanskar-indus-confluence-point-nimmu-valley-srinagar-leh-highway-1-110576956',
        caption: 'Prayer flags above arid canyon slopes overlooking the Zanskar–Indus valley near Nimmu. Web copy resized and recompressed.',
        width: 1600,
        height: 2400,
      },
    },
    {
      id: 'changthang-wetlands-and-conservation',
      title: 'Salt basins and high-altitude conservation',
      claims: [
        claim('tso-kar-ramsar-wetland', 'nature', 'Designated a Ramsar Wetland of International Importance on 17 November 2020 (Site No. 2443), the Tso Kar Wetland Complex covers 9,577 hectares above 4,500 metres in Nyoma block, pairing freshwater Startsapuk Tso with hypersaline Tso Kar.', sources.tsoKar, sources.wii),
        claim('hemis-trans-himalayan-fauna', 'geography', 'Eastern Ladakh’s cold-desert plateaus and the Hemis National Park watershed protect trans-Himalayan species such as snow leopard, Tibetan wild ass (kiang) and breeding black-necked cranes monitored by the Wildlife Institute of India and conservation authorities.', sources.wii, sources.tsoKar),
      ],
      photograph: {
        imageId: 'ladakh-india-ladakh-trekking-010-salty-tso-kar-3891942095-23466259',
        caption: 'Salt-encrusted shoreline at Tso Kar in Changthang. Web copy resized and recompressed.',
        width: 2400,
        height: 1800,
      },
    },
    {
      id: 'nubra-shyok-dunes-and-camels',
      title: 'Shyok floodplains and high-desert dunes',
      claims: [
        claim('nubra-hunder-dunes-ecology', 'nature', 'North of Khardung La along the wide Shyok valley, windblown river sands accumulate into silver-grey dunes around Hunder, where willow thickets and sea-buckthorn scrub sustain double-humped Bactrian camels descending from trans-Karakoram caravan history.', sources.lehDistrict, sources.ladakhUt),
      ],
      photograph: {
        imageId: 'ladakh-hunder-nubra-valley-49801647',
        caption: 'Sand dunes and braided Shyok river channels at Hunder in Nubra Valley. Web copy resized and recompressed.',
        width: 2400,
        height: 1480,
      },
    },
    {
      id: 'changpa-herding-and-pashmina-wool',
      title: 'Pastoral Changpa herding and fine cashmere',
      claims: [
        claim('changthang-pashmina-livelihood', 'livelihoods', 'On Changthang’s high grasslands, nomadic Changpa pastoralists rear Changthangi goats for ultra-fine winter undercoat fibre (pashmina) and maintain seasonal grazing circuits adapted to extreme winter freezes.', sources.lehDistrict, sources.pashminaGi),
        claim('ladakh-pashmina-dehairing-craft', 'arts', 'Raw Changthangi fleece undergoes sorting, dehairing and hand-spinning in Leh and Srinagar textile networks; Ladakh’s Geographical Indication protections distinguish regionally sourced Changthang cashmere from lowland substitutes.', sources.pashminaGi, sources.ladakhUt),
      ],
      photograph: {
        imageId: 'ladakh-pashmina-goat-and-kid-49648507',
        caption: 'Changthangi pashmina goat and kid on high pasture. Web copy resized and recompressed.',
        width: 2400,
        height: 1601,
      },
    },
    {
      id: 'wool-processing-and-oasis-agriculture',
      title: 'Oasis orchards and winter workshops',
      claims: [
        claim('leh-wool-workshop-processing', 'livelihoods', 'In Leh, cooperative and private workshops sort and dehair Changthang wool bags after the spring combing season, retaining value closer to herding communities before finer weaving.', sources.ladakhUt, sources.pashminaGi),
        claim('apricot-raktsey-karpo-and-barley', 'cuisine', 'Where glacial melt channels meet valley terraces in Leh and Kargil, farmers irrigate naked barley (nas), wheat and apricot orchards—including the white-kernelled Raktsey Karpo variety promoted under Agricultural GI protections. Kitchens pair roasted barley flour (tsampa) and sun-dried apricots with thumb-pressed skyu stew, thukpa noodles and salted butter tea (gur-gur chai).', sources.apricotApeda, sources.kargilDistrict),
      ],
      photograph: {
        imageId: 'ladakh-processing-of-pashmina-wool-leh-72124948',
        caption: 'Pashmina fleece sacks and dehairing workshop in Leh. Web copy resized and recompressed.',
        width: 1800,
        height: 2400,
      },
    },
    {
      id: 'leh-palace-namgyal-heritage',
      title: 'Namgyal stone above the Leh oasis',
      claims: [
        claim('ladakh-palace-and-monastery-heritage', 'history', 'Seventeenth-century nine-storey Leh Palace overlooks the historic bazaar as an ASI-protected monument built under the Namgyal dynasty, while early Indus riverside shrines like Alchi and Basgo preserve murals, timber galleries and royal archives.', sources.asiLeh, sources.incredibleLadakh),
        claim('monastic-architecture-and-culture', 'architecture', 'Traditional Ladakhi rammed-earth and sun-dried mud-brick architecture balances thermal mass with south-facing timber balconies and flat barley-threshing roofs suited to intense sunlight and scarce timber.', sources.ladakhUt, sources.asiLeh),
      ],
      photograph: {
        imageId: 'ladakh-leh-palace-leh-ladakh-view-from-shanti-stupa-82465463',
        caption: 'Golden dusk light catching the ridge-top facade of Leh Palace and the Zanskar range. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'thiksey-and-indus-monasteries',
      title: 'Hillside cloisters along the upper Indus',
      claims: [
        claim('thiksey-gelugpa-skyline', 'architecture', 'Built in stepped whitewashed tiers climbing a spur east of Leh, Thiksey Monastery combines assembly halls, monastic residences and butter-lamp chapels commanding the irrigated Indus floodplain below.', sources.lehDistrict, sources.incredibleLadakh),
        claim('ladakh-communal-culture', 'culture', 'Village water-sharing institutions (chhurpon) traditionally govern snowmelt irrigation channels during short summer growing windows, binding monastery, household and agricultural rhythms.', sources.lehDistrict, sources.ladakhUt),
      ],
      photograph: {
        imageId: 'ladakh-thiksey-monastery-ladakh-01-76388690',
        caption: 'Tiered monastic buildings and shrines of Thiksey Monastery ascending a rocky hillside above the Indus valley. Web copy resized and recompressed.',
        width: 2400,
        height: 1101,
      },
    },
    {
      id: 'lamayuru-moonland-and-heritage',
      title: 'Eroded clay crags at Lamayuru',
      claims: [
        claim('lamayuru-drikung-monastery', 'history', 'Perched above ochre lacustrine silt formations along the historic road between Kargil and Leh, Lamayuru remains one of the region’s oldest Drikung Kagyu monastic centres anchoring western Ladakh’s pass communities.', sources.ladakhUt, sources.lehDistrict),
      ],
      photograph: {
        imageId: 'ladakh-lamayuru-monastery-02-76597848',
        caption: 'Lamayuru Monastery rising atop eroded clay crags in western Ladakh. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'monasteries-palaces-and-festivals',
      title: 'Monastic courtyards and sacred calendars',
      claims: [
        claim('hemis-tsechu-and-losar-observances', 'festivals', 'Annual monastic gatherings—including mask dances (cham) during Hemis Tsechu in summer and regional Losar New Year observances in Leh and village stupas—anchor communal calendars across monastic and lay households.', sources.incredibleLadakh, sources.lehDistrict),
      ],
      photograph: {
        imageId: 'ladakh-hemis-monastery-02-76431590',
        caption: 'Courtyard walls and timber balconies of Hemis Monastery. Web copy resized and recompressed.',
        width: 2400,
        height: 1600,
      },
    },
    {
      id: 'routes-acclimatisation-and-stewardship',
      title: 'Entering Ladakh slowly',
      claims: [
        claim('ladakh-places-and-experiences', 'destinations', 'Beyond Leh’s old town and the published Ladakh destination profile, road corridors link the Nubra and Shyok valleys, Changthang salt lakes and Kargil’s Suru basin across some of India’s highest motorable passes.', sources.lehDistrict, sources.kargilDistrict),
        claim('ladakh-slow-acclimatisation-experience', 'experiences', 'Because Leh sits near 3,500 metres, resting two full days before ascending toward passes or Changthang lakes makes monastery visits, walks through irrigated villages and night-sky viewing both safer and less hurried.', sources.lehDistrict, sources.incredibleLadakh),
        claim('ladakh-permits-plastic-responsible-travel', 'practical', 'Confirm current district environmental green-fee rules and protected-area permit requirements on the official Leh portal before departure, carry reusable flasks rather than single-use plastic bottles, and keep off fragile salt-marsh nesting margins around Changthang wetlands.', sources.permits, sources.tsoKar),
      ],
    },
  ],
};
