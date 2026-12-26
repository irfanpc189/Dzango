import type { ImageRecord } from '../../data/images';

export default function ImageCreditLine({
  image,
  licenseText,
  modification,
  inlineModification = false,
}: {
  image: ImageRecord;
  licenseText?: string;
  modification?: string;
  inlineModification?: boolean;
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
      {modification && (
        inlineModification ? (
          <span className="photo-modification"> · {modification}</span>
        ) : (
          <span className="photo-modification-wrap">
            {' · '}
            <details className="photo-modification-details">
              <summary>Image edits</summary>
              <span className="photo-modification-note">{modification}</span>
            </details>
          </span>
        )
      )}
    </>
  );
}
