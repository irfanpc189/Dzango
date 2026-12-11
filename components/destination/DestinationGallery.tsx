'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ImageRecord } from '../../data/images';
import ImageCreditLine from '../images/ImageCreditLine';
import RegistryImage from '../images/RegistryImage';
import { Reveal } from './Primitives';

export type GalleryItem = {
  id: string;
  image: ImageRecord;
  licenseText: string;
};

export default function DestinationGallery({ items, id }: { items: GalleryItem[]; id?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const wasOpenRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const closeLightbox = () => {
    setActive(null);
  };

  useEffect(() => {
    if (active === null) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        requestAnimationFrame(() => {
          openerRef.current?.focus();
        });
      }
      return;
    }

    wasOpenRef.current = true;
    const main = document.querySelector('main');
    main?.setAttribute('inert', '');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.__lenis?.stop();

    closeBtnRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowRight') {
        setActive((prev) => (prev !== null ? (prev + 1) % items.length : null));
      }
      if (event.key === 'ArrowLeft') {
        setActive((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
      }
      if (event.key === 'Tab') {
        const lightbox = lightboxRef.current;
        if (!lightbox) return;
        const focusableElements = Array.from(
          lightbox.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href]:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusableElements.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !lightbox.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !lightbox.contains(document.activeElement)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('keydown', onKey);
      main?.removeAttribute('inert');
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [active, items.length]);

  if (!items.length) return null;
  const activeItem = active === null ? null : items[active];

  return (
    <Reveal className="destination-gallery" id={id}>
      <div className="chapter-bar">
        <div>
          <p className="eyebrow">Photographic plates</p>
          <h2>Frames from the field</h2>
        </div>
        <span className="chapter-count">
          {`0${items.length}`.slice(-2)} {items.length === 1 ? 'Plate' : 'Plates'}
        </span>
      </div>
      <div className="gallery-grid">
        {items.map(({ id, image: item, licenseText }, index) => (
          <figure key={id}>
            <button
              className="gallery-trigger"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setActive(index);
              }}
              aria-label={`Open ${item.alt}`}
            >
              <div className="gallery-image">
                <RegistryImage src={item.file} alt={item.alt} fill sizes="(max-width: 767px) 100vw, 50vw" />
                <span className="gallery-open-cue" aria-hidden="true">View photo ↗</span>
              </div>
            </button>
            <figcaption>
              {item.alt}<br />
              <span><ImageCreditLine image={item} licenseText={licenseText} /></span>
            </figcaption>
          </figure>
        ))}
      </div>
      {active !== null && activeItem && typeof document !== 'undefined' && createPortal(
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" ref={lightboxRef}>
          <div className="lightbox-topbar">
            {items.length > 1 ? (
              <span className="lightbox-counter">{active + 1} / {items.length}</span>
            ) : <span />}
            <button
              ref={closeBtnRef}
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image viewer"
            >
              Close ×
            </button>
          </div>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-prev"
                aria-label="Previous image"
                onClick={() => setActive((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null))}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next image"
                onClick={() => setActive((prev) => (prev !== null ? (prev + 1) % items.length : null))}
              >
                →
              </button>
            </>
          )}
          <div className="gallery-lightbox-image">
            <RegistryImage src={activeItem.image.file} alt={activeItem.image.alt} fill sizes="100vw" />
          </div>
          <p>
            {activeItem.image.alt}<br />
            <span><ImageCreditLine image={activeItem.image} licenseText={activeItem.licenseText} /></span>
          </p>
        </div>,
        document.body
      )}
    </Reveal>
  );
}
