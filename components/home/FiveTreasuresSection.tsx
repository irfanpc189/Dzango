'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Treasure } from '../../data/destinations';
import RegistryImage from '../images/RegistryImage';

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

export default function FiveTreasuresSection({
  items,
}: {
  items: TreasureShowcaseItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex] ?? items[0];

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
    setActiveIndex(next);
    event.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  if (!activeItem) return null;

  return (
    <section className="treasures dark" aria-labelledby="treasures-heading">
      <div className="treasures-header">
        <div>
          <p className="eyebrow">Chapter III — The five treasures</p>
          <h2 id="treasures-heading">
            Five lenses for <em>one continent.</em>
          </h2>
        </div>
        <p className="treasures-deck">
          Select a doorway to shift the monograph plate, or enter the curated archive filtered by that lens.
        </p>
      </div>

      {/* Mobile horizontal doorway selector so 320-1023px keeps full interactive visual storytelling */}
      <div className="treasures-mobile-tabs" role="tablist" aria-label="Five treasures selector">
        {items.map((item, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              data-treasure={item.slug}
              className={`treasures-mobile-tab${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(i)}
              onKeyDown={(event) => handleKeyDown(event, i)}
            >
              <span>0{i + 1}</span> {item.label}
            </button>
          );
        })}
      </div>

      <div className="treasures-split">
        <div className="treasures-stage" aria-live="polite">
          <div className="treasure-stage-bar" data-treasure={activeItem.slug}>
            <span className="treasure-stage-roman">
              {ROMAN_NUMERALS[activeIndex]} / V — {activeItem.label}
            </span>
            <span className="treasure-stage-accent" aria-hidden="true" />
          </div>

          {activeItem.previewImage && (
            <figure
              key={`${activeItem.slug}-${activeIndex}`}
              className={`treasure-preview treasure-plate-reveal mood-${activeItem.slug}`}
            >
              <div className="treasure-preview-frame">
                <RegistryImage
                  src={activeItem.previewImage.file}
                  alt={activeItem.previewImage.alt}
                  fill
                  className={
                    activeItem.previewImage.file.includes('cherrapunji-waterfall')
                      ? 'plate-crop-right'
                      : undefined
                  }
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  style={{ objectPosition: activeItem.previewImage.objectPosition }}
                />
                <span className="treasure-plate-code">0{activeIndex + 1}</span>
              </div>
              <figcaption className="treasure-preview-caption">
                <strong>Plate:</strong> {activeItem.previewImage.caption}
              </figcaption>
            </figure>
          )}

          <p className="treasure-stage-dispatch">{activeItem.dispatch}</p>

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

        <div className="treasure-list" role="tablist" aria-label="Five treasures chapter index">
          {items.map((item, i) => {
            const isActive = i === activeIndex;
            return (
              <div
                key={item.slug}
                className={`treasure-row${isActive ? ' is-active' : ''}`}
                data-treasure={item.slug}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  className="treasure-row-trigger"
                  onClick={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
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
                  ↗
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
