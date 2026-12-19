# DZÖNGA — Motion & Animation Audit (Phase 0)

**Date:** 2026-11-24  
**Audit Scope:** Full codebase audit of motion, transitions, GSAP, Lenis, and reduced-motion handling.  
**Audited Location:** `C:\dev\DZONGA`

---

## 1. Inventory of Motion & Animations

### 1.1 Third-Party Animation Libraries
| Library | Status | Details |
|---|---|---|
| **GSAP** (`gsap` v3.13.0) | **Active** | Core library registered with `ScrollTrigger`. Managed in `components/motion/MotionProvider.tsx`. |
| **Lenis** (`lenis` v1.3.4) | **Active** | Smooth scroll provider. Exactly 1 instance driven by GSAP ticker. |
| **Framer Motion** | **None** | Not installed, 0 imports across codebase. |
| **Lottie** | **None** | Not installed, 0 imports across codebase. |

---

### 1.2 GSAP & ScrollTrigger Setup
- **Plugin Registration**: `gsap.registerPlugin(ScrollTrigger)` in `components/motion/MotionProvider.tsx`.
- **Ticker Integration**:
  - `const lenis = new Lenis({ autoRaf: false });`
  - `gsap.ticker.add(tick)` where `tick = (time: number) => lenis.raf(time * 1000)`
  - `gsap.ticker.lagSmoothing(0)`
  - `lenis.on('scroll', onScroll)` calls `ScrollTrigger.update()`
- **Global Handle**: Exposed via `window.__lenis` with TypeScript declaration in `Window` interface.
- **Teardown**: Properly unbinds ticker listener, clears `window.__lenis`, and invokes `lenis.destroy()` on unmount.
- **Tween Primitives (`useGsapSection`)**:
  - Scoped via `gsap.context()` to section `ref`.
  - Conditioned on `gsap.matchMedia()` query: `(prefers-reduced-motion: no-preference)`.
  - Tween definition:
    ```ts
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      }
    );
    ```

---

### 1.3 `Reveal` Primitive Usages
The `Reveal` component (`components/destination/Primitives.tsx`) wraps its target section in a `<section ref={ref} className={className}>` and applies `useGsapSection(ref)`:

1. **`components/home/IdeaSection.tsx`**:
   - `<Reveal className="idea-chapter">`
2. **`components/destination/DestinationPage.tsx`**:
   - `<Reveal className="facts quick-facts">`
   - `<Reveal className="facts verified-facts">`
   - `<Reveal className="why dark">`
   - `<Reveal className="guide">`
   - `<Reveal className="things">`
   - `<Reveal className="destination-gallery">`
   - `<Reveal className="nearby-places">`

*(Note: `SplitHeading` in `components/destination/Primitives.tsx` currently renders as a passthrough fragment `<>{children}</>` with no split-text animation).*

---

### 1.4 Homepage Intro Sequence (`app/page.tsx`)
- Driven by React state `intro` and `useEffect`.
- Checks `sessionStorage.getItem('dzonga-intro-seen')` and `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
- If reduced motion is requested or already seen, intro is skipped immediately (`setIntro(false)`).
- Otherwise, auto-dismisses after a 6,500ms timeout (`window.setTimeout`).
- Includes an accessible "Skip intro" button that updates `sessionStorage` and focuses `#top`.

---

### 1.5 CSS Keyframes (`@keyframes`)
| Keyframe Name | File | Description | Target Selector |
|---|---|---|---|
| `rise` | `app/globals.css:788` | `from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; }` | `.intro-copy` (`1s ease-out`) |
| `peak` | `app/globals.css:792` | `from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: none; }` | `.peaks i` (`1s ease-out both`) with staggered delays |
| `dzonga-intro-wipe` | `app/globals.css:796`<br>`app/intro-transition.css:11` | `0% { clip-path: inset(0 0 0 0); opacity: 1; }`<br>`65% { clip-path: inset(0 52% 0 0); opacity: 1; }`<br>`100% { clip-path: inset(0 100% 0 0); opacity: 0; visibility: hidden; pointer-events: none; }` | `.intro` (`1.2s 5.2s cubic-bezier(.22, 1, .36, 1) forwards`) |

---

### 1.6 CSS Transitions
| Selector | File | Property / Values | Trigger |
|---|---|---|---|
| `.nav-right a` | `app/globals.css:97` | `transition: color .2s ease;` | `:hover` |
| `.hero-image img` | `app/globals.css:144` | `transition: transform 1.2s cubic-bezier(.22,1,.36,1);`<br>(scale 1.02 to 1.05) | `.hero:hover` |
| `.circle-link` | `app/globals.css:203` | `transition: border-color .3s, transform .3s;`<br>(scale 1.05) | `:hover` |
| `.idea-cta` | `app/globals.css:329` | `transition: color .2s, border-color .2s;` | `:hover` |
| `.idea-image-wrapper img` | `app/globals.css:353` | `transition: transform 0.8s cubic-bezier(.22, 1, .36, 1);`<br>(scale 1.03) | `.idea-image:hover` |
| `.idea-pill` | `app/globals.css:393` | `transition: background .25s, color .25s, border-color .25s, transform .2s;` | `:hover` |
| `.section-top a` | `app/globals.css:441` | `transition: color .2s ease;` | `:hover` |
| `.place-card` | `app/globals.css:463` | `transition: transform .7s cubic-bezier(.22,1,.36,1);`<br>(`translateY(-12px) rotate(0deg)`) | `:hover` |
| `.place-image img` | `app/globals.css:480` | `transition: transform .8s cubic-bezier(.22,1,.36,1), filter .5s ease;`<br>(`scale(1.03)`, `saturate(1.08) brightness(1.02)`) | `.place-card:hover` |
| `.treasure-list a` | `app/globals.css:562` | `transition: padding-left .3s ease, color .25s ease;`<br>(`padding-left: 14px;`) | `:hover, :focus-visible` |
| `.destination-cover` | `app/destination-template.css:9` | `transition: transform 0.8s cubic-bezier(.22,1,.36,1), filter 0.4s ease;` | Dynamic / hover |
| `.explore-layout button, .explore-empty button` | `app/explore.css:76` | `transition: background .2s;` | `:hover` |
| `.explore-card` | `app/explore.css:106` | `transition: transform .3s ease;`<br>(`translateY(-4px)`) | `:hover` |
| `.explore-image img` | `app/explore.css:123` | `transition: transform .6s ease;`<br>(`scale(1.04)`) | `.explore-card:hover` |
| `.state-grid article` | `app/states.css:40` | `transition: transform .2s ease;`<br>(`translateY(-2px)`) | `:hover` |
| `.states-index a` | `app/states.css:67` | `transition: border-color .2s, color .2s;` | `:hover, :focus-visible` |

---

## 2. Current Motion Tokens

### 2.1 Durations
- **Short / Micro-interactions**: `0.2s`, `0.25s`, `0.3s` (buttons, links, pills, hover translations)
- **Medium / Card Shifts**: `0.6s`, `0.7s`, `0.8s` (place cards, image zooms, section entrances)
- **Long / Choreographed**: `1.0s` (intro text rise), `1.2s` (hero scale, intro wipe)
- **Sequence Timeout**: `6.5s` (intro auto-dismiss timer in JS)

### 2.2 Easings
- **Standard Soft**: `ease`
- **Entrance**: `ease-out`, `power2.out` (GSAP)
- **Custom Brand Curve**: `cubic-bezier(.22, 1, .36, 1)` (used consistently across hero zooms, place card lifts, idea images, and the intro wipe)

### 2.3 Stagger Values
- **Intro Peaks (`.peaks i`)**:
  - Base delay: `0.5s`
  - Step increment: `0.3s`
  - Delays: `0.5s` (Places), `0.8s` (Culture), `1.1s` (Food), `1.4s` (Nature), `1.7s` (Stories)
- **GSAP Section Reveal**:
  - No element-level stagger currently implemented; entire `<section>` fades & rises as a single unit.

### 2.4 Rise Distances
- **GSAP Reveal (`useGsapSection`)**: `y: 24` (24px rise)
- **Intro Title (`rise`)**: `translateY(20px)` (20px rise)
- **Intro Peaks (`peak`)**: `translateY(30px)` (30px rise)
- **Homepage Place Cards (`.place-card:hover`)**: `translateY(-12px)`
- **Explore Cards (`.explore-card:hover`)**: `translateY(-4px)`
- **State Destination Cards (`.state-grid article:hover`)**: `translateY(-2px)`

---

## 3. Reduced-Motion Handling

### 3.1 Where Reduced-Motion is Handled
1. **`MotionProvider.tsx`**:
   - Initial check: `window.matchMedia('(prefers-reduced-motion: reduce)').matches`.
   - If active: Lenis smooth scrolling is completely omitted (`return;`), and `MotionContext` yields `false`.
2. **`useGsapSection`**:
   - Uses `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', ...)`.
   - GSAP `fromTo` scroll animations are suppressed when reduced motion is preferred.
3. **`app/page.tsx`**:
   - Checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches` on mount and skips the 6.5s intro animation immediately.
4. **`app/globals.css` (`@media (prefers-reduced-motion: reduce)`)**:
   - `.intro { animation: none; }`
   - `.intro-copy, .peaks i { animation: none; }`
   - `.hero-image, .hero-image img, .place-card, .place-image, .place-image img, .treasure-list a { transition: none; transform: none; }`
5. **`app/intro-transition.css`**:
   - `.intro { animation: none; }`

### 3.2 Where Reduced-Motion Handling is Missing (Gaps)
1. **Explore Cards (`app/explore.css`)**:
   - `.explore-card` (`translateY(-4px)`) and `.explore-image img` (`scale(1.04)`) lack a `@media (prefers-reduced-motion: reduce)` rule.
2. **State Cards (`app/states.css`)**:
   - `.state-grid article` (`translateY(-2px)`) lacks a reduced-motion rule.
3. **Destination Hero Image (`app/destination-template.css`)**:
   - `.destination-cover` (`transition: transform 0.8s...`) lacks a reduced-motion rule.
4. **Interactive Accents (`app/globals.css`)**:
   - `.circle-link` (`transform: scale(1.05)`) and `.idea-pill` (`transform: ...`) are not cleared under reduced motion.
5. **Dynamic Preference Changes**:
   - `MotionProvider` checks `matches` once on mount but does not attach a listener to `matchMedia('...').addEventListener('change', ...)` to handle on-the-fly OS preference changes.

---

## 4. Layout-Triggering Animations

Per performance best practices, animations and transitions should be restricted to compositor properties (`transform`, `opacity`, `clip-path`).

### 4.1 Identified Layout Trigger Violations
- **`app/globals.css:562-566` (`.treasure-list a`)**:
  ```css
  .treasure-list a {
    transition: padding-left .3s ease, color .25s ease;
  }
  .treasure-list a:hover, .treasure-list a:focus-visible {
    padding-left: 14px;
  }
  ```
  - **Issue**: Animating `padding-left` triggers a layout reflow (recalculating geometry and neighbor offsets).
  - **Recommended Phase 1 Solution**: Replace with `transform: translateX(14px)`.

### 4.2 Repaint Properties (Acceptable / Low Cost)
- Border color and color transitions (`.circle-link`, `.idea-cta`, `.idea-pill`, `.states-index a`): Trigger repaint rather than full reflow.
- Filter transition (`.place-image img:hover` with `filter: saturate(...)`): Composited in modern browsers, acceptable for micro-interactions.

---

## 5. Touch / Small-Screen Guards

### 5.1 Present Guards
- **`app/globals.css` (`@media (max-width: 767px)`)**:
  - Replaces 3D perspective grid on `.cards` (`grid-template-columns: 1.12fr .88fr 1.12fr`) with a horizontal swipe container (`display: flex; overflow: auto;`).
  - Resets rotation on cards (`transform: none`).

### 5.2 Missing Guards
1. **Lenis on Touch / Mobile**:
   - `MotionProvider` instantiates Lenis without checking for touch capabilities (`(pointer: coarse)`) or viewport width (`< 640px`). Touch devices benefit from native inertial touch scrolling; running Lenis on touch can cause gesture contention or rubber-banding friction unless specifically tuned.
2. **GSAP ScrollTrigger on Mobile**:
   - `useGsapSection` does not filter out small screens or touch devices. The 24px `y` rise fires on mobile devices.
3. **Hover Pseudo-Classes on Touch Devices**:
   - Card lift transitions (`.place-card:hover`, `.explore-card:hover`, `.state-grid article:hover`, `.idea-image:hover img`) are defined without `@media (hover: hover) and (pointer: fine)`. On mobile touch screens, tapping cards causes sticky hover styles to remain applied until tapping elsewhere.

---

## 6. Lenis Instance Count & Configuration

- **Instance Count**: Exactly **1** instance across the application.
- **Provider Location**: `components/motion/MotionProvider.tsx`, rendered inside `app/layout.tsx`.
- **Ticker Configuration**:
  - `autoRaf: false` (strictly driven by GSAP ticker, no competing requestAnimationFrame loops).
  - Ticker link: `gsap.ticker.add((time) => lenis.raf(time * 1000))`.
  - `gsap.ticker.lagSmoothing(0)` configured.
- **Modal Interlocking**:
  - In `components/destination/DestinationPage.tsx`, the image lightbox modal properly locks smooth scroll via `window.__lenis?.stop()` and restores it via `window.__lenis?.start()` upon dismissal.

---

## 7. Reading Zones (Calm Zones)

To maintain editorial dignity and ease of reading, the following dense information zones should be preserved as calm reading areas:

1. **Verified Fact Cards & Accordions (`.facts.verified-facts`, `.quick-facts`, `.guide`)**:
   - Contain transport instructions, dates, airport names, and expandable source links (`<details><summary>Sources</summary>`).
   - Must remain stationary once in viewport; no scroll-scrubbed motion or persistent hovering animations.
2. **Long-Form Editorial Narratives (`.why.dark`)**:
   - Continuous prose describing destination character.
   - Must not use word-by-word splitting, parallax, or aggressive staggers.
3. **"Things to Do" Lists (`.things`) & Nearby Guides (`.nearby-places`)**:
   - Multi-paragraph guide text.
   - Entrance reveal of the block is acceptable; individual text elements must remain stable while reading.
4. **"The Idea" Chapter Copy (`.idea-copy`)**:
   - Core philosophy copy explaining the project atlas model.
5. **State Intro & Index Sections (`.state-hero p`, `.states-index`)**:
   - Informational headers and content-coming-soon text.

---

## Summary of Findings & Next Phase Recommendations

| Category | Finding | Recommendation for Phase 1 |
|---|---|---|
| **Layout Trigger** | `padding-left` transition on `.treasure-list a` | Change to `transform: translateX(...)` |
| **Hover Sticky States** | Card hover transforms trigger on touch | Wrap card hovers in `@media (hover: hover)` |
| **Touch Guards** | Lenis and GSAP run without touch guards | Evaluate adding touch / mobile bypass for Lenis |
| **Reduced Motion Gaps** | Explore, State, and Destination template hover transitions lack reduced-motion overrides | Add unified `@media (prefers-reduced-motion: reduce)` block in stylesheets |
| **Lenis Single Instance** | Exactly 1 instance verified | Maintain current architecture |
