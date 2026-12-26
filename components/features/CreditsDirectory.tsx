'use client';

import { useState } from 'react';
import Image from 'next/image';
import ImageCreditLine from '../ui/ImageCreditLine';
import type { ImageRecord } from '../../data/images';

type PhotoCredit = { id: string; image: ImageRecord; licenseText: string; modification?: string };
type FilmCredit = { id: string; title: string; attribution: string; source: string; license?: string; coverId: string };

export default function CreditsDirectory({ groups, films }: {
  groups: { label: string; entries: PhotoCredit[] }[];
  films: FilmCredit[];
}) {
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState<string>();
  const term = query.trim().toLocaleLowerCase();
  const matches = (...values: (string | undefined)[]) =>
    !term || values.some(value => value?.toLocaleLowerCase().includes(term));
  const visibleGroups = groups.map(group => ({
    ...group, entries: group.entries.filter(({ image, licenseText }) =>
      matches(group.label, image.alt, image.creator, licenseText)),
  })).filter(group => group.entries.length > 0);
  const visibleFilms = films.filter(film => matches(film.title, film.attribution));
  const count = visibleGroups.reduce((total, group) => total + group.entries.length, 0);

  return <>
    <noscript><style>{'.credits-search, .credit-preview-toggle { display: none }'}</style></noscript>
    <div className="credits-search" role="search" aria-label="Find credits">
      <label>Search by place, title, creator or photo licence
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
      </label>
    </div>
    <p role="status">{count} {count === 1 ? 'photograph' : 'photographs'} · {visibleFilms.length} {visibleFilms.length === 1 ? 'film' : 'films'}</p>
    <h2>Photography</h2>
    {visibleGroups.map(({ label, entries }) => (
      <details key={label} open={term ? true : undefined} className="credit-group">
        <summary>{label} <span>{entries.length}</span></summary>
        <ul>
          {entries.map(({ id, image, licenseText, modification }) => (
            <li className="credit-card" id={id} key={id}>
              <p tabIndex={-1}>{image.alt}</p>
              <p><ImageCreditLine image={image} licenseText={licenseText} modification={modification} inlineModification /></p>
              <button type="button" className="credit-preview-toggle" onClick={() => setPreview(preview === id ? undefined : id)}
                aria-expanded={preview === id}>
                {preview === id ? 'Hide photograph' : 'Preview photograph'}
              </button>
              {preview === id && (
                <Image alt={image.alt} src={image.file} width={540} height={360} sizes="(max-width: 640px) 85vw, 460px" />
              )}
            </li>
          ))}
        </ul>
      </details>
    ))}
    {!count && <p>No matching photographs.</p>}
    <h2>Films</h2>
    {!!visibleFilms.length && <details open={term ? true : undefined} className="credit-group">
      <summary>India in Motion <span>{visibleFilms.length}</span></summary>
      <ul>{visibleFilms.map(film => (
        <li className="credit-card" data-film-credit={film.id} key={film.id}>
          <p><strong>{film.title}</strong></p>
          <p>{film.attribution}</p>
          <p><a href={film.source} target="_blank" rel="noopener noreferrer">Original film</a>
            {film.license && <> · <a href={film.license}>Film licence</a></>}
            {' · '}<a href={`#${film.coverId}`} onClick={event => {
              if (!term) return;
              event.preventDefault();
              setQuery('');
              // Open the relevant native group before following its in-page credit link.
              requestAnimationFrame(() => {
                const credit = document.getElementById(film.coverId);
                const group = credit?.closest('details');
                if (group) group.open = true;
                (credit?.firstElementChild as HTMLElement | null)?.focus();
              });
            }}>Find cover credit</a>
          </p>
        </li>
      ))}</ul>
    </details>}
    {!visibleFilms.length && <p>No matching films.</p>}
  </>;
}
