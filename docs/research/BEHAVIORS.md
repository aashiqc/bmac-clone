# Buy Me a Coffee — Interaction Bible

Captured from live site. Static clone: visual match + animations. Out of scope: real auth, creators API, forms, real payments.

## Global

- **Scroll library:** none — native browser scroll. No smooth-scroll polyfill.
- **Fonts:** Proprietary "Circular XX" (Bold/Regular/Book/Medium) — we substitute with Geist (already scaffolded) for the clone. Fallback `ui-sans-serif, system-ui, sans-serif`.
- **Page background:** solid `#FAF8F0` (floral white) across the whole body.

## Header

- Position: `fixed` at top, full-width white bar, height 76px, z-100.
- Content row: logo centered horizontally (wordmark SVG), nav links on the left (FAQ, Wall of ❤, Resources ▾), on the right a pill search input + "Log in" text link + yellow "Sign up" pill.
- **Interaction model: static.** The header does NOT resize or change state on scroll. No sticky/floating transform. Pixel-stable from y=0 to bottom.
- Resources dropdown shows `Help Center`, `iOS`, `Android` (hidden until click). Clone: render as a hover dropdown using shadcn/ui Popover.

## Hero

- **Interaction model:** On page load, the `.animate` class is added to each `.creator-card`, fading them in and applying a tiny drift-into-place transform. Initial opacity:0, then opacity:1 with a slight upward translate (visible via the keyframe). We replicate with a CSS keyframe `float-in` on mount.
- Hero CTA "Start my page" button: yellow (#FFDD00) rounded-full pill, bold text. Hover darkens slightly (standard btn-yellow treatment). No complex animation.
- 5 green stars + "Loved by 2,000,000+ creators" line — static.

## Section card fade-in

- Every `<div.container>` starts with class `opacity-0` and also every `.animated-content` child starts with class `opacity-0`. An IntersectionObserver adds `animated-in` (or similar) which runs a fade + rise transition via `transition: opacity,transform .6s ease-out`.
- **Implementation for clone:** Use a custom `useInView` hook (IntersectionObserver, `rootMargin: "0px 0px -10% 0px"`, `threshold: 0.15`) that flips a `data-visible="true"` on entry. The css keyframe fades opacity 0→1 and translateY(24px→0) over 700ms.

## Per-card visuals

### Support (#2)
Static mock-up: a phone-mockup-style mid-canvas composition showing creator profile + "Buy Juliet a coffee ☕", quantity pills (1, 3, 5, custom), a note input, and a "Recent Supporters" strip listing 4-5 tip messages. Pure static HTML — no interactivity in the clone.

### Memberships (#3)
Three pricing tiles shown inline (Basic $5, Pro $15, Advanced $25) with a benefits list each. Counter stats "286 Members / $1,500 Earned this month". Uses banner images `membership_banner_{1,2,3}.png`. Static.

### Shop (#4)
Mobile-frame mockup (uses `shops_mobile_v8.png` image). No interactivity. Left side shows heading + subhead, right side shows phone screenshot.

### Posts, audio & email (#5)
Left: heading + body. Right: mockup composite using `posts_v8.png` + `posts_mobile_v8.png`. Static.

### Designed for creators (#6)
4-item grid of statements. Text-only, each item is an h3 with bolded key phrase. No images. No interactivity.

### Earn 20% more (#7)
Big headline with inline `<br>` + dark + grey span. Below: 3-column grid of 5 feature items (title + body). Text only. Mobile stacks to 1-column.

### Footer (#8)
Copyright row, multiple nav link rows, apps row, resources row, links to comparisons pages. Static.

## Responsive shifts

- `lg` (1024px) breakpoint: floating creator cards hide; nav collapses to hamburger.
- `md` (768px) breakpoint: section cards drop to `w-11/12`, padding reduces to px-48.
- `xs` breakpoint (~640px): hero heading shrinks from 96px→56px; section headings from 64px→36px.

## Hover states

- Yellow CTA: slight brightness-90 on hover (standard button treatment).
- Nav links: underline or color-darken on hover (inspect showed `transition-all ease-out duration-200`).
- Creator cards: visible subtle lift on hover (transition 200ms, unchanged otherwise — defer to `hover:-translate-y-1`).

## Out-of-scope for the clone

- Real search, real auth, real internationalization, real creator pages (links can go to `#`).
