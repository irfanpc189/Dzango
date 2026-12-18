'use client';

import { useEffect, useRef, useState } from 'react';
import { getImage } from '../../data/images';

type Mode = 'a' | 'b' | 'c';

const modes: Record<Mode, { title: string; description: string }> = {
  a: { title: 'A — GSAP + Lenis', description: 'Current production architecture: ScrollTrigger scrub with the site motion pipeline.' },
  b: { title: 'B — Direct scroll link', description: 'One native scroll-progress source writes one transform owner per frame.' },
  c: { title: 'C — CSS scroll-driven', description: 'Native scroll-timeline where supported, with a direct-scroll fallback.' },
};

export default function HeroMotionLab() {
  const image = getImage('ladakh-pangong-tso-ladakh');
  const [mode, setMode] = useState<Mode>('a');
  const [diag, setDiag] = useState({ y: 0, progress: 0, scale: 1.02, frame: 0 });
  const sceneRef = useRef<HTMLDivElement>(null);
  const lastFrame = useRef(0);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    let raf = 0;
    lastFrame.current = performance.now();
    const render = () => {
      raf = 0;
      const rect = scene.getBoundingClientRect();
      const range = Math.max(1, scene.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / range));
      const scale = 1.02 + progress * 0.058;
      if (mode === 'b' || (mode === 'c' && !CSS.supports('animation-timeline: scroll()'))) {
        scene.style.setProperty('--lab-progress', progress.toFixed(5));
        scene.style.setProperty('--lab-scale', scale.toFixed(5));
      }
      const now = performance.now();
      const transform = getComputedStyle(scene.querySelector('.lab-photo') as HTMLElement).transform;
      const actualScale = transform !== 'none' ? Number(new DOMMatrixReadOnly(transform).a.toFixed(5)) : scale;
      setDiag({ y: Math.round(window.scrollY), progress, scale: actualScale, frame: Math.round(now - lastFrame.current) });
      lastFrame.current = now;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    render();
    let disposed = false;
    let killGsap: (() => void) | undefined;
    if (mode === 'a') {
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
        if (disposed || !scene.isConnected) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const tween = gsap.fromTo(scene.querySelector('.lab-photo'), { scale: 1.02 }, {
          scale: 1.078, ease: 'none', scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        });
        killGsap = () => { tween.scrollTrigger?.kill(); tween.kill(); };
      });
    }
    return () => { disposed = true; window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); killGsap?.(); };
  }, [mode]);

  return (
    <main className="lab-page">
      <header className="lab-controls" aria-label="Hero motion comparison controls">
        <div><span className="lab-eyebrow">DZÖNGA / Phase 8D.2R</span><h1>Hero motion lab</h1></div>
        <nav className="lab-tabs" aria-label="Implementation comparison">
          {(Object.keys(modes) as Mode[]).map((key) => <button key={key} type="button" aria-pressed={mode === key} onClick={() => { setMode(key); window.scrollTo({ top: 0, behavior: 'instant' }); }}>{modes[key].title}</button>)}
        </nav>
        <p>{modes[mode].description} This isolated route does not alter the production homepage.</p>
      </header>

      <section ref={sceneRef} className={`lab-scene lab-mode-${mode}`} aria-label={`${modes[mode].title} demonstration`}>
        <div className="lab-sticky">
          <div className="lab-photo"><img src={image.file} alt={image.alt} /></div>
          <div className="lab-copy"><span>33°45&apos;N 78°40&apos;E · Pangong Tso, Ladakh</span><h2>Five treasures.<br /><em>Infinite India.</em></h2><p>Scroll completely beyond the hero, then return through the monograph. Try fast reversals and trackpad gestures.</p></div>
          <div className="lab-diagnostic" aria-live="off"><b>{modes[mode].title}</b><span>scrollY {diag.y}px</span><span>progress {(diag.progress * 100).toFixed(1)}%</span><span>scale {diag.scale.toFixed(4)}</span><span>frame {diag.frame}ms</span></div>
        </div>
      </section>
      <section className="lab-monograph"><span>MONOGRAPH / RETURN PATH</span><h2>The photograph stays in conversation with the page.</h2><p>Continue below the pinned scene, reverse direction, and compare how each implementation responds at the same scroll positions. The image, typography, composition and zoom endpoints are identical in every mode.</p><div className="lab-rule" /><p>End of isolated demonstration.</p></section>
      <style jsx>{`
        .lab-page { background:#FAF7F0; color:#181B1A; min-height:100vh; font-family:var(--font-sans),Arial,sans-serif; }
        .lab-controls { padding:28px clamp(20px,5vw,72px); display:grid; grid-template-columns:1fr auto; gap:18px 32px; border-bottom:1px solid #181b1a2b; }
        .lab-eyebrow,.lab-monograph>span { color:#244F3B; font-size:11px; letter-spacing:.12em; text-transform:uppercase; }
        h1 { margin:8px 0 0; font-size:clamp(30px,5vw,64px); line-height:.95; letter-spacing:-.04em; } .lab-controls p { grid-column:1/-1; max-width:60ch; margin:0; color:#545049; }
        .lab-tabs { display:flex; align-items:end; gap:8px; flex-wrap:wrap; } .lab-tabs button { padding:10px 12px; border:1px solid #181b1a55; border-radius:999px; } .lab-tabs button[aria-pressed=true] { background:#244F3B; color:#F5EFE4; }
        .lab-scene { height:210vh; --lab-progress:0; --lab-scale:1.02; } .lab-sticky { position:sticky; top:0; height:100vh; overflow:hidden; background:#181B1A; color:#F5EFE4; }
        .lab-photo { position:absolute; inset:-4%; transform:scale(var(--lab-scale)); transform-origin:61% 57%; will-change:transform; } .lab-photo img { width:100%; height:100%; object-fit:cover; display:block; } .lab-photo:after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,#181b1a9e 0%,#181b1a2b 58%,transparent 100%); }
        .lab-copy { position:absolute; inset:auto clamp(24px,8vw,120px) clamp(44px,9vh,110px); max-width:680px; } .lab-copy span { font-size:11px; letter-spacing:.12em; text-transform:uppercase; } .lab-copy h2 { font-size:clamp(50px,8vw,120px); line-height:.9; letter-spacing:-.055em; margin:18px 0 26px; } .lab-copy em { color:#F5EFE4; } .lab-copy p { max-width:42ch; color:#F5EFE4cc; }
        .lab-diagnostic { position:absolute; top:24px; right:24px; display:grid; gap:4px; padding:12px 14px; border:1px solid #f5efe455; background:#181b1acc; font:12px ui-monospace,monospace; } .lab-diagnostic b { color:#C9922B; margin-bottom:4px; }
        .lab-mode-c .lab-photo { animation: lab-c-scale linear both; animation-timeline:scroll(root block); animation-range:0 210vh; } @keyframes lab-c-scale { from{transform:scale(1.02)} to{transform:scale(1.078)} }
        @supports not (animation-timeline: scroll()) { .lab-mode-c .lab-photo { animation:none; } }
        .lab-monograph { min-height:90vh; padding:clamp(72px,12vw,180px) clamp(24px,10vw,160px); max-width:1000px; } .lab-monograph h2 { max-width:14ch; font-size:clamp(42px,7vw,92px); line-height:.92; letter-spacing:-.05em; margin:22px 0; } .lab-monograph p { max-width:52ch; color:#545049; font-size:18px; } .lab-rule { height:1px; background:#181b1a44; margin:72px 0 28px; }
        @media (max-width:700px) { .lab-controls { grid-template-columns:1fr; } .lab-tabs { align-items:start; } .lab-tabs button { flex:1; font-size:12px; } .lab-copy { inset-inline:20px; bottom:32px; } .lab-copy h2 { font-size:clamp(48px,14vw,72px); } .lab-diagnostic { top:14px; right:14px; font-size:10px; } }
        @media (prefers-reduced-motion:reduce) { .lab-photo { transform:scale(1.02)!important; animation:none!important; } .lab-tabs button { scroll-behavior:auto; } }
      `}</style>
    </main>
  );
}
