'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import ChapterLink from '../motion/ChapterLink';
import { useRouter } from 'next/navigation';
import { TREASURE_LINKS } from '../../lib/site';
import { lockPageScroll } from '../../lib/motion/scroll-lock';

type SiteHeaderProps = {
  variant?: 'overlay' | 'light';
  homeCinema?: boolean;
};

export default function SiteHeader({ variant = 'overlay', homeCinema = false }: SiteHeaderProps) {
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const warmed = useRef(new Set<string>());
  const wasOpenRef = useRef(false);
  const historyClosedRef = useRef(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const warmRoute = (href: string) => {
    if (warmed.current.has(href)) return;
    warmed.current.add(href);
    router.prefetch(href);
  };

  useEffect(() => {
    if (menu) {
      wasOpenRef.current = true;
      const release = lockPageScroll(document.querySelector('main'));

      closeBtnRef.current?.focus();

      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setMenu(false);
          return;
        }
        if (event.key === 'Tab') {
          const overlay = overlayRef.current;
          if (!overlay) return;
          const focusable = Array.from(
            overlay.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href]:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          );
          if (!focusable.length) {
            event.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey) {
            if (document.activeElement === first || !overlay.contains(document.activeElement)) {
              event.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last || !overlay.contains(document.activeElement)) {
              event.preventDefault();
              first.focus();
            }
          }
        }
      };

      const onHistory = () => {
        historyClosedRef.current = true;
        // Let the browser restore its scroll position without a live scroll lock.
        release();
        setMenu(false);
      };
      document.addEventListener('keydown', onKeyDown);
      window.addEventListener('popstate', onHistory);
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('popstate', onHistory);
        release();
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const fromHistory = historyClosedRef.current;
      historyClosedRef.current = false;
      const frame = requestAnimationFrame(() => {
        if (fromHistory) {
          if (document.activeElement && document.activeElement !== document.body) return;
          const fragment = document.getElementById(location.hash.slice(1));
          const main = document.querySelector('main');
          const focusTarget = fragment?.hasAttribute('tabindex') ? fragment : main;
          focusTarget?.focus({ preventScroll: true });
          return;
        }
        if (menuBtnRef.current?.isConnected) menuBtnRef.current.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [menu]);

  return (
    <>
      <nav className={variant === 'light' ? 'nav nav-light' : 'nav'} aria-label="Primary navigation">
        <ChapterLink
          className="wordmark"
          data-shoreline-mark={homeCinema ? "" : undefined}
          back
          href="/"
          prefetch={false}
          onPointerEnter={() => warmRoute('/')}
          onFocus={() => warmRoute('/')}
        >
          DZ<span>Ö</span>NGA <b />
        </ChapterLink>
        <div className="nav-right">
          <ChapterLink
            href="/explore"
            prefetch={false}
            onPointerEnter={() => warmRoute('/explore')}
            onFocus={() => warmRoute('/explore')}
          >
            Explore
          </ChapterLink>
          <ChapterLink
            href="/states"
            prefetch={false}
            onPointerEnter={() => warmRoute('/states')}
            onFocus={() => warmRoute('/states')}
          >
            States
          </ChapterLink>
          <ChapterLink
            href="/living-atlas"
            prefetch={false}
          >
            Atlas
          </ChapterLink>
          <ChapterLink
            href="/films"
            prefetch={false}
            onPointerEnter={() => warmRoute('/films')}
            onFocus={() => warmRoute('/films')}
          >
            Films
          </ChapterLink>
          <button
            ref={menuBtnRef}
            type="button"
            className="site-menu-trigger"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-expanded={menu}
            aria-controls="site-menu-overlay"
          >
            Menu <span className="menu-icon">↗</span>
          </button>
          <noscript>
            <style>{'.nav .site-menu-trigger{display:none}@media(max-width:767px){.nav .site-menu-fallback{display:block}}'}</style>
            <details className="site-menu-fallback">
              <summary>Menu</summary>
              <nav aria-label="Site navigation">
                <Link href="/" prefetch={false}>Home</Link>
                <Link href="/explore" prefetch={false}>Explore</Link>
                <Link href="/states" prefetch={false}>States</Link>
                <Link href="/films" prefetch={false}>Films</Link>
                <Link href="/living-atlas" prefetch={false}>Living Atlas</Link>
                <Link href="/credits" prefetch={false}>Credits</Link>
              </nav>
            </details>
          </noscript>
        </div>
      </nav>

      {menu &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="site-menu-overlay"
            ref={overlayRef}
            className={homeCinema ? 'menu-overlay menu-overlay-home' : 'menu-overlay'}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="menu-top">
              <div className="menu-routes">
                <ChapterLink href="/" onClick={() => setMenu(false)}>Home</ChapterLink>
                <ChapterLink href="/explore" onClick={() => setMenu(false)}>Explore</ChapterLink>
                <ChapterLink href="/states" onClick={() => setMenu(false)}>States</ChapterLink>
                <ChapterLink href="/living-atlas" onClick={() => setMenu(false)}>Living Atlas</ChapterLink>
                <ChapterLink href="/films" onClick={() => setMenu(false)}>Films</ChapterLink>
                <ChapterLink href="/credits" onClick={() => setMenu(false)}>Credits</ChapterLink>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="close"
                onClick={() => setMenu(false)}
              >
                Close ×
              </button>
            </div>
            <div className="menu-body">
              <p className="eyebrow">Five treasures</p>
              <div className="menu-links">
                {TREASURE_LINKS.map((item, i) => (
                  <ChapterLink
                    href={`/explore?treasure=${item.slug}`}
                    onClick={() => setMenu(false)}
                    key={item.slug}
                  >
                    <small>0{i + 1}</small>
                    {item.label}
                  </ChapterLink>
                ))}
              </div>
            </div>
            <p className="menu-footer">
              An atlas for the curious.<br />
              India, in all its wonder.
            </p>
          </div>,
          document.body
        )}
    </>
  );
}
