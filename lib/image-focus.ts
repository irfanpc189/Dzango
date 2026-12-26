const IMAGE_FOCAL_POSITIONS: Record<string, string> = {
  // Balance left palm crown with canal banks and shimmering backwater reflections on hero crops.
  '/destination/kerala/alleppey-backwaters.jpg': '50% 74%',
  // Frame the moored golden houseboats, bridge, palms, and reflections instead of empty upper dusk sky.
  '/destination/kerala/alleppey-alleppey-boat-houses-90449257.jpg': '50% 100%',
  '/destination/andhra-pradesh/araku-valley-araku-agricultural-fields-49752177.jpg': '50% 68%',
  // Frame out the blurry left foreground edge on Cherrapunji so cards focus on the cliff and twin falls.
  '/destination/meghalaya/cherrapunji-waterfall.jpg': '88% 48%',
  // Center Diskit Buddha & golden mountain ridge while trimming the tiny dark right-edge artifact.
  '/destination/ladakh/nubra-valley-landscape-59732962.jpg': '42% 50%',
  // Preserve Hemakuta pavilion roof silhouette and Virupaksha tower in 2.05:1 hero crops.
  '/destination/karnataka/hampi-hampi-hemakuta-hill-virupaksha-temple-130632953.jpg': '50% 42%',
  // Keep top minaret arcs and both side finials crisp above lower utility cables.
  '/destination/telangana/hyderabad-charminar-at-sunset-21814592.jpg': '50% 18%',
  // Keep Meenakshi gopuram finial and upper tiers framed inside the 2.05:1 hero crop.
  '/destination/tamil-nadu/madurai-meenakshi-temple-gopuram-madurai-india-194228255.jpg': '50% 18%',
  // Center the sunlit karst entrance cavern and staircases of Borra Caves inside 4:3 cards.
  '/destination/andhra-pradesh/araku-valley-the-borra-caves-or-borra-guhalu-at-ananthagiri-hills-of-the-araku-valley-147129165.jpg': '64% 50%',
  // Frame Thirumalai Nayakkar Mahal terracotta arcade crowns within wide dark interludes.
  '/destination/tamil-nadu/madurai-the-court-hall-thirumalai-nayakkar-mahal-madurai-82058720.jpg': '50% 55%',
  // Balance Rue Dumas colonial compound arch and street canopy in hero crops.
  '/destination/puducherry/puducherry-dumas-street-5966193.jpg': '50% 48%',
  // Keep Harmandir Sahib domes and Ramgarhia Bunga watchtowers framed above Amrit Sarovar reflection.
  '/destination/punjab/amritsar-golden-temple-amritsar-india-123532267.jpg': '50% 42%',
  // Center the ceramic-mosaic bridge span and piers over dark canal water in 2.05:1 hero crops.
  '/destination/chandigarh/rock-garden-a-bridge-embellished-with-broken-ceramic-tiles-44223568502-87674220.jpg': '50% 42%',
};

export function getImageFocalPosition(src: string): string | undefined {
  return IMAGE_FOCAL_POSITIONS[src];
}
