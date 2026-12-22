'use client';
import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';
import { getImageFocalPosition } from '../../lib/image-focus';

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
  const defaultPosition = getImageFocalPosition(srcKey);
  const mergedStyle =
    defaultPosition && !style?.objectPosition
      ? { ...style, objectPosition: defaultPosition }
      : style;

  return <Image alt={alt} src={src} style={mergedStyle} {...rest} onError={(event) => {
    setMissing(true);
    onError?.(event);
  }} />;
}
