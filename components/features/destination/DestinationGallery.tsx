'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import type { ImageRecord } from '../../../data/images';
import ImageCreditLine from '../../ui/ImageCreditLine';
import RegistryImage from '../../ui/RegistryImage';
import { useMotionEnabled } from '../../motion/MotionProvider';
import { lockPageScroll } from '../../../lib/motion/scroll-lock';
import { Reveal } from '../../ui/Primitives';

export type GalleryItem = {
  id: string;
  image: ImageRecord;
  licenseText: string;
};

type Direction = -1 | 1;
type Request = { index: number; direction: Direction };
type Opening = { thumbnail?: string; failed?: boolean };
type Viewer = {
  current: number;
  opening?: Opening;
  pending?: Request;
  previous?: Request & { thumbnail?: string };
  failed?: boolean;
};

const subscribeToHydration = () => () => {};

function advance(viewer: Viewer | null, count: number, direction: Direction): Viewer | null {
  if (!viewer || count < 2) return viewer;
  const index = ((viewer.pending?.index ?? viewer.current) + direction + count) % count;
  return { ...viewer, failed: false, pending: index === viewer.current ? undefined : { index, direction } };
}

export default function DestinationGallery({ items, id }: { items: GalleryItem[]; id?: string }) {
  const hydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const active = viewer?.current ?? null;
  const opening = viewer?.opening;
  const previous = viewer?.previous;
  const pending = viewer?.pending;
  const isOpen = active !== null;
  const motionEnabled = useMotionEnabled();
  const wasOpenRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const openingCrop = useRef<DOMRect | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const closeLightbox = () => {
    touchStart.current = null;
    setViewer(null);
  };

  useEffect(() => {
    if (!opening || opening.failed) return;
    const image = plateRef.current?.querySelector<HTMLImageElement>('[data-plate-layer="current"] img[data-full-plate]');
    if (!image) return;
    let cancelled = false;
    const finish = (failed: boolean) => {
      if (cancelled) return;
      setViewer(current => current?.opening === opening
        ? { ...current, opening: failed ? { ...opening, failed: true } : undefined }
        : current);
    };
    void image.decode().then(() => finish(false), () => finish(true));
    return () => { cancelled = true; };
  }, [opening]);

  useEffect(() => {
    const image = plateRef.current?.querySelector<HTMLImageElement>('[data-plate-layer="pending"] img');
    if (!pending || !image) return;
    let cancelled = false;
    const finish = (failed: boolean) => {
      if (cancelled) return;
      setViewer(current => {
        if (current?.pending !== pending) return current;
        if (failed) return { ...current, pending: undefined, failed: true };
        return {
          current: pending.index,
          previous: motionEnabled && (!current.opening || current.opening.thumbnail)
            ? { index: current.current, direction: pending.direction, thumbnail: current.opening?.thumbnail }
            : undefined,
        };
      });
    };
    // decode() also handles a plate that is already cached during a rapid reversal.
    void image.decode().then(() => finish(false), () => finish(true));
    return () => { cancelled = true; };
  }, [pending, motionEnabled]);

  useLayoutEffect(() => {
    const origin = openingCrop.current;
    openingCrop.current = null;
    const plate = plateRef.current;
    if (!motionEnabled || active === null || !origin || !plate?.animate) return;

    const frame = plate.getBoundingClientRect();
    const left = Math.max(frame.left, origin.left);
    const right = Math.min(frame.right, origin.right);
    const top = Math.max(frame.top, origin.top);
    const bottom = Math.min(frame.bottom, origin.bottom);
    if (right - left < 24 || bottom - top < 24) return;

    const cut = plate.animate([
      { clipPath: `inset(${top - frame.top}px ${frame.right - right}px ${frame.bottom - bottom}px ${left - frame.left}px)` },
      { clipPath: 'inset(0px 0px 0px 0px)' },
    ], { duration: 240, easing: 'cubic-bezier(.22,.65,.32,1)' });
    return () => cut.cancel();
  }, [active, motionEnabled]);

  useLayoutEffect(() => {
    if (!previous) return;
    const plate = plateRef.current;
    const incoming = plate?.querySelector<HTMLElement>('[data-plate-layer="current"]');
    const outgoing = plate?.querySelector<HTMLElement>('[data-plate-layer="previous"]');
    const clear = () => setViewer(value => value?.previous === previous ? { ...value, previous: undefined } : value);
    if (!motionEnabled || !incoming?.animate || !outgoing) {
      const task = requestAnimationFrame(clear);
      return () => cancelAnimationFrame(task);
    }

    const direction = previous.direction;
    const wide = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
    const cut = incoming.animate([
      { clipPath: direction === 1 ? 'polygon(72% 0, 100% 0, 100% 100%, 56% 100%)' : 'polygon(0 0, 44% 0, 28% 100%, 0 100%)',
        transform: wide ? `perspective(1100px) translate3d(${direction * 25}px, 0, -68px) rotateY(${direction * 9}deg)` : 'none' },
      { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', transform: 'none' },
    ], { duration: wide ? 310 : 220, easing: 'cubic-bezier(.22,.65,.32,1)' });
    const release = outgoing.animate([
      { transform: 'none' },
      { transform: wide ? `perspective(1100px) translate3d(${-direction * 15}px, 0, -34px) rotateY(${-direction * 5}deg)` : 'none' },
    ], { duration: wide ? 310 : 220, easing: 'ease-out' });
    void cut.finished.then(clear, () => {});
    return () => { cut.cancel(); release.cancel(); };
  }, [previous, motionEnabled]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const frame = requestAnimationFrame(() => {
          if (openerRef.current?.isConnected) openerRef.current.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
      }
      return;
    }

    wasOpenRef.current = true;
    const release = lockPageScroll(document.querySelector('main'));

    closeBtnRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setViewer(current => advance(current, items.length, 1));
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setViewer(current => advance(current, items.length, -1));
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
      release();
    };
  }, [isOpen, items.length]);

  if (!items.length) return null;
  const activeItem = active === null ? null : items[active];
  const layers = [
    previous && previous.index !== pending?.index ? { index: previous.index, role: 'previous', thumbnail: previous.thumbnail } : null,
    active === null ? null : { index: active, role: 'current', thumbnail: opening?.thumbnail },
    pending ? { index: pending.index, role: 'pending', thumbnail: undefined } : null,
  ];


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
            <a
              className="gallery-trigger"
              href={item.file}
              role={hydrated ? 'button' : undefined}
              aria-haspopup={hydrated ? 'dialog' : undefined}
              onKeyDown={event => {
                if (event.key === ' ') event.preventDefault();
              }}
              onKeyUp={event => {
                if (event.key === ' ') event.currentTarget.click();
              }}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                openerRef.current = e.currentTarget;
                openingCrop.current = e.currentTarget.querySelector('.gallery-image')?.getBoundingClientRect() ?? null;
                const thumbnail = e.currentTarget.querySelector('img');
                setViewer({
                  current: index,
                  opening: { thumbnail: thumbnail?.complete && thumbnail.naturalWidth > 0 ? thumbnail.currentSrc : undefined },
                });
              }}
              aria-label={`View photo: ${item.alt}`}
            >
              <div className="gallery-image">
                <RegistryImage src={item.file} alt={item.alt} fill sizes="(max-width: 767px) 100vw, 50vw" />
                <span className="gallery-open-cue" aria-hidden="true">View photo ↗</span>
              </div>
            </a>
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
              <span className="lightbox-counter" aria-live="polite">{active + 1} / {items.length}</span>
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
                onClick={() => setViewer(current => advance(current, items.length, -1))}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-next"
                aria-label="Next image"
                onClick={() => setViewer(current => advance(current, items.length, 1))}
              >
                →
              </button>
            </>
          )}
          <div className="gallery-lightbox-image" ref={plateRef}
            onTouchStart={event => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={event => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start || event.touches.length) return;
              const touch = event.changedTouches[0];
              const distance = touch.clientX - start.x;
              if (Math.abs(distance) > 52 && Math.abs(distance) > Math.abs(touch.clientY - start.y) * 1.6) {
                setViewer(current => advance(current, items.length, distance < 0 ? 1 : -1));
              }
            }}
          >
            {layers.map(layer => {
              if (!layer) return null;
              const item = items[layer.index];
              const isOpening = layer.role === 'current' && Boolean(opening);
              return (
                <div key={item.id} data-plate-layer={layer.role} aria-hidden={layer.role !== 'current' || undefined}>
                  {layer.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element -- reuse the exact candidate the opener decoded
                    <img src={layer.thumbnail} alt="" aria-hidden="true" className="lightbox-thumbnail" />
                  )}
                  {!(layer.role === 'previous' && layer.thumbnail) && <RegistryImage
                    src={item.image.file} alt={item.image.alt} fill sizes="100vw" loading="eager"
                    data-full-plate="" style={isOpening ? { visibility: 'hidden' } : undefined}
                  />}
                </div>
              );
            })}
          </div>
          {opening && (
            <div
              className="lightbox-image-status"
              role="status"
            >
              {opening.failed
                ? opening.thumbnail ? 'The full-size photograph could not load. The preview is still available.' : 'The photograph could not load.'
                : 'Loading full-size photograph…'}
            </div>
          )}
          {viewer?.failed && <span className="sr-only" role="status">The next photograph could not be loaded.</span>}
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
