# DZÖNGA Motion Specification

**Single source of truth:** [`lib/motion.ts`](file:///C:/dev/DZONGA/lib/motion.ts)

---

## 1. Motion Tokens

All animation values are centralized as typed, immutable tokens in `lib/motion.ts`. No arbitrary magic numbers are permitted elsewhere in code.

| Token | Key | Value | Purpose |
|---|---|---|---|
| **Durations** | `durations.micro`<br>`durations.card`<br>`durations.hero` | `0.25s`<br>`0.6s`<br>`1.1s` | Micro-interactions (buttons, pills, hover shifts)<br>Card shifts, image reveals, section reveals<br>Hero zooms, intro sequence wipe |
| **Easings** | `easings.brand`<br>`easings.power2Out`<br>`easings.easeOut` | `[0.22, 1, 0.36, 1]`<br>`'power2.out'`<br>`'ease-out'` | Signature DZÖNGA cubic-bezier curve<br>GSAP section entrance decel<br>CSS standard entrance transition |
| **Rise** | `rise.distance`<br>`rise.distancePx` | `24`<br>`'24px'` | Distance for upward scroll entrances |
| **Stagger** | `stagger.micro`<br>`stagger.peak` | `0.3s`<br>`0.3s` | Step increment for sequential elements (`i * stagger.peak`) |

---

## 2. Permitted Animatable Properties

Per performance and frame-budget rules, **only GPU-composited properties** may animate:

- `transform` (`translate3d`, `translateX`, `translateY`, `scale`, `rotate`)
- `opacity`
- `clip-path`

> [!IMPORTANT]
> Never animate layout-triggering properties (`width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`). All hover offsets must use `transform: translateX(...)` or `transform: translateY(...)`.

---

## 3. Touch & Small-Screen Rules

On touch devices and screens under 640px:
- **No hover float / lifts**: All card hover lifts are strictly guarded by `@media (hover: hover) and (pointer: fine)` so mobile touch gestures never leave sticky hover states.
- **No scroll hijacking or pinning**: Mobile relies on native inertial touch momentum; no custom cursors, no cursor trailers, and no WebGL backgrounds.
- **Lenis configuration**: Single Lenis instance in `components/motion/MotionProvider.tsx` tied directly to the GSAP ticker.

---

## 4. Calm Reading Zones

Editorial dignity and clarity take absolute priority over visual spectacle. The following dense reading zones must remain calm:
- **Fact panels & accordions** (`.facts.verified-facts`, `.quick-facts`, `.practical-guide`)
- **Long-form editorial prose** (`.why.dark`, `.editorial`)
- **"The Idea" philosophy copy** (`.idea-copy`)
- **Traveller notes & stay/eat cards** (`.traveller-notes`, `.stay-eat`)

**Rules for calm zones:**
1. Single entrance reveal only via `<Reveal>` (`opacity: 0, y: 24` to `opacity: 1, y: 0` triggered at `top 85%`).
2. **Zero scroll-scrubbing**: Animations must not bind progress to scroll position.
3. **Zero continuous motion**: No persistent parallax, floating labels, or pulsing glows. Once revealed, elements stay completely static.

---

## 5. The `?motion=off` & Reduced-Motion Contract

DZÖNGA supports both OS-level accessibility preferences and explicit URL-driven motion disabling.

### 5.1 Contract Specification
1. **URL Flag**: When a visitor accesses `?motion=off`, the preference is saved:
   - `window.__motionOff = true`
   - `sessionStorage.setItem('motion', 'off')`
   - Reset via `?motion=on` (`sessionStorage.removeItem('motion')`).
2. **Static Fallback**:
   - `MotionProvider` suppresses Lenis smooth scroll and GSAP tickers entirely.
   - `MotionContext` yields `false`, skipping all `useGsapSection` tweens.
   - `document.documentElement.setAttribute('data-motion', 'off')` is applied.
   - CSS rules disable all transitions and `@keyframes` (`rise`, `peak`, `dzonga-intro-wipe`) with `!important`.
   - The homepage intro sequence detects `motion=off` and dismisses immediately (`setIntro(false)`).
3. **OS Reduced Motion**:
   - Handled symmetrically via `@media (prefers-reduced-motion: reduce)`.
   - Elements render at 100% opacity in their natural layout flow with zero animation.
