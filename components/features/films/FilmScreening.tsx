'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';

export type FilmScreeningProps = {
  title: string;
  originalTitle?: string;
  embedUrl: string;
  provider: string;
  sourceUrl: string;
  creator?: string;
  durationLabel?: string | null;
  language?: string;
  captionSummary?: string;
  attribution?: string;
  regionLink?: { href: string; label: string };
  buttonLabel?: string;
  buttonClassName?: string;
  ariaLabel?: string;
};

export default function FilmScreening({
  title,
  originalTitle,
  embedUrl,
  provider,
  sourceUrl,
  creator,
  durationLabel,
  language,
  captionSummary,
  attribution,
  regionLink,
  buttonLabel,
  buttonClassName,
  ariaLabel,
}: FilmScreeningProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const heading = useId();
  const [state, setState] = useState<'closed' | 'loading' | 'loaded' | 'failed'>('closed');

  useEffect(() => {
    const close = () => {
      // Disconnect active media even when the browser freezes this page in its history cache.
      frame.current?.removeAttribute('src');
      dialog.current?.close();
      setState('closed');
    };
    window.addEventListener('pagehide', close);
    return () => window.removeEventListener('pagehide', close);
  }, []);

  useEffect(() => {
    if (state !== 'loading') return;
    const timer = window.setTimeout(() => setState('failed'), 12000);
    return () => window.clearTimeout(timer);
  }, [state]);

  const showOriginal = Boolean(originalTitle && originalTitle.trim() && originalTitle.trim() !== title.trim());
  const metaParts = [creator ? `Film by ${creator}` : null, durationLabel, language].filter(Boolean);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={buttonClassName}
        aria-haspopup="dialog"
        aria-label={ariaLabel ?? `${buttonLabel ?? `Play on ${provider}`}: ${title}`}
        onClick={() => {
          dialog.current?.showModal();
          setState('loading');
        }}
      >
        {buttonLabel ?? `Play on ${provider}`}
      </button>
      <dialog
        ref={dialog}
        className="film-screening"
        aria-labelledby={heading}
        onClose={() => {
          frame.current?.removeAttribute('src');
          setState('closed');
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <header>
          <div className="film-screening__heading-group">
            <h3 id={heading}>{title}</h3>
            {metaParts.length > 0 && <p className="film-screening__meta">{metaParts.join(' · ')}</p>}
          </div>
          <form method="dialog">
            <button type="submit" autoFocus>Close film</button>
          </form>
        </header>
        <div className="film-screening__frame">
          {(state === 'loading' || state === 'loaded') && (
            <iframe
              ref={frame}
              title={title + ' on ' + provider}
              src={embedUrl}
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setState('loaded')}
              onError={() => setState('failed')}
            />
          )}
          {state === 'failed' && (
            <div className="film-screening__notice">
              <p role="status">The player did not load.</p>
              <button type="button" onClick={() => setState('loading')}>Try again</button>
            </div>
          )}
        </div>
        <footer className="film-screening__footer">
          <div className="film-screening__links">
            {state === 'loading' && <p role="status" className="film-screening__status">Opening {provider} player…</p>}
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              Watch at the original source ↗
            </a>
            {regionLink && (
              <Link href={regionLink.href} prefetch={false}>
                {regionLink.label} ↗
              </Link>
            )}
          </div>
          {(showOriginal || captionSummary || attribution) && (
            <div className="film-screening__credits">
              {showOriginal && (
                <p>
                  <span>Original title:</span> {originalTitle}
                </p>
              )}
              {captionSummary && (
                <p>
                  <span>Captions:</span> {captionSummary}
                </p>
              )}
              {attribution && <p>{attribution}</p>}
            </div>
          )}
        </footer>
      </dialog>
    </>
  );
}
