'use client';
import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

const IMAGE_FOCAL_POSITIONS: Record<string, string> = {
  // Frame out the blurry left foreground edge on Cherrapunji so cards focus on the cliff and twin falls.
  '/destination/meghalaya/cherrapunji-waterfall.jpg': '88% 48%',
  // Center Diskit Buddha & golden mountain ridge while trimming the tiny dark right-edge artifact.
  '/destination/ladakh/nubra-valley-landscape-59732962.jpg': '42% 50%',
};

export default function RegistryImage(props: ImageProps) {
  const [missing, setMissing] = useState(false);
  const { alt, src, style, onError, ...rest } = props;
  if (missing && process.env.NODE_ENV !== 'production') {
    return (
      <div className="image-pending" role="img" aria-label="Image pending">
        <span>Image pending</span>
      </div>
    );
  }
  const srcKey = typeof src === 'string' ? src : '';
  const defaultPosition = IMAGE_FOCAL_POSITIONS[srcKey];
  const mergedStyle =
    defaultPosition && !style?.objectPosition
      ? { ...style, objectPosition: defaultPosition }
      : style;

  return <Image alt={alt} src={src} style={mergedStyle} {...rest} onError={(event) => {
    setMissing(true);
    onError?.(event);
  }} />;
}
