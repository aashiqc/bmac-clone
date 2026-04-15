# Header / Nav

- Target: `src/components/Header.tsx`
- Interaction model: static (no scroll change)
- Position: fixed, top:0, full-width, z-100
- Height: 76px, white background, padding `py-14 px-24`
- Layout: 4 columns flex, `justify-between`, `items-center`
- Left cluster: `FAQ` link, `Wall of ❤` link, `Resources ▾` dropdown
- Center: BMAC wordmark logo (use `BmacWordmark` from `icons.tsx`)
- Right cluster: pill search input "Search creators" (rounded-full, light grey bg) + `Log in` text link + yellow rounded-full `Sign up` button
- Font: bold 14-16px for nav links, color #222
- The yellow Sign up button: `bg-yellow-bmac`, `text-dark`, `font-bold`, `rounded-full`, padding `px-6 py-2`
- Responsive: at lg (≤1024) collapses to a hamburger menu — for clone we hide left nav and just show logo + sign up

Behavior: links go to `#`, search is non-functional.
