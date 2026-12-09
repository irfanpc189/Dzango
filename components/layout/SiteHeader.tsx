'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { TREASURE_LINKS } from '../../lib/site';

type SiteHeaderProps = {
  variant?: 'overlay' | 'light';
};

export default function SiteHeader({ variant = 'overlay' }: SiteHeaderProps) {
  const [menu, setMenu] = useState(false);
  const wasOpenRef = useRef(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (menu) {
      wasOpenRef.current = true;
      const main = document.querySelector('main');
      main?.setAttribute('inert', '');
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();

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

      document.addEventListener('keydown', onKeyDown);
      return () => {
        document.removeEventListener('keydown', onKeyDown);
        main?.removeAttribute('inert');
        document.body.style.overflow = prevOverflow;
        window.__lenis?.start();
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      requestAnimationFrame(() => {
        menuBtnRef.current?.focus();
      });
    }
  }, [menu]);

  return (
    <>
      <nav className={variant === 'light' ? 'nav nav-light' : 'nav'} aria-label="Primary navigation">
        <Link className="wordmark" href="/">
          DZ<span>Ö</span>NGA <b />
        </Link>
        <div className="nav-right">
          <Link href="/explore">Explore</Link>
          <Link href="/states">States</Link>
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
            className="menu-overlay"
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
