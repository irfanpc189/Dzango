const IMAGE_FOCAL_POSITIONS: Record<string, string> = {
  // Frame out the blurry left foreground edge on Cherrapunji so cards focus on the cliff and twin falls.
  '/destination/meghalaya/cherrapunji-waterfall.jpg': '88% 48%',
  // Center Diskit Buddha & golden mountain ridge while trimming the tiny dark right-edge artifact.
  '/destination/ladakh/nubra-valley-landscape-59732962.jpg': '42% 50%',
};

export function getImageFocalPosition(src: string): string | undefined {
  return IMAGE_FOCAL_POSITIONS[src];
}
