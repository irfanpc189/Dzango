'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Treasure } from '../../../data/destinations';
import RegistryImage from '../../ui/RegistryImage';
import { useMotionEnabled } from '../../motion/MotionProvider';

export type TreasureShowcaseItem = {
  slug: Treasure;
  label: string;
  descriptor: string;
  dispatch: string;
  regionsHint: string;
  previewImage: {
    file: string;
    alt: string;
    caption: string;
    objectPosition: string;
  } | null;
};

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const;
type Direction = 'forward' | 'backward';
type Selection = { index: number; previous: number | null; direction: Direction; revision: number; ready: boolean };

export default function FiveTreasuresSection({
  items,
}: {
  items: TreasureShowcaseItem[];
}) {
  const motionEnabled = useMotionEnabled();
  const [selection, setSelection] = useState<Selection>({
    index: 0, previous: null, direction: 'forward', revision: 0, ready: true,
  });
  const activeIndex = selection.index;
  const activeItem = items[activeIndex] ?? items[0];
  const previous = motionEnabled && selection.previous !== null ? items[selection.previous] : null;
  const phase = previous?.previewImage && activeItem?.previewImage ? (selection.ready ? 'turning' : 'waiting') : 'still';
  const caption = phase === 'waiting' ? previous?.previewImage?.caption : activeItem?.previewImage?.caption;

  useEffect(() => {
    if (motionEnabled) return;
    const frame = requestAnimationFrame(() => {
      setSelection(current => current.previous === null ? current : { ...current, previous: null, ready: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [motionEnabled]);

  function select(index: number, direction?: Direction) {
    setSelection(current => {
      if (index === current.index) return current;
      const visible = current.ready ? current.index : current.previous ?? current.index;
      const canTurn = motionEnabled && visible !== index && Boolean(items[visible]?.previewImage && items[index]?.previewImage);
      return {
        index,
        previous: canTurn ? visible : null,
        direction: direction ?? (index > current.index ? 'forward' : 'backward'),
        revision: current.revision + 1,
        ready: !canTurn,
      };
    });
  }

  function finish(revision: number, status: 'ready' | 'settled') {
    setSelection(current => {
      if (current.revision !== revision || current.previous === null) return current;
      if (status === 'ready') return current.ready ? current : { ...current, ready: true };
      return { ...current, previous: null, ready: true };
    });
  }

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next: number;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (index + 1) % items.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home' || event.key === 'End') {
      next = event.key === 'Home' ? 0 : items.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    select(next, event.key.startsWith('Arrow') ? (event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 'forward' : 'backward') : undefined);
    const nextButton = event.currentTarget.closest('[role="group"]')?.querySelectorAll<HTMLButtonElement>('button[aria-pressed]')[next];
    nextButton?.focus({ preventScroll: true });
    nextButton?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  };

  if (!activeItem) return null;

  return (
    <section className="treasures dark" aria-labelledby="treasures-heading">
      <div className="treasures-header">
        <div>
          <p className="eyebrow">Chapter III — The five treasures</p>
          <h2 id="treasures-heading" tabIndex={-1}>
            Five lenses for <em>one continent.</em>
          </h2>
        </div>
        <p className="treasures-deck">
          Select a doorway to shift the monograph plate, or enter the curated archive filtered by that lens.
        </p>
      </div>

      {/* Mobile horizontal doorway selector so 320-1023px keeps full interactive visual storytelling */}
      <div className="treasures-mobile-tabs" role="group" aria-label="Five treasures selector">
        {items.map((item, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              aria-controls="treasure-panel"
              aria-pressed={isActive}
              aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Home End"
              tabIndex={isActive ? 0 : -1}
              data-treasure={item.slug}
              className={`treasures-mobile-tab${isActive ? ' is-active' : ''}`}
              onClick={() => select(i)}
              onKeyDown={(event) => handleKeyDown(event, i)}
            >
              <span>0{i + 1}</span> {item.label}
            </button>
          );
        })}
      </div>
      <noscript>
        <style>{`.treasures .treasures-mobile-tabs, .treasures .treasure-list { display: none; } .treasures-split { grid-template-columns: 1fr; } .treasures-spine { display: none; }`}</style>
        <nav className="treasure-static-archive" aria-label="Treasure archives">
          {items.map(item => (
            <details key={item.slug}>
              <summary>{item.label}</summary>
              <p>{item.dispatch}</p>
              {item.previewImage && <p><a href={item.previewImage.file}>Photograph · {item.previewImage.caption}</a></p>}
              <Link href={`/explore?treasure=${item.slug}`}>Enter {item.label} archive ↗</Link>
            </details>
          ))}
        </nav>
      </noscript>

      <div className="treasures-split">
        <div className="treasures-stage" id="treasure-panel" role="region" aria-label={`${activeItem.label} treasure`} data-phase={phase} data-direction={selection.direction}>
          <span className="treasure-announcement" aria-live="polite">{activeItem.label} · {ROMAN_NUMERALS[activeIndex]} of V</span>
          <div className="treasure-stage-bar" data-treasure={activeItem.slug}>
            <span className="treasure-stage-roman" key={activeItem.slug}>
              {ROMAN_NUMERALS[activeIndex]} / V — {activeItem.label}
            </span>
            <span className="treasure-stage-accent" aria-hidden="true" />
          </div>

          {activeItem.previewImage && (
            <figure className="treasure-preview">
              <div className="treasure-preview-frame">
                {(previous && phase !== 'still' ? [previous, activeItem] : [activeItem]).map(item => {
                  const image = item.previewImage!;
                  const current = item.slug === activeItem.slug;
                  return (
                    <div
                      key={item.slug}
                      className={`treasure-slide mood-${item.slug}`}
                      data-current={current}
                      aria-hidden={current ? undefined : true}
                      onAnimationEnd={current ? event => {
                        if (event.animationName === 'treasure-turn-in') finish(selection.revision, 'settled');
                      } : undefined}
                    >
                      <div className="treasure-slide-depth">
                        <RegistryImage
                          src={image.file}
                          alt={current ? image.alt : ''}
                          fill
                          className={image.file.includes('cherrapunji-waterfall') ? 'plate-crop-right' : undefined}
                          sizes="(max-width: 1023px) 100vw, 42vw"
                          style={{ objectPosition: image.objectPosition }}
                          onLoad={current ? () => finish(selection.revision, 'ready') : undefined}
                          onError={current ? () => finish(selection.revision, 'settled') : undefined}
                        />
                      </div>
                      <span className="treasure-plate-code" aria-hidden="true">
                        0{current ? activeIndex + 1 : (selection.previous ?? 0) + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
              <figcaption className="treasure-preview-caption">
                <strong>Plate:</strong> {caption}
              </figcaption>
            </figure>
          )}

          <p className="treasure-stage-dispatch" key={activeItem.slug}>{activeItem.dispatch}</p>

          <div className="treasure-stage-actions">
            <Link
              href={`/explore?treasure=${activeItem.slug}`}
              className="treasure-stage-cta"
              data-treasure={activeItem.slug}
            >
              Enter {activeItem.label} archive <span aria-hidden="true">↗</span>
            </Link>
            <span className="treasure-stage-regions">{activeItem.regionsHint}</span>
          </div>
        </div>

        <div className="treasures-spine" aria-hidden="true" />

        <div className="treasure-list" role="group" aria-label="Five treasures chapter index">
          {items.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={item.slug}
                className={`treasure-row${isActive ? ' is-active' : ''}`}
                data-treasure={item.slug}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse') select(i);
                }}
              >
                <button
                  type="button"
                  aria-controls="treasure-panel"
                  aria-pressed={isActive}
                  aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight Home End"
                  tabIndex={isActive ? 0 : -1}
                  className="treasure-row-trigger"
                  onClick={() => select(i)}
                  onFocus={() => select(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                >
                  <span className="treasure-num">0{i + 1}</span>
                  <div className="treasure-row-copy">
                    <strong>{item.label}</strong>
                    <small>{item.descriptor}</small>
                  </div>
                </button>
                <Link
                  href={`/explore?treasure=${item.slug}`}
                  className="treasure-row-link"
                  aria-label={`Explore ${item.label} destinations`}
                >
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
