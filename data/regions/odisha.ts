import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  gazette: { label: 'Orissa Gazette · 1 April 1936', url: 'https://law.odisha.gov.in/sites/default/files/2021-01/No.1%20of%20April%201%2C1936_0.pdf' },
  state: { label: 'Government of Odisha · Land and people', url: 'https://odisha.gov.in/en/odisha-profile/land-and-people' },
  census: { label: 'Census of India · Odisha mother-tongue tables, 2011', url: 'https://censusindia.gov.in/nada/index.php/catalog/10217' },
  scert: { label: 'Odisha SCERT · State Curriculum Framework, language education', url: 'https://scert.odisha.gov.in/wp-content/uploads/2026/01/OCF-SE-2025-Final-252-A_11zon.pdf#page=107' },
  caves: { label: 'Odisha Tourism · Udayagiri and Khandagiri', url: 'https://odishatourism.gov.in/en/places/udayagiri-khandagiri-caves' },
  konark: { label: 'UNESCO World Heritage Centre · Sun Temple, Konârak', url: 'https://whc.unesco.org/en/list/246/' },
  puri: { label: 'Odisha Tourism · Puri and its heritage', url: 'https://odishatourism.gov.in/en/destinations/puri' },
  yatra: { label: 'Odisha Tourism · Puri Ratha Jatra', url: 'https://odishatourism.gov.in/en/ratha-jatra-2026' },
  village: { label: 'Puri district · Raghurajpur', url: 'https://puri.odisha.gov.in/en/tourism/tourist-places/raghurajpur' },
  crafts: { label: 'Crafts Council of Odisha · Districts and art forms', url: 'https://www.craftsodisha.org/districts-and-art-forms/' },
  handloom: { label: 'Ministry of Textiles · Registered crafts and geographical indications', url: 'https://handicrafts.nic.in/CmsUpload/12222017102212GI%20BOOK%20FINAL%202-5-17_resized.pdf' },
  fish: { label: 'Chilika Development Authority · Chilika at a glance', url: 'https://www.chilika.com/chilika-at-a-glance.php' },
  dolphin: { label: 'International Whaling Commission · Chilika lagoon and dolphin watching', url: 'https://wwhandbook.iwc.int/en/case-studies/india-chilika-lagoon' },
  crocodiles: { label: 'Odisha Tourism · Bhitarkanika mangroves', url: 'https://odishatourism.gov.in/en/places/bhitarkanika-national-park' },
  forest: { label: 'Wildlife Odisha · Protected areas', url: 'https://wildlife.odisha.gov.in/protected-area' },
  market: { label: 'Anthropological Survey of India · Cattle markets of Koraput district', url: 'https://ansi.gov.in/download?id=22#page=33' },
  food: { label: 'Odisha Tourism · Culinary trails', url: 'https://odishatourism.gov.in/en/cuisine-culinary-trails' },
  chhena: { label: 'Odisha Tourism · Chhenapoda', url: 'https://odishatourism.gov.in/en/chhenapoda' },
  dhauli: { label: 'Indira Gandhi National Centre for the Arts · Dhauli rock edicts', url: 'https://ignca.gov.in/asi_reports/orkhurda280.pdf' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const odisha: RegionalEntry = {
  sections: [
    {
      id: 'odisha-province-and-region',
      title: 'The coast, the hills and the 1936 province',
      claims: [
        fact('odisha-province-1936', 'identity', 'The Orissa Gazette of 1 April 1936 records the creation of a separate province. That administrative moment helps orient the modern state’s history. Its coastal towns, river plains and inland communities have much older histories and different connections with their neighbours.', sources.gazette, sources.state),
        fact('odisha-coast-to-uplands', 'geography', 'Odisha faces the Bay of Bengal and rises inland towards plateaus and the Eastern Ghats. The coast includes the large Chilika lagoon and several river mouths. Monsoon rainfall and the timing of river flows help explain why the shoreline, the plains and the uplands present such different landscapes.', sources.state, sources.fish),
        fact('odisha-language-histories', 'languages', 'Odia is central to public life, while the 2011 Census returns and the state’s language-education framework also record diverse home languages. Reading both sources helps distinguish a dated count from the practical questions that multilingual pupils and teachers face.', sources.census, sources.scert),
      ],
    },
    {
      id: 'odisha-udayagiri-khandagiri',
      title: 'Cutting chambers into the hills',
      claims: [
        fact('odisha-cave-complex', 'history', 'The neighbouring Udayagiri and Khandagiri hills near Bhubaneswar contain excavated chambers. At Udayagiri, the inscription associated with Kharavela makes writing part of the site’s historical evidence, alongside the cut rock and relief work. Read the opening and approaches to each chamber in relation to the slope.', sources.caves),
      ],
      photograph: {
        imageId: 'odisha-udaygiri-and-khandagiri-caves-odisha-94240925',
        caption: 'Stone pillars frame chambers cut into the hillside at the Udayagiri and Khandagiri caves. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'odisha-dhauli-edicts',
      title: 'Reading the rock at Dhauli',
      claims: [
        fact('odisha-dhauli-writing', 'history', 'The rock edicts at Dhauli are part of the surviving record of Ashoka. The writing was put on a surface in the landscape rather than on a portable object. Look for how the inscribed face relates to the approach and the slope above the Daya River.', sources.dhauli),
      ],
      photograph: {
        imageId: 'odisha-rock-edicts-of-ashoka-at-dhauli-72269659',
        caption: 'Lines of an Ashokan inscription cut into the rock at Dhauli. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'odisha-konark-sun',
      title: 'The stone chariot at Konark',
      claims: [
        fact('odisha-konark-wheels', 'architecture', 'The thirteenth-century Sun Temple at Konark was conceived as a chariot. The carved wheels and teams of horses belong to the image of a moving structure. Looking at the scale and placement of a wheel helps connect the sculpture to the base of the building.', sources.konark),
      ],
      photograph: {
        imageId: 'odisha-stone-wheel-engraved-in-the-13th-century-built-konark-sun-temple-in-oris-64178581',
        caption: 'An elaborately carved stone wheel with eight main spokes on the base of the Sun Temple at Konark. Web copy resized and recompressed.',
        width: 2400, height: 1752,
      },
    },
    {
      id: 'odisha-puri-chariot',
      title: 'When Puri’s street becomes a route',
      claims: [
        fact('odisha-ratha-jatra', 'festivals', 'During Puri’s Ratha Jatra, the deities Jagannath, Balabhadra and Subhadra travel in separate wooden chariots. The procession connects the Jagannath and Gundicha temples and turns the intervening street into part of the observance. Work on the chariots and movement along the route are distinct parts of the event.', sources.puri, sources.yatra),
        fact('odisha-puri-visit', 'destinations', 'Puri’s temple town can be studied at different times of year. A quieter walk through public streets provides a different reading from the festival, when crowds and local access restrictions affect where a visitor can go.', sources.puri, sources.yatra),
      ],
      photograph: {
        imageId: 'odisha-return-of-god-at-puri-in-odisha-india-128922894',
        caption: 'Three large chariots rise over a crowd during the return procession in Puri. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'odisha-raghurajpur-paint',
      title: 'Painting and work in Raghurajpur',
      claims: [
        fact('odisha-pattachitra', 'arts', 'In Raghurajpur, Pattachitra includes painting on prepared cloth, with careful outlines and dense fields of colour. The village’s craft record includes distinct materials and objects. A workshop visit can show the difference between preparing a surface, laying out the design and adding pigment.', sources.village, sources.crafts),
      ],
      photograph: {
        imageId: 'odisha-raghurajpur-artist-46633999',
        caption: 'An artist in Raghurajpur adds fine painted details to the figures in a Pattachitra. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'odisha-pipili-applique',
      title: 'Pieces of cloth cut for Pipili',
      claims: [
        fact('odisha-pipili-cut-and-stitch', 'culture', 'Appliqué workers build designs by cutting cloth shapes and attaching them to a ground fabric. In Pipili, such work connects festival furnishings and objects made for other uses. A hanging or canopy makes the scale of the work easier to see than a small sample.', sources.crafts, sources.handloom),
      ],
      photograph: {
        imageId: 'odisha-pipili-handicrafts-93864259',
        caption: 'People examine brightly coloured cloth lanterns and hangings in a Pipili handicraft shop. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'odisha-ikat-on-loom',
      title: 'Pattern planned before weaving',
      claims: [
        fact('odisha-sambalpuri-bandha', 'livelihoods', 'Sambalpuri bandha places pattern into the yarn through tying and dyeing before weaving. On the loom, the prepared sections meet again in the cloth. The time spent preparing the yarn matters when reading the finished textile as a product of specialist work.', sources.crafts, sources.handloom),
      ],
      photograph: {
        imageId: 'odisha-weaving-of-sambalpuri-sari-56196129',
        caption: 'A weaver sits at a loom as a patterned Sambalpuri sari takes shape. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'odisha-doraguda-haat',
      title: 'A week’s market at Doraguda',
      claims: [
        fact('odisha-koraput-exchange', 'livelihoods', 'The Anthropological Survey of India’s study records a livestock market at Doraguda in the Jeypore block of Koraput. A weekly market links producers, buyers and transport, and its importance reaches beyond the few hours when it is visible to a visitor. Ask before photographing people or animals.', sources.market),
      ],
      photograph: {
        imageId: 'odisha-the-haat-of-doraguda-5-the-weekly-village-market-of-doraguda-odisha-115988877',
        caption: 'Two women stand near baskets of vegetables at the Doraguda weekly market. Web copy resized and recompressed.',
        width: 1927, height: 2400,
      },
    },
    {
      id: 'odisha-pakhala',
      title: 'Rice, water and accompaniments',
      claims: [
        fact('odisha-pakhala-meal', 'cuisine', 'Pakhala is a rice preparation served with water and a range of accompaniments. Its texture and temperature help explain its association with warmer days. Seasoning, fermentation and side dishes differ with the kitchen and the particular version.', sources.food),
      ],
      photograph: {
        imageId: 'odisha-pakhala-bhata-odia-spread-101901620',
        caption: "Chilled pakhala bhata served alongside traditional Odia roasted and sautéed accompaniments. Web copy resized and recompressed.",
        width: 1800,
        height: 1200,
      },
    },
    {
      id: 'odisha-chhena-poda',
      title: 'The browned crust of chhena poda',
      claims: [
        fact('odisha-chhena-poda-dessert', 'cuisine', 'Chhena poda uses fresh milk curd baked with sugar. The browned surface is a defining feature of the finished sweet. Here the curd forms a baked cake with a soft centre.', sources.chhena),
      ],
      photograph: {
        imageId: 'odisha-chhena-poda-caramelized-101255981',
        caption: "Caramelized squares of baked Odia chhena poda plated warm on white ceramic. Web copy resized and recompressed.",
        width: 1800,
        height: 1200,
      },
    },
    {
      id: 'odisha-chilika-lagoon',
      title: 'Where lagoon water meets the sea',
      claims: [
        fact('odisha-chilika-fishing', 'geography', 'Chilika is a brackish coastal lagoon whose salinity varies with freshwater inflow and exchange with the sea. The lagoon supports fishing livelihoods as well as wildlife. The channel, settlements and open water belong to the same working landscape.', sources.fish),
        fact('odisha-chilika-dolphins', 'experiences', 'Chilika is a habitat for Irrawaddy dolphins. A boat visit offers a view of the lagoon’s scale and channels. Choose a supervised trip and follow local viewing distances so a sighting does not interrupt the animals’ movements.', sources.fish, sources.dolphin),
      ],
      photograph: {
        imageId: 'odisha-boating-on-chilka-lake-odisha-18114379',
        caption: 'The broad water of Chilika lagoon seen from the edge of a boat. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'odisha-bhitarkanika',
      title: 'Crocodiles and the tidal forest',
      claims: [
        fact('odisha-bhitarkanika-habitat', 'nature', 'Bhitarkanika’s tidal waterways and mangroves provide habitat for saltwater crocodiles and other wildlife. Forest, bank and channel change together with the tide. View wildlife from authorised routes and avoid assuming that exposed banks are open for walking.', sources.crocodiles, sources.forest),
      ],
      photograph: {
        imageId: 'odisha-saltwater-crocodile-at-bhitarkanika-national-park-odisha-india-49521940',
        caption: 'A saltwater crocodile rests on a muddy bank beside a Bhitarkanika channel. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'odisha-similipal-uplands',
      title: 'Forest and water in the interior',
      claims: [
        fact('odisha-similipal-visit', 'practical', 'Similipal offers a different setting from the coastal wetlands, with forest and waterfalls in the northern uplands. Consult the wildlife authorities for current forest entry rules and seasonal road conditions before travelling. Confirm access separately for the tidal and inland sites.', sources.forest, sources.state),
      ],
      photograph: {
        imageId: 'odisha-barehipani-waterfall-in-simlipal-biosphere-reserve-49346782',
        caption: 'Barehipani Falls descends a cliff into the forest of Similipal. Web copy resized and recompressed.',
        width: 2400, height: 1590,
      },
    },
  ],
};
