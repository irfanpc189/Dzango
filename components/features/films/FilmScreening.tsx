'use client';

import { useEffect, useId, useRef, useState } from 'react';

export default function FilmScreening({
  title, embedUrl, provider, sourceUrl,
}: {
  title: string;
  embedUrl: string;
  provider: string;
  sourceUrl: string;
}) {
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

  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" onClick={() => {
        dialog.current?.showModal();
        setState('loading');
      }}>Play film on {provider}</button>
      <dialog ref={dialog} className="film-screening" aria-labelledby={heading} onClose={() => {
        setState('closed');
        trigger.current?.focus({ preventScroll: true });
      }}>
        <header>
          <h3 id={heading}>{title}</h3>
          <form method="dialog"><button type="submit" autoFocus>Close film</button></form>
        </header>
        <div className="film-screening__frame">
          {(state === 'loading' || state === 'loaded') && (
            <iframe ref={frame} title={title + ' on ' + provider} src={embedUrl}
              allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setState('loaded')} onError={() => setState('failed')} />
          )}
          {state === 'failed' && (
            <div className="film-screening__notice">
              <p role="status">The player did not load.</p>
              <button type="button" onClick={() => setState('loading')}>Try again</button>
            </div>
          )}
        </div>
        <footer>
          {state === 'loading' && <p role="status">Opening {provider} player…</p>}
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">Watch at the original source ↗</a>
        </footer>
      </dialog>
    </>
  );
}
