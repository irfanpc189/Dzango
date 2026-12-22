'use client';

import { useState } from 'react';
import ChapterLink from '../../motion/ChapterLink';
import RegistryImage from '../../ui/RegistryImage';
import ImageCreditLine from '../../ui/ImageCreditLine';
import type { ImageRecord } from '../../../data/images';

type Region = {
  slug: string;
  name: string;
  kind: 'state' | 'union-territory';
  intro?: string;
  photo?: { image: ImageRecord; license: string };
};

export default function RegionReader({ regions }: { regions: Region[] }) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const [selected, setSelected] = useState(regions.find(region => region.slug === 'ladakh')?.slug);
  const matches = regions.filter(region => (kind === 'all' || region.kind === kind) &&
    region.name.toLowerCase().includes(query.trim().toLowerCase()));
  const active = matches.find(region => region.slug === selected) ?? matches[0];

  return (
    <section className="region-reader" id="region-reader" tabIndex={-1} aria-labelledby="region-reader-title">
      <header>
        <p className="eyebrow">Regional reading room</p>
        <h2 id="region-reader-title">Choose a region</h2>
      </header>
      <noscript><style>{'.region-reader .region-reader-grid{display:none}'}</style></noscript>
      <div className="region-reader-grid">
        <div className="region-selector">
          <div className="region-controls" role="search" aria-label="Find a region">
            <label>Region name<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label>Region type<select value={kind} onChange={event => setKind(event.target.value)}>
              <option value="all">All regions</option>
              <option value="state">States</option>
              <option value="union-territory">Union territories</option>
            </select></label>
          </div>
          <p className="region-count" role="status">{matches.length} {matches.length === 1 ? 'region' : 'regions'}</p>
          <ul className="region-names" aria-label="Matching regions" data-lenis-prevent>
            {matches.map(region => (
              <li key={region.slug}>
                <button type="button" aria-pressed={active?.slug === region.slug} aria-controls="region-preview"
                  onClick={() => setSelected(region.slug)}>{region.name}</button>
              </li>
            ))}
          </ul>
          {!matches.length && <button type="button" onClick={() => { setQuery(''); setKind('all'); }}>Clear search and filters</button>}
        </div>
        <div id="region-preview" className="region-preview" aria-live="polite">
          {active && (
            <article key={active.slug} data-region={active.slug}>
              <p className="eyebrow">{active.kind === 'state' ? 'State' : 'Union territory'}</p>
              <h3>{active.name}</h3>
              {active.photo && (
                <figure>
                  <div className="region-portrait"><RegistryImage src={active.photo.image.file} alt={active.photo.image.alt}
                    fill sizes="(max-width: 760px) 88vw, 46vw" /></div>
                  <figcaption><ImageCreditLine image={active.photo.image} licenseText={active.photo.license} /></figcaption>
                </figure>
              )}
              {active.intro && <p className="region-intro">{active.intro}</p>}
              <ChapterLink className="region-open" href={'/states/' + active.slug}>Read {active.name} <span aria-hidden="true">↗</span></ChapterLink>
            </article>
          )}
        </div>
      </div>
      <details className="region-direct">
        <summary>Direct links to all regions</summary>
        <ul>{regions.map(region => <li key={region.slug}><ChapterLink href={'/states/' + region.slug} prefetch={false}>{region.name}</ChapterLink></li>)}</ul>
      </details>
    </section>
  );
}
