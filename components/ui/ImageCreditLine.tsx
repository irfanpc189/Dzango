import type { ImageRecord } from '../../data/images';

export default function ImageCreditLine({
  image,
  licenseText,
}: {
  image: ImageRecord;
  licenseText?: string;
}) {
  const label = image.license === 'ai-generated' ? 'Illustration' : 'Photo';
  const creatorText = image.creator || 'Creator unknown';
  const formattedLicense = licenseText ?? image.license.toUpperCase();

  return (
    <>
      {label}:{' '}
      {image.sourceUrl ? (
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
          {creatorText}
        </a>
      ) : (
        <span>{creatorText}</span>
      )}
      {', '}
      {image.licenseUrl ? (
        <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">
          {formattedLicense}
        </a>
      ) : (
        <span>{formattedLicense}</span>
      )}
    </>
  );
}
