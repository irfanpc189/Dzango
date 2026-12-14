'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TREASURE_LINKS } from '../../lib/site';
import { lockPageScroll } from '../motion/scrollLock';

type SiteHeaderProps = {
  variant?: 'overlay' | 'light';
  homeCinema?: boolean;
};

export default function SiteHeader({ variant = 'overlay', homeCinema = false }: SiteHeaderProps) {
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const warmed = useRef(new Set<string>());
  const wasOpenRef = useRef(false);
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

      const onHistory = () => setMenu(false);
      document.addEventListener('keydown', onKeyDown);
      if (homeCinema) window.addEventListener('popstate', onHistory);
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        if (homeCinema) window.removeEventListener('popstate', onHistory);
        release();
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const frame = requestAnimationFrame(() => {
        if (menuBtnRef.current?.isConnected) menuBtnRef.current.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [menu, homeCinema]);

  return (
    <>
      <nav className={variant === 'light' ? 'nav nav-light' : 'nav'} aria-label="Primary navigation">
        <Link
          className="wordmark"
          href="/"
          prefetch={false}
          onPointerEnter={() => warmRoute('/')}
          onFocus={() => warmRoute('/')}
        >
          DZ<span>Ö</span>NGA <b />
        </Link>
        <div className="nav-right">
          <Link
            href="/explore"
            prefetch={false}
            onPointerEnter={() => warmRoute('/explore')}
            onFocus={() => warmRoute('/explore')}
          >
            Explore
          </Link>
          <Link
            href="/states"
            prefetch={false}
            onPointerEnter={() => warmRoute('/states')}
            onFocus={() => warmRoute('/states')}
          >
            States
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            aria-expanded={menu}
            aria-controls="site-menu-overlay"
          >
            Menu <span className="menu-icon">↗</span>
          </button>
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
                <Link href="/" onClick={() => setMenu(false)}>Home</Link>
                <Link href="/explore" onClick={() => setMenu(false)}>Explore</Link>
                <Link href="/states" onClick={() => setMenu(false)}>States</Link>
                <Link href="/credits" onClick={() => setMenu(false)}>Credits</Link>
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
                  <Link
                    href={`/explore?treasure=${item.slug}`}
                    onClick={() => setMenu(false)}
                    key={item.slug}
                  >
                    <small>0{i + 1}</small>
                    {item.label}
                  </Link>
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
