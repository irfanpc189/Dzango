import type { FilmMedia } from '../data/films';

export function getFilmEmbedUrl(media: FilmMedia): string | null {
  if (media.provider === 'link' || typeof media.videoId !== 'string' || media.videoId !== media.videoId.trim()) return null;
  if (media.provider === 'youtube' && /^[A-Za-z0-9_-]{11}$/.test(media.videoId)) {
    return `https://www.youtube-nocookie.com/embed/${media.videoId}`;
  }
  if (media.provider === 'vimeo' && /^[1-9][0-9]{0,14}$/.test(media.videoId)) {
    return `https://player.vimeo.com/video/${media.videoId}`;
  }
  return null;
}
