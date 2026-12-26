'use client';

import { type RefObject, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from './tokens';
import { useMotionEnabled } from '../../components/motion/MotionProvider';
import { consumeHomeReturn, watchHomeHistory } from './home-return';

const wide = '(min-width: 768px) and (pointer: fine)';

declare global {
  interface Window {
    __dzongaHeroDebug?: {
      events: Array<Record<string, unknown>>;
      trigger?: ScrollTrigger;
      depth: HTMLElement;
      entry: HTMLElement;
      image: HTMLImageElement;
      observer?: MutationObserver;
    };
  }
}

function bindScene(root: HTMLElement, setup: (desktop: boolean, context: gsap.Context) => void | (() => void)) {
  const viewport = window.matchMedia(wide);
  let scope: gsap.Context | undefined;
  const mount = () => {
    scope?.revert();
    scope = gsap.context(context => setup(viewport.matches, context!), root);
  };
  mount();
  viewport.addEventListener('change', mount);
  return () => {
    viewport.removeEventListener('change', mount);
    scope?.revert();
  };
}

function revealHeadline(timeline: gsap.core.Timeline, title: HTMLElement, distance: number, duration: number, time = 0) {
  // Bleed outside the box protects the serif overhang during the mask.
  timeline.fromTo(title, { y: distance, opacity: .68, clipPath: 'inset(-25% -4% 25% -4%)' }, {
    y: 0, opacity: 1, clipPath: 'inset(-25% -4% -25% -4%)', duration,
    immediateRender: false, clearProps: 'transform,clipPath,opacity',
  }, time);
}

function revealPhotograph(timeline: gsap.core.Timeline, frame: HTMLElement, aperture: number, duration: number, time = 0) {
  timeline.fromTo(frame, { clipPath: `inset(0% 0% ${aperture}% 0%)` }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration,
    immediateRender: false, clearProps: 'clipPath',
  }, time);
}

function approachPlate(frame: HTMLElement, layer: HTMLElement, desktop: boolean, id: string) {
  gsap.fromTo(layer, {
    yPercent: desktop ? 4 : 2.2,
    rotateY: desktop ? -2.6 : 0,
    scale: desktop ? 1.115 : 1.066,
  }, {
    yPercent: 0, rotateY: 0, scale: 1, ease: 'none',
    scrollTrigger: { id, trigger: frame, start: 'top 96%', end: 'top 15%', scrub: true },
  });
}

export function useHomeHistoryScroll(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (ref.current) return watchHomeHistory(ref.current);
  }, [ref]);
}

export function useHomeReturn(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useLayoutEffect(() => {
    const hero = ref.current;
    if (!hero || !enabled || !consumeHomeReturn()) return;
    const input = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'resize'];
    const finish = () => {
      delete hero.dataset.homeReturn;
      hero.removeEventListener('animationend', onEnd);
      input.forEach(event => window.removeEventListener(event, finish, true));
    };
    const onEnd = (event: AnimationEvent) => {
      if (event.animationName === 'return-chapter-edge') finish();
    };
    hero.dataset.homeReturn = '';
    hero.addEventListener('animationend', onEnd);
    input.forEach(event => window.addEventListener(event, finish, { capture: true, passive: true }));
    return finish;
  }, [enabled, ref]);
}

export function useCinematicHero(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const introduced = useRef(false);

  // Revert the scene while its responsive images are still attached.
  useLayoutEffect(() => {
    const hero = ref.current;
    if (!enabled || !hero) return;
    const depth = hero.querySelector<HTMLElement>('.hero-depth-layer');
    const handheld = hero.querySelector<HTMLElement>('.hero-handheld-track');
    const entry = hero.querySelector<HTMLElement>('.hero-entry-layer');
    const aperture = hero.querySelector<HTMLElement>('.arrival-aperture');
    const panes = Array.from(hero.querySelectorAll<SVGRectElement>('[data-prism-pane]'));
    const floatMark = hero.querySelector<HTMLElement>('.atlas-prism-wordmark');
    const glyphs = Array.from(hero.querySelectorAll<HTMLElement>('.atlas-prism-glyph'));
    const thesisLines = Array.from(hero.querySelectorAll<HTMLElement>('.atlas-prism-line'));
    const skipBtn = hero.querySelector<HTMLButtonElement>('[data-intro-skip]');
    const nav = document.querySelector<HTMLElement>('nav.nav');
    const navMark = nav?.querySelector<HTMLElement>('.wordmark') ?? null;
    const navRight = nav?.querySelector<HTMLElement>('.nav-right') ?? null;
    const kicker = hero.querySelector<HTMLElement>('.hero-kicker');
    const arrivalIndex = hero.querySelector<HTMLElement>('.arrival-index');
    const metaBar = hero.querySelector<HTMLElement>('.hero-meta-bar');
    const image = entry?.querySelector('img');
    const surveyLine = document.querySelector<HTMLElement>('[data-shoreline-mark] b');
    const lines = Array.from(hero.querySelectorAll<HTMLElement>('[data-hero-line]'));
    const ink = hero.querySelectorAll<HTMLElement>('[data-hero-ink]');
    if (!depth || !handheld || !entry || !image || lines.length !== 2 || ink.length !== 2) return;
    return bindScene(hero, (desktop, context) => {
      let intro: gsap.core.Timeline | undefined;
      let disposed = false;
      let fontsTimer = 0;
      let bailTimer = 0;
      const cleanupStage = () => {
        delete document.documentElement.dataset.atlasOpening;
        delete hero.dataset.atlasStage;
        panes.forEach((pane) => {
          pane.setAttribute('x', '0');
          pane.setAttribute('y', '0');
          pane.setAttribute('width', '1');
          pane.setAttribute('height', '1');
        });
        gsap.set(
          [
            entry,
            aperture,
            surveyLine,
            kicker,
            ink[0],
            ink[1],
            arrivalIndex,
            metaBar,
            nav,
            navMark,
            navRight,
            floatMark,
            skipBtn,
            ...glyphs,
            ...thesisLines,
          ].filter((el): el is HTMLElement => Boolean(el)),
          { clearProps: 'transform,opacity,visibility,clipPath,transformOrigin,color,zIndex' },
        );
      };
      const finish = () => {
        introduced.current = true;
        window.clearTimeout(bailTimer);
        window.clearTimeout(fontsTimer);
        if (intro && intro.progress() < 1) {
          intro.progress(1);
        }
        cleanupStage();
      };
      const open = context.add('open', () => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
        if (document.documentElement.dataset.atlasOpening !== 'pending' ||
          introduced.current || location.hash || scrollY > 24 ||
          performance.now() > motion.cinematic.maxIntroDelayMs ||
          (navigation && (navigation.type !== 'navigate' || new URL(navigation.name).pathname !== '/')) ||
          hero.contains(document.activeElement) || nav?.contains(document.activeElement)) {
          delete document.documentElement.dataset.atlasOpening;
          return;
        }

        introduced.current = true;
        try {
          if (sessionStorage.getItem('dzonga:shoreline-intro')) {
            delete document.documentElement.dataset.atlasOpening;
            return;
          }
          sessionStorage.setItem('dzonga:shoreline-intro', 'seen');
        } catch {
          // The mounted scene still remembers the introduction if storage is blocked.
        }

        const hasPrism = Boolean(panes.length === 5 && floatMark && glyphs.length === 6);
        if (hasPrism) hero.dataset.atlasStage = 'active';
        delete document.documentElement.dataset.atlasOpening;

        const tempo = desktop ? 1 : .78;
        const heroRect = hero.getBoundingClientRect();
        const navMarkRect = navMark?.getBoundingClientRect();
        const markW = floatMark?.offsetWidth || 640;
        const dockScale = navMarkRect ? navMarkRect.width / markW : 18 / 108;
        const dockX = navMarkRect ? navMarkRect.left - heroRect.left : (desktop ? 64 : 20);
        const dockY = navMarkRect ? navMarkRect.top - heroRect.top : 22;
        const startScale = desktop
          ? Math.min(1.06, Math.max(.68, (heroRect.width * .52) / markW))
          : Math.min(.46, Math.max(.28, (heroRect.width - 40) / markW));
        const startX = desktop ? Math.max(48, heroRect.width * .055) : 20;
        const startY = desktop ? Math.round(heroRect.height * .69) : Math.round(heroRect.height * .67);

        const initialPanes = desktop
          ? [
              { x: .04, y: .24, width: .13, height: .39 },
              { x: .20, y: .11, width: .18, height: .58 },
              { x: .41, y: .05, width: .22, height: .72 },
              { x: .66, y: .14, width: .16, height: .50 },
              { x: .85, y: .25, width: .11, height: .34 },
            ]
          : [
              { x: .04, y: .22, width: .14, height: .36 },
              { x: .21, y: .12, width: .20, height: .50 },
              { x: .44, y: .06, width: .24, height: .58 },
              { x: .71, y: .16, width: .16, height: .42 },
              { x: .90, y: .26, width: .07, height: .28 },
            ];
        const staggerOrder = [2, 1, 3, 0, 4];

        intro = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: cleanupStage,
        });

        intro.fromTo(entry, { scale: desktop ? 1.052 : 1.032, yPercent: -.6 }, {
          scale: 1, yPercent: 0, duration: 1.90 * tempo, ease: 'power2.out', clearProps: 'transform',
        }, 0);

        if (aperture) {
          intro.fromTo(aperture, {
            opacity: .06,
          }, {
            opacity: 0, duration: 2.28 * tempo, ease: 'power2.out', clearProps: 'opacity',
          }, 0);
        }

        if (hasPrism && floatMark) {
          if (nav) {
            intro.fromTo(nav, { opacity: 0 }, {
              opacity: 1, duration: .46 * tempo, ease: 'power2.out', clearProps: 'opacity',
            }, 1.38 * tempo);
          }
          if (skipBtn) {
            intro.fromTo(skipBtn, { autoAlpha: 0 }, {
              autoAlpha: 1, duration: .24 * tempo,
            }, 0);
            intro.to(skipBtn, {
              autoAlpha: 0, duration: .22 * tempo, ease: 'power2.in',
            }, 1.00 * tempo);
          }

          staggerOrder.forEach((idx, rank) => {
            const p = initialPanes[idx];
            intro!.to(
              panes[idx],
              {
                attr: { x: p.x, y: p.y, width: p.width, height: p.height },
                duration: .54 * tempo,
                ease: 'power3.out',
              },
              rank * .045 * tempo,
            );

            intro!.to(
              panes[idx],
              {
                attr: {
                  x: idx * .2,
                  y: 0,
                  width: idx < 4 ? .208 : .21,
                  height: 1,
                },
                duration: .76 * tempo,
                ease: 'power4.inOut',
              },
              (.68 + rank * .035) * tempo,
            );
          });

          gsap.set(floatMark, {
            x: startX,
            y: startY,
            scale: startScale,
            color: '#10221C',
            zIndex: 6,
            opacity: 1,
          });
          intro.fromTo(glyphs, { yPercent: 118 }, {
            yPercent: 0,
            duration: .54 * tempo,
            stagger: .042 * tempo,
            ease: 'power4.out',
            clearProps: 'transform',
          }, .04 * tempo);

          if (thesisLines.length) {
            intro.fromTo(thesisLines, { yPercent: 112, autoAlpha: 0 }, {
              yPercent: 0, autoAlpha: 1, duration: .50 * tempo, stagger: .07 * tempo, ease: 'power3.out',
            }, .14 * tempo);
            intro.to(thesisLines, {
              yPercent: -112, autoAlpha: 0, duration: .32 * tempo, stagger: .04 * tempo, ease: 'power2.in',
            }, .68 * tempo);
          }

          intro.set(floatMark, { zIndex: 9 }, .74 * tempo);
          intro.to(floatMark, {
            x: dockX,
            y: dockY,
            scale: dockScale,
            color: '#F5F5F0',
            duration: .76 * tempo,
            ease: 'power4.inOut',
          }, .72 * tempo);
          intro.to(floatMark, {
            autoAlpha: 0,
            duration: .16 * tempo,
            ease: 'none',
          }, 1.44 * tempo);

          intro.call(() => {
            if (hero.dataset.atlasStage === 'active') {
              hero.dataset.atlasStage = 'settling';
            }
          }, [], 1.24 * tempo);
        }

        if (surveyLine) {
          intro.fromTo(surveyLine, { scaleX: .18, transformOrigin: 'left center' }, {
            scaleX: 1, duration: .56 * tempo, ease: 'power3.out', clearProps: 'transform,transformOrigin',
          }, hasPrism ? 1.42 * tempo : 0);
        }

        const heroLead = hasPrism ? 1.46 * tempo : .04;
        if (kicker) {
          intro.fromTo(kicker, { y: 12, opacity: 0 }, {
            y: 0, opacity: 1, duration: .52 * tempo, ease: 'power3.out', clearProps: 'transform,opacity',
          }, heroLead);
        }
        intro.fromTo(ink[0], {
          y: desktop ? 18 : 10,
          autoAlpha: 0,
          clipPath: 'inset(-6% -6% 102% -6%)',
        }, {
          y: 0,
          autoAlpha: 1,
          clipPath: 'inset(-30% -6% -30% -6%)',
          duration: .62 * tempo,
          clearProps: 'transform,opacity,visibility,clipPath',
        }, heroLead + .04 * tempo);
        intro.fromTo(ink[1], {
          y: desktop ? 22 : 12,
          autoAlpha: 0,
          clipPath: 'inset(-6% -6% 102% -6%)',
        }, {
          y: 0,
          autoAlpha: 1,
          clipPath: 'inset(-23% -6% -32% -6%)',
          duration: .66 * tempo,
          clearProps: 'transform,opacity,visibility,clipPath',
        }, heroLead + .12 * tempo);

        const secondaryBlocks = [arrivalIndex, metaBar].filter((el): el is HTMLElement => Boolean(el));
        if (secondaryBlocks.length) {
          intro.fromTo(secondaryBlocks, { y: 14, opacity: 0 }, {
            y: 0, opacity: 1, duration: .54 * tempo, stagger: .07 * tempo, clearProps: 'transform,opacity',
          }, heroLead + .18 * tempo);
        }
      });

      const remainingMs = Math.max(0, motion.cinematic.maxIntroDelayMs - performance.now());
      if (remainingMs <= 0) {
        delete document.documentElement.dataset.atlasOpening;
      } else {
        bailTimer = window.setTimeout(() => {
          if (!introduced.current && document.documentElement.dataset.atlasOpening === 'pending') {
            delete document.documentElement.dataset.atlasOpening;
          }
        }, remainingMs);
      }

      const onPhotoReady = () => {
        window.clearTimeout(bailTimer);
        if (disposed) return;
        if (performance.now() > motion.cinematic.maxIntroDelayMs) {
          delete document.documentElement.dataset.atlasOpening;
          return;
        }
        const fontBudget = Math.min(280, Math.max(0, motion.cinematic.maxIntroDelayMs - performance.now()));
        const start = () => {
          if (!disposed) open();
        };
        if (!document.fonts || document.fonts.status === 'loaded' || fontBudget <= 16) {
          start();
        } else {
          let started = false;
          const go = () => {
            if (started) return;
            started = true;
            window.clearTimeout(fontsTimer);
            start();
          };
          fontsTimer = window.setTimeout(go, fontBudget);
          document.fonts.ready.then(go, go);
        }
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') finish();
      };
      const onFocusIn = (event: FocusEvent) => {
        const target = event.target as Node | null;
        if (skipBtn && target && skipBtn.contains(target)) return;
        if (hero.contains(target) || nav?.contains(target)) finish();
      };
      if (image.complete && image.naturalWidth) onPhotoReady();
      else image.addEventListener('load', onPhotoReady, { once: true });
      skipBtn?.addEventListener('click', finish);
      document.addEventListener('focusin', onFocusIn);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('pagehide', finish);
      window.addEventListener('scroll', finish, { passive: true, once: true });
      window.addEventListener('wheel', finish, { passive: true, once: true });
      window.addEventListener('touchmove', finish, { passive: true, once: true });

      // Lenis normally drives ScrollTrigger through its scroll event. When the
      // hero has been completely left and the user reverses native wheel input,
      // the first re-entry frame can otherwise arrive before Lenis emits a
      // settled scroll event. Keep one lightweight native-scroll sync pending
      // per frame so the scrubbed camera is evaluated against the current
      // scroll position instead of holding its last offscreen transform.
      let syncFrame = 0;
      const syncDepthToScroll = () => {
        if (syncFrame) return;
        syncFrame = requestAnimationFrame(() => {
          syncFrame = 0;
          ScrollTrigger.update();
        });
      };
      window.addEventListener('scroll', syncDepthToScroll, { passive: true });
      window.addEventListener('wheel', syncDepthToScroll, { passive: true });

      // The camera approaches the shoreline as the second headline line moves inward.
      // The copy, chapter links and source credit keep their original layout boxes.
      const cue = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          id: 'home-hero-depth', trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
          invalidateOnRefresh: true,
        },
      });
      cue.fromTo(desktop ? depth : handheld, {
        // Keep camera distance fixed. Interpolating it from zero along with z
        // keeps z / perspective nonzero until progress reaches exactly zero.
        xPercent: 0, yPercent: 0, z: 0, scale: 1.02, transformPerspective: 1250,
      }, {
        xPercent: desktop ? -1.7 : -.6, yPercent: desktop ? -1.4 : -.9,
        transformPerspective: 1250, z: desktop ? 32 : 12, scale: desktop ? 1.078 : 1.048, duration: 1,
      }, 0);
      cue.fromTo(lines[0], { y: 0, scale: 1 }, {
        y: desktop ? -14 : -6, scale: desktop ? .96 : .984, duration: 1,
      }, 0);
      cue.fromTo(lines[1], { x: 0, y: 0, scale: 1 }, {
        x: desktop ? 44 : 10, y: desktop ? -7 : -3, scale: desktop ? .955 : .98, duration: 1,
      }, 0);

      const debugEnabled = new URLSearchParams(location.search).has('heroDebug');
      if (debugEnabled) {
        const events: Array<Record<string, unknown>> = [];
        const record = (type: string) => events.push({ type, time: performance.now(), y: scrollY, progress: cue.scrollTrigger?.progress, active: cue.scrollTrigger?.isActive, depth: getComputedStyle(depth).transform, entry: getComputedStyle(entry).transform, image: getComputedStyle(image).transform });
        const trigger = cue.scrollTrigger;
        cue.eventCallback('onUpdate', () => { record('gsap-update'); });
        const observer = new MutationObserver(mutations => {
          if (mutations.some(mutation => mutation.attributeName === 'style')) record('style-mutation');
        });
        observer.observe(depth, { attributes: true, attributeFilter: ['style'] });
        observer.observe(entry, { attributes: true, attributeFilter: ['style'] });
        window.__dzongaHeroDebug = { events, trigger, depth, entry, image, observer };
        record('mounted');
      }

      return () => {
        disposed = true;
        window.clearTimeout(bailTimer);
        window.clearTimeout(fontsTimer);
        cancelAnimationFrame(syncFrame);
        cleanupStage();
        image.removeEventListener('load', onPhotoReady);
        skipBtn?.removeEventListener('click', finish);
        document.removeEventListener('focusin', onFocusIn);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('pagehide', finish);
        window.removeEventListener('scroll', finish);
        window.removeEventListener('wheel', finish);
        window.removeEventListener('touchmove', finish);
        window.removeEventListener('scroll', syncDepthToScroll);
        window.removeEventListener('wheel', syncDepthToScroll);
        window.__dzongaHeroDebug?.observer?.disconnect();
        delete window.__dzongaHeroDebug;
      };
    });

  }, [enabled, ref]);
}

export function useEditorialEntrance(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  const entered = useRef(false);
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const title = section.querySelector<HTMLElement>('.idea-headline');
    const frame = section.querySelector<HTMLElement>('.idea-image-wrapper');
    const layer = frame?.querySelector<HTMLElement>('.idea-depth-layer');
    if (!title || !frame || !layer) return;
    const settings = motion.editorial.chapter;
    return bindScene(section, desktop => {
      approachPlate(frame, layer, desktop, 'home-monograph-depth');
      if (entered.current) return;
      const chapter = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onStart: () => { entered.current = true; },
        scrollTrigger: {
          id: 'home-monograph', trigger: desktop ? title : frame, start: settings.start, once: true,
        },
      });
      if (desktop) {
        const lines = title.querySelectorAll<HTMLElement>('h2, .idea-subhead');
        lines.forEach((line, index) => revealHeadline(chapter, line, settings.distance, .62, index * .115));
      }
      const duration = desktop ? settings.duration : settings.mobileDuration;
      revealPhotograph(chapter, frame, settings.aperture, duration, desktop ? .19 : 0);
    });

  }, [enabled, ref]);
}

export function useGsapSection(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    let scope: gsap.Context | undefined;
    let cancelled = false;
    let timer = 0;
    let observer: IntersectionObserver | undefined;

    const arm = () => {
      if (cancelled || scope || !section.isConnected) return;
      observer?.disconnect();
      observer = undefined;
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
      }
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.92) return;
      scope = gsap.context(() => {
        gsap.fromTo(section, { opacity: 0.01, y: motion.editorial.distance }, {
          opacity: 1,
          y: 0,
          duration: motion.editorial.duration,
          ease: motion.editorial.ease,
          scrollTrigger: { trigger: section, start: 'top 92%', once: true },
        });
      }, section);
    };

    const frame = requestAnimationFrame(() => {
      if (cancelled || !section.isConnected) return;
      const top = section.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.92) return;
      if (top <= window.innerHeight * 1.45) {
        arm();
        return;
      }
      // Keep far-offscreen sections out of arrival frame 1; arm before viewport approach or idle.
      if (typeof IntersectionObserver !== 'undefined') {
        observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) arm();
        }, { rootMargin: '360px 0px' });
        observer.observe(section);
      }
      timer = window.setTimeout(arm, 220);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      if (timer) window.clearTimeout(timer);
      scope?.revert();
    };
  }, [enabled, ref]);
}

export function useDispatchScene(ref: RefObject<HTMLElement | null>) {
  const enabled = useMotionEnabled();
  useLayoutEffect(() => {
    const section = ref.current;
    if (!enabled || !section) return;
    const frame = section.querySelector<HTMLElement>('.place-card-lead .place-image');
    const layer = frame?.querySelector<HTMLElement>('.dispatch-depth-layer');
    const title = section.querySelector<HTMLElement>('.explore-lead-row h2');
    if (!frame || !layer || !title) return;
    return bindScene(section, desktop => {
      approachPlate(frame, layer, desktop, 'home-dispatch-depth');
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { id: 'home-dispatch-entry', trigger: title, start: 'top 87%', once: true },
      });
      timeline.fromTo(title, {
        x: desktop ? -14 : -6, clipPath: 'inset(-24% 7% -24% -5%)',
      }, {
        x: 0, clipPath: 'inset(-24% -5% -24% -5%)', duration: desktop ? .62 : .39,
        immediateRender: false, clearProps: 'transform,clipPath',
      });
    });
  }, [enabled, ref]);
}
