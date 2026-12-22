'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { memo, useEffect, useLayoutEffect, useRef, useState, ViewTransition, type KeyboardEvent } from 'react';
import type { ImageRecord } from '../../../data/images';
import ImageCreditLine from '../../ui/ImageCreditLine';
import RegistryImage from '../../ui/RegistryImage';
import { isSnapshotBudgetConstrained, warmDestinationRoute } from '../../../lib/explore/navigation-warmup';

type DiscoveryPlace = {
  id: string;
  title: string;
  stateName: string;
  region?: string;
  tagline?: string;
  heroImage: ImageRecord;
  licenseText: string;
};

type Props = {
  places: DiscoveryPlace[];
  selected: string;
  select: (id: string) => void;
  handoff: string | null;
  onNavigate: (id: string, plate: HTMLElement | null) => void;
  motion: boolean;
};

function DiscoveryStage({ places, selected, select, handoff, onNavigate, motion }: Props) {
  const router = useRouter();
  const initial = places.findIndex(place => place.id === selected);
  const [current, setCurrent] = useState(Math.max(0, initial));
  const [failed, setFailed] = useState('');
  const warmed = useRef(new Set<string>());
  const rack = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const enterLink = useRef<HTMLAnchorElement>(null);
  const wanted = initial < 0 ? current : initial;
  const plate = places[current];
  const pending = wanted !== current && failed !== selected;
  const observedFailure = failed === selected && wanted !== current;
  const committedId = plate?.id;

  useEffect(() => {
    if (!committedId) return;
    warmDestinationRoute(router, committedId, warmed.current);
  }, [committedId, router]);

  useEffect(() => {
    const clearFeedback = () => {
      enterLink.current?.removeAttribute('data-navigating');
    };
    window.addEventListener('pageshow', clearFeedback);
    return () => window.removeEventListener('pageshow', clearFeedback);
  }, []);

  useLayoutEffect(() => {
    if (!pending) return;
    const layer = figure.current?.querySelector<HTMLElement>('[data-incoming-plate]');
    const img = layer?.querySelector('img');
    if (!img || !layer) return;
    let cancelled = false;
    let cut: Animation | undefined;
    const direction = wanted > current ? 1 : -1;

    async function develop() {
      try {
        await img!.decode();
      } catch {
        if (!cancelled) setFailed(selected);
        return;
      }
      if (cancelled) return;

      if (motion && typeof layer!.animate === 'function') {
        cut = layer!.animate([
          {
            clipPath: direction > 0 ? 'inset(0 0 0 94%)' : 'inset(0 94% 0 0)',
            transform: 'translateX(' + (direction * 9) + '%) rotateY(' + (direction * -13) + 'deg) scale(.98)',
            opacity: 1,
          },
          { clipPath: 'inset(0)', transform: 'none', opacity: 1 },
        ], { duration: 460, easing: 'cubic-bezier(.2,.72,.26,1)', fill: 'forwards' });
        try {
          await cut.finished;
        } catch {
          return;
        }
      }
      if (!cancelled) setCurrent(wanted);
    }

    void develop();
    return () => {
      cancelled = true;
      cut?.cancel();
    };
  }, [pending, current, wanted, selected, motion]);

  if (!plate) return null;

  function keyboard(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = places.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = index === last ? 0 : index + 1; break;
      case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    rack.current?.querySelectorAll('button')[next]?.focus();
    pick(places[next].id);
  }

  function pick(id: string) {
    setFailed('');
    select(id);
  }

  return (
    <section className="discovery-stage" aria-label="Destination previews">
      <div className="discovery-index" role="group" aria-label="Preview a destination" ref={rack}>
        {places.map((place, index) => (
          <button
            key={place.id}
            type="button"
            data-preview={place.id}
            data-requested={pending && place.id === selected || undefined}
            aria-pressed={place.id === plate.id}
            aria-controls="discovery-record"
            onClick={() => pick(place.id)}
            onKeyDown={event => keyboard(event, index)}
          >
            {place.title} <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="discovery-frame" ref={figure} data-discovery-current={plate.id}>
        {[current, ...(pending ? [wanted] : [])].map(index => {
          const place = places[index];
          const incoming = index !== current;
          const isHandoff = !incoming && handoff === place.id;
          const name = isHandoff ? 'explore-photo-' + place.id : 'explore-preview-' + place.id;
          return (
            <ViewTransition key={place.id} name={name} default="none" share={isHandoff ? 'explore-passage' : 'none'}>
              <div className="discovery-plate" data-incoming-plate={incoming || undefined} aria-hidden={incoming || undefined}>
                <RegistryImage
                  src={place.heroImage.file}
                  alt={incoming ? '' : place.heroImage.alt}
                  fill
                  loading="eager"
                  fetchPriority={incoming ? 'auto' : 'high'}
                  sizes="(max-width: 767px) 90vw, (max-width: 1100px) 50vw, min(46vw, 700px)"
                />
              </div>
            </ViewTransition>
          );
        })}
      </div>
      <div className="discovery-record" id="discovery-record" aria-busy={pending}>
        <div className="discovery-caption">
          <p className="discovery-region">{plate.stateName}{plate.region ? ' · ' + plate.region : ''}</p>
          <h2 key={plate.id}>{plate.title}</h2>
          {plate.tagline && <p className="discovery-deck">{plate.tagline}</p>}
          <p className="discovery-credit"><ImageCreditLine image={plate.heroImage} licenseText={plate.licenseText} /></p>
        </div>
        <Link
          ref={enterLink}
          className="discovery-enter"
          href={'/destinations/' + plate.id}
          transitionTypes={motion && !isSnapshotBudgetConstrained()
            ? plate.id === 'ladakh' ? ['explore-passage', 'field-plate'] : ['explore-passage']
            : undefined}
          prefetch={false}
          aria-label={'Read the ' + plate.title + ' chapter'}
          onPointerEnter={() => warmDestinationRoute(router, plate.id, warmed.current)}
          onFocus={() => warmDestinationRoute(router, plate.id, warmed.current)}
          onNavigate={() => {
            enterLink.current?.setAttribute('data-navigating', 'true');
            onNavigate(plate.id, figure.current?.querySelector('.discovery-plate:not([data-incoming-plate])') ?? null);
          }}
        >
          Read chapter <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <p className="discovery-status" role="status">
        {observedFailure ? 'This photograph could not load. Choose a preview to try again.' : ''}
      </p>
    </section>
  );
}

export default memo(DiscoveryStage);

