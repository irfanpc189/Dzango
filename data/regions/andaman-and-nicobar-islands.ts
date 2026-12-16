import type { FactSource } from '../destinations';
import type { RegionalCategory, RegionalClaim, RegionalEntry } from './types';

const sources = {
  law: { label: 'India Code · Constitution Acts & Protection of Aboriginal Tribes Regulation, 1956', url: 'https://www.indiacode.nic.in/' },
  admin: { label: 'Andaman and Nicobar Administration · Official UT Portal', url: 'https://andamannicobar.gov.in/' },
  southandaman: { label: 'South Andaman District Administration · Heritage & Services', url: 'https://southandaman.nic.in/' },
  census: { label: 'Census of India · Andaman & Nicobar Islands C-16 mother-tongue table (2011)', url: 'https://censusindia.gov.in/nada/index.php/catalog/10192' },
  cellular: { label: 'UNESCO World Heritage Centre · Cellular Jail & Penal Settlement Tentative Lists (5888 / 7023)', url: 'https://whc.unesco.org/en/tentativelists/5888/' },
  narcondam: { label: 'UNESCO World Heritage Centre · Narcondam Island Tentative List (Site 5914)', url: 'https://whc.unesco.org/en/tentativelists/5914/' },
  greatnicobar: { label: 'UNESCO Man and the Biosphere · Great Nicobar Biosphere Reserve', url: 'https://www.unesco.org/en/mab/great-nicobar' },
  frro: { label: 'Ministry of Home Affairs · e-FRRO Portal (RAP advisories)', url: 'https://indianfrro.gov.in/' },
  fcdo: { label: 'UK FCDO · India Regional Travel Advice', url: 'https://www.gov.uk/foreign-travel-advice/india/regional-risks' },
} satisfies Record<string, FactSource>;

function fact(id: string, category: RegionalCategory, value: string, ...references: FactSource[]): RegionalClaim {
  return { id, category, value, sources: references, lastVerified: '2026-12-16' };
}

export const andamanAndNicobarIslands: RegionalEntry = {
  sections: [
    {
      id: 'an-arc-and-channels',
      title: 'Subduction archipelago, Ten Degree Channel and Barren Island volcano',
      claims: [
        fact('an-ut-identity', 'identity', 'Constituted as a Union Territory on 1 November 1956 and divided into South Andaman, North & Middle Andaman, and Nicobars districts, the territory adopted Sri Vijaya Puram as the official name of its capital (formerly Port Blair) on 13 September 2024.', sources.law, sources.admin),
        fact('an-volcanic-geography', 'geography', 'Stretching more than seven hundred kilometres north to south along the Burma–Sumatra subduction arc, the Andaman group and Nicobar group lie separated by the deep Ten Degree Channel, with Barren Island roughly 138 kilometres northeast of Sri Vijaya Puram remaining India’s only confirmed active volcano.', sources.admin, sources.narcondam),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-barren-island-active-volcano-87318387',
        caption: 'Volcanic cone and crater rim of Barren Island rising out of the Andaman Sea beneath scattered clouds. Web copy resized and recompressed.',
        width: 2400, height: 1100,
      },
    },
    {
      id: 'an-peoples-and-languages',
      title: 'Protected indigenous communities, strict exclusion zones and multilingual settlers',
      claims: [
        fact('an-anpatr-protection', 'culture', 'Under the Andaman and Nicobar Islands (Protection of Aboriginal Tribes) Regulation (ANPATR), 1956, designated Tribal Reserves, North Sentinel Island and the Nicobar Islands are strictly closed to general tourism; attempting contact with Sentinelese, Jarawa, Onge, Great Andamanese or Shompen communities, stopping along the Andaman Trunk Road reserve corridor or taking photographs is a serious criminal offence.', sources.law, sources.admin),
        fact('an-census-languages', 'languages', 'Census of India 2011 mother-tongue tables (Catalog 10192) reflect modern island settlements led by Bengali, Hindi, Tamil, Telugu, Malayalam and Nicobarese alongside everyday Andaman Creole Hindi, even as endangered Great Andamanese and Ongan languages require dedicated documentation outside closed reserves.', sources.census, sources.admin),
      ],
    },
    {
      id: 'an-penal-colonial-history',
      title: 'Cellular Jail and the colonial penal settlement',
      claims: [
        fact('an-cellular-jail', 'history', 'Constructed between 1896 and 1906 at Atlanta Point in Sri Vijaya Puram and dedicated as a National Memorial on 11 February 1979, Cellular Jail confined political prisoners from the Indian independence movement across seven three-storey radial masonry wings now included on UNESCO’s Tentative Lists (Ref. 5888 and the expanded 2026 serial nomination Colonial Penal Settlement of Andaman Islands, Ref. 7023).', sources.cellular, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-cellular-jail-view-from-rooftop-59899261',
        caption: 'Three-storey radial brick wings of Cellular Jail overlooking coconut palms and bay waters in Sri Vijaya Puram. Web copy resized and recompressed.',
        width: 2400, height: 1350,
      },
    },
    {
      id: 'an-ross-admin-ruins',
      title: 'Tree-clasped ruins on Netaji Subhas Chandra Bose Dweep',
      claims: [
        fact('an-ross-architecture', 'architecture', 'Facing Sri Vijaya Puram across the harbour channel, Netaji Subhas Chandra Bose Dweep (formerly Ross Island) served as the nineteenth- and early-twentieth-century colonial administrative station before Japanese wartime occupation and the 1941 earthquake; brick churches, commissariat walls and residency ruins survive clasped by coastal fig roots beside the harbour jetty.', sources.cellular, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-netaji-subhash-chandra-bose-island-aka-ross-island-andaman-vrvbaan042k24-148681749',
        caption: 'Weathered colonial masonry ruins shaded by coastal trees on Netaji Subhas Chandra Bose Dweep (Ross Island). Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'an-chatham-timber-maritime',
      title: 'Chatham Island sawmill, harbour jetties and inter-island shipping',
      claims: [
        fact('an-chatham-architecture', 'architecture', 'Linked to South Andaman by an arched bridge near Haddo, Chatham Island preserves historic colonial timber-milling sheds and steel wharf gantries alongside the working harbour facilities through which fuel, timber and food supplies reach outer settlements across the archipelago.', sources.cellular, sources.admin),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-chatham-island-saw-mill-port-blair-andamans-21213941',
        caption: 'Historic Chatham Island timber wharf, crane gantry and calm harbour channel in Sri Vijaya Puram. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'an-baratang-karst',
      title: 'Baratang limestone caves and subsurface mud volcanoes',
      claims: [
        fact('an-baratang-geography', 'geography', 'North of South Andaman via ferry creeks, Baratang’s fractured sedimentary rocks preserve solution karst chambers draped with stalactite curtains alongside gas-driven mud volcano vents included on India’s geological heritage inventory.', sources.admin, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-limestone-cave-baratang-andaman-vrvbaan042k24-40-148706141',
        caption: 'Fluted limestone stalactite curtain inside a dimly lit karst cavern on Baratang Island. Web copy resized and recompressed.',
        width: 1800, height: 2400,
      },
    },
    {
      id: 'an-wandoor-marine-park',
      title: 'Mahatma Gandhi Marine National Park and mangrove creeks',
      claims: [
        fact('an-wandoor-nature', 'nature', 'Southwest of Sri Vijaya Puram near Wandoor, Mahatma Gandhi Marine National Park shelters fifteen forested islands, mangrove tidal inlets and shallow reef lagoons open through regulated park-permit day ferries to Jolly Buoy and Red Skin islands under strict no-plastics enforcement.', sources.admin, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-mahatma-gandhi-marine-national-park-pongi-balu-andaman-75841-194122878',
        caption: 'Shallow turquoise coral bay bordered by dense tropical coastal forest at Mahatma Gandhi Marine National Park, Pongi Balu. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'an-coral-ecosystems',
      title: 'Fringing reefs, thermal stress and Schedule I marine protection',
      claims: [
        fact('an-coral-protection', 'nature', 'Warm Andaman Sea currents sustain diverse staghorn, boulder and soft corals along shallow island shelves, yet episodes of elevated sea surface temperature cause severe coral bleaching; collecting dead or live coral shells or disturbing sea cucumbers and reef fauna is strictly prohibited under the Wild Life (Protection) Act, 1972.', sources.law, sources.admin),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-the-coral-reef-at-the-andaman-islands-24774351',
        caption: 'Branching hard corals and shoals of orange reef fish swarming over an Andaman Islands reef shelf. Web copy resized and recompressed.',
        width: 2400, height: 1663,
      },
    },
    {
      id: 'an-narcondam-endemics',
      title: 'Narcondam hornbills and the Great Nicobar Biosphere Reserve',
      claims: [
        fact('an-endemic-biosphere', 'nature', 'Beyond closed reserves, dormant volcanic Narcondam Island (UNESCO Tentative List 5914) provides the sole natural habitat of the endemic Narcondam hornbill (Rhyticeros narcondami), while the 1,044-square-kilometre Great Nicobar Biosphere Reserve (Mount Thullier) protects tropical evergreen forests, saltwater crocodiles and leatherback turtle nesting beaches amidst ongoing environmental scrutiny over port and infrastructure proposals.', sources.narcondam, sources.greatnicobar),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-narcondam-hornbill-dscn1242-19-87162663',
        caption: 'Endemic male Narcondam hornbill perched upright in sunlit forest branches with rufous neck and pale yellow bill. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'an-north-andaman-diglipur',
      title: 'Saddle Peak ridges and Ross and Smith twin sandbar',
      claims: [
        fact('an-diglipur-destinations', 'destinations', 'In North Andaman near Diglipur, forested slopes climb to Saddle Peak at 732 metres (with Mount Manipur at 383 metres anchoring South Andaman), while offshore Ross and Smith Islands join at low tide across a gleaming white sandspit reached through local forest department boat permits.', sources.admin, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-ross-and-smith-island-andaman-nicobar-island-72675833',
        caption: 'Curving tidal white sandbar connecting twin green headlands at Ross and Smith Islands off Diglipur, North Andaman. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
    {
      id: 'an-livelihoods-cuisine-festivals',
      title: 'Coconut groves, island spices, coastal fisheries and winter festivals',
      claims: [
        fact('an-livelihoods-spices', 'livelihoods', 'Coastal villages rely on pelagic and reef fishing from Aberdeen and Junglighat harbours alongside smallholder paddy, coconut (kalpavriksha), arecanut, clove, cinnamon, nutmeg and black pepper gardens, while cane basketry and licensed pearl-shell work anchor small civic workshops.', sources.admin, sources.southandaman),
        fact('an-arts-shellcraft', 'arts', 'Urban workshops and coastal craft cooperatives around Sri Vijaya Puram shape sustainably permitted driftwood carpentry, cane furniture and polished shell ornaments without harvesting wild Schedule I mollusc species.', sources.admin, sources.southandaman),
        fact('an-cuisine-festivals', 'cuisine', 'Local island kitchens combine Tamil, Bengali and Konkani coastal traditions with freshly caught tuna, red snapper, prawn masala and green coconut harvested from village homesteads.', sources.admin, sources.southandaman),
        fact('an-island-festivals', 'festivals', 'Each winter in Sri Vijaya Puram, the multi-day Island Tourism Festival alongside regional Island Spice and Coconut festivals brings together craft markets, traditional regional dances from settler communities and coastal heritage exhibitions.', sources.admin, sources.southandaman),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-chidiya-tapu-sunset-andaman-63718764',
        caption: 'Warm golden sunset over forested hills across Chidiya Tapu bay at the southern tip of South Andaman. Web copy resized and recompressed.',
        width: 2400, height: 1596,
      },
    },
    {
      id: 'an-diving-permits-stewardship',
      title: 'Guided reef diving, RAP exemptions and entry advisories',
      claims: [
        fact('an-diving-experiences', 'experiences', 'In permitted South and North Andaman corridors—excluding all closed tribal territories—licensed dive centres run buoyancy-controlled reef dives and Wandoor glass-bottom boat circuits framed by dusk viewpoints at Chidiya Tapu headland.', sources.admin, sources.southandaman),
        fact('an-practical-permits', 'practical', 'Checked 16 December 2026. Indian citizens require no permit for permitted islands such as Sri Vijaya Puram, Swaraj Dweep (Havelock), Shaheed Dweep (Neil), Baratang or Diglipur (carry original photo ID). Under MHA notifications, general foreign-national Restricted Area Permit (RAP) exemptions remain extended through 31 December 2027 across specified open islands with a valid Indian visa, though citizens of Afghanistan, China (including Hong Kong and Macau), Pakistan and visitors with ties to those countries require prior MHA approval, and Myanmar citizens require RAP approval for Mayabunder and Diglipur. All Tribal Reserves, North Sentinel Island and the Nicobars remain closed to tourists.', sources.admin, sources.frro, sources.fcdo),
      ],
      photograph: {
        imageId: 'andaman-and-nicobar-islands-floaters-andaman-49433441',
        caption: 'Scuba divers suspended cleanly over clear blue reef drop-offs during a guided Andaman dive. Web copy resized and recompressed.',
        width: 2400, height: 1800,
      },
    },
  ],
};
