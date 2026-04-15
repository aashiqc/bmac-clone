# Buy Me a Coffee — Page Topology

Target: https://buymeacoffee.com/ (homepage)
Captured: 2026-04-14 at 1440×900 desktop viewport
Page total height: ~5806px

Page is a single Nuxt-built scrollable page. Background `bg-floral-white` (#FAF8F0). Inside lives `.public-page-wrap`, which contains the hero plus all section "container" cards stacked vertically with 24px gaps. A fixed white nav bar overlays the top.

## Section order (top → bottom)

| # | Name             | Top (px) | Height | Notes                                                   |
|---|------------------|----------|--------|---------------------------------------------------------|
| 0 | Header / Nav     | 0        | 76     | `position: fixed`, full-width white bar, z-100          |
| 1 | Hero             | 172      | 507    | Centered headline + CTA, with 6 floating creator cards  |
| 2 | Support card     | 807      | 810    | White rounded-48 card                                   |
| 3 | Memberships card | 1649     | 834    | White rounded-48 card                                   |
| 4 | Shop card        | 2515     | 840    | White rounded-48 card                                   |
| 5 | Posts/audio card | 3387     | 809    | White rounded-48 card                                   |
| 6 | Designed for creators card | 4308 | 612 | White rounded-48 card, 4-up grid of statements      |
| 7 | Earn 20% more card | 4920   | 742    | White rounded-48 card, 5 stat features in 3-col grid    |
| 8 | Footer           | 5662     | 144    | Floral-white background, link rows + copyright          |

## Page-level layout invariants

- Outer wrap: `.bg-floral-white relative`, full width
- `.public-page-wrap`: `pt-172 xs:pt-100 overflow-hidden`, max content width 1128px
- All "card" sections share class `mx-auto container bg-white rounded-48 w-1128 lg:w-11/12 py-48 px-96 md:px-48 mb-24` (24px vertical gap between cards)
- Section text-align is centered for all card sections except c5 (Designed for creators) which is centered too
- Header sits in its own `position: fixed top-0 z-100` wrapper, height 76px

## Hero floating creator cards

Six absolutely-positioned `<a>.creator-card` elements live as siblings to the hero, three on the left, three on the right (each card is `192×172px`, white-tinted background `rgba(255,255,255,0.7)`, border-radius 16px, contains an image + title + supporters count). They are hidden at `lg:hidden` breakpoint (≥1024px shows them, smaller hides them — note the inversion seems to be inverted in their utility but visually they appear on desktop).

Card data (from live extraction):
| # | Image                          | Href                                  |
|---|--------------------------------|---------------------------------------|
| 1 | creator_tile_1.png             | /cara.app                             |
| 2 | creator_tile_2.png             | /kaleighcohen                         |
| 3 | creator_tile_3.png             | /teacherstefano                       |
| 4 | creator_tile_4.png             | /hazelidgal9                          |
| 5 | creator_tile_5.png             | (extract continues)                   |
| 6 | creator_tile_6_v1.png          | (extract continues)                   |

Cards 1-3 stack on the left at top-120/172/350, cards 4-6 on the right at top-150/200/320 with `right-32/right-18/right-...` offsets. Each card has a subtle drop shadow and slight rotation set in keyframes (visible inspection — inline `transform: none` initially, animation triggers on mount).

## Z-index layers

- z-100: fixed header, mobile menu drawer
- z-default: hero + cards content
- Background floral-white sits at body level

## Scroll behavior

Native scrolling. No Lenis or Locomotive Scroll detected (no `.lenis` class, no `window.Lenis`). `scroll-behavior` is not smooth (computed `auto`).
