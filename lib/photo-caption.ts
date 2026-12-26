const webCopy = /\s*Web copy (resized and recompressed|resized|recompressed)(?: from the (original|Commons derivative))?\.$/i;

export function splitPhotoCaption(caption: string) {
  const match = caption.match(webCopy);
  return {
    caption: match ? caption.slice(0, match.index).trimEnd() : caption,
    modification: match ? `${match[1][0].toUpperCase()}${match[1].slice(1)}${match[2] === 'Commons derivative' ? ' from the Commons derivative' : ''}.` : undefined,
  };
}
