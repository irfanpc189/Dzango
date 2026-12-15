import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  act: { label: 'India Code · Andhra Pradesh Reorganisation Act, 2014', url: 'https://upload.indiacode.nic.in/showfile?actid=AC_CEN_5_5_00058_201406_1517807327989&filename=a2014-6.pdf&type=actfile' },
  census: { label: 'Census of India · Andhra Pradesh mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10193' },
  kolleru: { label: 'Ramsar Sites Information Service · Kolleru Lake', url: 'https://rsis.ramsar.org/RISapp/files/RISrep/IN1209RIS.pdf' },
  coringa: { label: 'Andhra Pradesh Forest Department · Coringa', url: 'https://forests.ap.gov.in/Coringa' },
  coringaVisit: { label: 'Kakinada district · Ecotourism', url: 'https://kakinada.ap.gov.in/eco-tourism/' },
  coffee: { label: 'Coffee Board of India · Araku Valley', url: 'https://coffeeboard.gov.in/coffee-regions-india.html' },
  borra: { label: 'Visakhapatnam district · Borra Caves in the Ananthagiri hills', url: 'https://visakhapatnam.ap.gov.in/' },
  lepakshi: { label: 'UNESCO Tentative List · Sri Veerabhadra Temple and Nandi, Lepakshi', url: 'https://whc.unesco.org/en/tentativelists/6607/' },
  amaravati: { label: 'Incredible India · Amaravati heritage', url: 'https://www.incredibleindia.gov.in/en/andhra-pradesh/amaravati' },
  undavalli: { label: 'Guntur district · Undavalli rock-cut caves', url: 'https://guntur.ap.gov.in/' },
  gandikota: { label: 'YSR Kadapa district · Gandikota Fort and Pennar gorge', url: 'https://kadapa.ap.gov.in/' },
  toys: { label: 'NTR district · Kondapalli Bommalu', url: 'https://ntr.ap.gov.in/kondapalli-bommalu/' },
  kalamkari: { label: 'National Portal of India · Srikalahasti Kalamkari', url: 'https://www.india.gov.in/explore-india/odop/details/srikalahasthi-kalamkari' },
  dance: { label: 'Krishna district · Cultural tourism and Kuchipudi', url: 'https://krishna.ap.gov.in/cultural-tourism/' },
  ugadi: { label: 'Akashvani · Ugadi and the Telugu New Year', url: 'https://newsonair.gov.in/telugu-new-year-begins-today-celebrating-ugaadi-with-traditional-fervour-and-gaiety/' },
  pulihora: { label: 'NTR district · Pulihora', url: 'https://ntr.ap.gov.in/culinary-delight/pulihora/' },
  kadapaFood: { label: 'YSR district · Kadapa culinary traditions', url: 'https://kadapa.ap.gov.in/culinary-delights/' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-15' };
}

export const andhraPradesh: RegionalEntry = {
  sections: [
    {
      id: 'andhra-boundaries-and-language',
      title: 'Between the Krishna–Godavari deltas and 2014 borders',
      claims: [
        fact('andhra-state-reorganisation', 'identity', 'The Andhra Pradesh Reorganisation Act provided for the creation of Telangana in 2014. Current regional records use the post-reorganisation state boundaries. Older references to Andhra Pradesh may cover places that are now in Telangana.', sources.act),
        fact('andhra-census-geography', 'languages', 'The Census mother-tongue table for Andhra Pradesh describes the state as enumerated in 2011. It predates the creation of Telangana. Use district rows and check their boundaries before taking a 2011 language count as evidence about either state today.', sources.census, sources.act),
        fact('kolleru-between-deltas', 'geography', 'Kolleru is a freshwater lake between the Krishna and Godavari deltas. The Ramsar information sheet describes it as a natural flood-balancing basin. Its waters and seasonal shallows are part of a wider system of agricultural plains and drainage channels.', sources.kolleru),
      ],
      photograph: {
        imageId: 'andhra-pradesh-panorama-of-kolleru-lake-59247204',
        caption: 'Wide freshwater horizon across Kolleru Lake between the Krishna and Godavari deltas. Web copy resized and recompressed.',
        width: 2400, height: 671,
      },
    },
    {
      id: 'andhra-deltas-and-wetlands',
      title: 'Estuarine mangroves at Coringa',
      claims: [
        fact('coringa-mangrove-water', 'nature', 'At Coringa, mangroves grow in tidal channels around the Godavari estuarine system. The forest department describes the wildlife sanctuary’s mangrove habitat. Between the trees and open water are surfaces and shallows that change as the tide turns.', sources.coringa),
        fact('coringa-responsible-access', 'practical', 'Check Coringa’s current visitor access with the district or forest department. Stay on permitted paths, keep away from rooting mangroves and confirm whether any boat service is operating before planning the visit around it.', sources.coringa, sources.coringaVisit),
      ],
      photograph: {
        imageId: 'andhra-pradesh-coringa-wildlife-sanctuary-59722837',
        caption: 'Coringa’s mangrove canopy. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'eastern-ghats-coffee',
      title: 'Coffee on the slopes above Araku',
      claims: [
        fact('araku-coffee-growing-region', 'livelihoods', 'The Coffee Board lists Arabica as the main coffee type in Araku Valley. Coffee cultivation adds a different agricultural landscape to the region’s deltas. Growers’ work links the hills to grading, trade and the roasting that may happen far from the farm.', sources.coffee),
        fact('araku-farm-reading', 'experiences', 'In Araku, look for the coffee bushes beneath taller trees and ask a local host what work is underway. View planted slopes from permitted paths and arrange access before entering a working farm.', sources.coffee),
      ],
      photograph: {
        imageId: 'andhra-pradesh-coffee-plantation-in-araku-valley-02-70852095',
        caption: 'Shade trees over a coffee plantation in Araku Valley. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'borra-karst-caverns',
      title: 'Limestone chambers beneath Ananthagiri',
      claims: [
        fact('borra-karst-caves', 'geography', 'Set inside the Ananthagiri ranges near Araku Valley, Borra Caves expose karst limestone chambers shaped by percolating streams into stalactite and stalagmite formations.', sources.borra),
      ],
      photograph: {
        imageId: 'andhra-pradesh-borra-caves-andhra-pradesh-94100315',
        caption: 'Illuminated limestone chambers inside Borra Caves in the Ananthagiri hills. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'amaravati-buddhist-drum',
      title: 'Excavated brickwork at Amaravati',
      claims: [
        fact('amaravati-stupa-and-sculpture', 'history', 'The Great Stupa at Amaravati is part of the Buddhist archaeological heritage of the lower Krishna valley. Surviving sculpture helps tell its history after much of the structure was lost. When reading a site museum label, distinguish an excavated object from a modern model of the monument.', sources.amaravati),
      ],
      photograph: {
        imageId: 'andhra-pradesh-001-remains-of-maha-stupa-161597997',
        caption: 'Remaining brick foundation drum and terrace of the Maha Stupa at Amaravati. Web copy resized and recompressed.',
        width: 2400, height: 1600,
      },
    },
    {
      id: 'undavalli-sandstone-monolith',
      title: 'Four storeys cut from sandstone at Undavalli',
      claims: [
        fact('undavalli-rock-cut-heritage', 'architecture', 'Carved into a sandstone hillside near Guntur overlooking the Krishna plains, Undavalli’s multi-level rock-cut caves pair broad pillared verandahs with early temple iconography.', sources.undavalli),
      ],
      photograph: {
        imageId: 'andhra-pradesh-undavalli-caves-andhra-pradesh-62193974',
        caption: 'Rock-cut facade and carved elephant relief at Undavalli Caves. Web copy resized and recompressed.',
        width: 1350, height: 2400,
      },
    },
    {
      id: 'andhra-stone-and-paint',
      title: 'Vijayanagara sculpture and murals at Lepakshi',
      claims: [
        fact('lepakshi-vijayanagara-heritage', 'architecture', 'Lepakshi’s Veerabhadra temple is associated with Vijayanagara sculpture and painting. Its carved columns and mural surfaces are distinct parts of the experience. The temple and the monolithic Nandi are on India’s UNESCO World Heritage Tentative List.', sources.lepakshi),
        fact('andhra-places-beyond-a-single-route', 'destinations', 'Amaravati, Lepakshi and Coringa are useful as separate field visits. Go to Amaravati for Buddhist archaeology, Lepakshi for temple sculpture and painting, and Coringa for its mangroves. Allow time for each place on its own terms.', sources.amaravati, sources.lepakshi, sources.coringa),
      ],
      photograph: {
        imageId: 'andhra-pradesh-front-side-of-veerabhadra-temple-lepakshi-51736284',
        caption: 'Entrance to Veerabhadra Temple at Lepakshi. Web copy recompressed.',
        width: 2048, height: 1363,
      },
    },
    {
      id: 'gandikota-pennar-citadel',
      title: 'Red sandstone above the Pennar gorge',
      claims: [
        fact('gandikota-citadel-and-canyon', 'destinations', 'Above a deep horseshoe gorge cut by the Pennar River in Kadapa district, Gandikota’s red sandstone ramparts enclose historic gateways, granaries, temples and the Jama Masjid courtyard.', sources.gandikota),
      ],
      photograph: {
        imageId: 'andhra-pradesh-gandikota-fort-kadapa-andhra-pradesh-dsc-0001-82437537',
        caption: 'Archway looking onto the Jama Masjid inside Gandikota Fort, Kadapa. Web copy resized and recompressed.',
        width: 1601, height: 2400,
      },
    },
    {
      id: 'andhra-workshop-and-stage',
      title: 'Stories worked into wood, cloth and dance',
      claims: [
        fact('kondapalli-toy-carving', 'arts', 'Kondapalli is known for small painted wooden figures. The NTR district account describes toys carved from locally used soft wood. The subject of each figure is shaped by the maker before its surface is painted.', sources.toys),
        fact('srikalahasti-kalamkari', 'arts', 'Srikalahasti Kalamkari is a hand-painted textile tradition documented by the National Portal of India. Its freehand work with a pen belongs to a distinct production practice. Credit the specific maker and place when describing a contemporary piece.', sources.kalamkari),
        fact('kuchipudi-krishna-district', 'culture', 'The dance-drama tradition takes its name from Kuchipudi village in Krishna district. A performance may combine expressive storytelling and sequences devoted to movement and rhythm. The form is now taught and performed far beyond its place of origin.', sources.dance),
      ],
      photograph: {
        imageId: 'andhra-pradesh-kalamkari-122725684',
        caption: 'Freehand natural-dye linework in Srikalahasti Kalamkari. Web copy resized and recompressed.',
        width: 2400, height: 1014,
      },
    },
    {
      id: 'andhra-food-and-new-year',
      title: 'Sour leaves, seasoned rice and the New Year',
      claims: [
        fact('pulihora-and-gongura', 'cuisine', 'The NTR district food guide describes pulihora, a seasoned rice preparation. In the YSR district guide, gongura pappu is lentils made with sour gongura leaves. These are documented examples of how sour ingredients are used in different dishes, from rice to dal.', sources.pulihora, sources.kadapaFood),
        fact('ugadi-telugu-new-year', 'festivals', 'Ugadi marks the Telugu New Year and is celebrated across state borders. Ugadi pachadi, prepared for the occasion, brings contrasting flavours into one dish. Treat any one household recipe as its own account of the festival.', sources.ugadi),
      ],
    },
  ],
};
