# AGENTS.md: brewery website template (Next.js)

Website for a craft brewery and taproom: beers on tap, a flight builder, events and table booking. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The scroll motion is CSS scroll-driven animations plus a small motion kit, no animation library.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/sections/Nav.tsx`: `#menu` and the `data-scrolled`, `data-hidden` attributes the nav CSS reads
  - `components/ui/OpeningSection.tsx`: `.op__screen--1`, and the `data-loops-paused` attribute the opening CSS reads
  - `components/sections/Flights.tsx`: `.fl__slot` `.fl__chip` `.fl__name` `.fl__summary` `.fl__count` `.fl__save` `.fl__status`, `data-filled` on a slot and `--fl-c` on a chip and its slot
  - `components/ui/StatusForm.tsx`: `data-invalid`, `data-sent` on the form (`.vi__form`, `.ft__club`)
  - scene scripts in `lib/motion/scenes.js`: `.op__backdrop` `.op__disc` (opening), `.oh__track` (overheard), `.ev__list` (events)
- `style={{ '--len': '11' }}` on a display line = characters in it, spaces included: `pouring` is 7, `Overheard` is 9, `Loud Kettle` is 11.
- The outlined display words (the first headline line, POURING, OVERHEARD, the footer wordmark) fill their letters with the page's dark ground to hide overlapping contours: keep them on the dark ground, or change the fill colour together with the background.
- Each beer's colour comes from a CSS variable (`--color-4` to `--color-7` and `--color-3`), and each flight swatch takes a colour variable too, not always the same one as the beer's card: after a recolour, check that each card and its swatch still match.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #120c07 (near-black brown background), `--color-2` #f5e4c7 (cream text, tags, buttons, date stubs), `--color-3` #2a221a (dark brown flight panel and stout card), `--color-4` #e3a43c (amber hero disc, IPA card, button hover), `--color-5` #f15a26 (orange pale ale card), `--color-6` #c21d24 (red ale card), `--color-7` #f19656 (peach sour card), `--color-8` #b4a387 (muted tan secondary text); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (map, phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a table buttons in `Nav` (bar and phone menu): now `#visit`; owner's target: your reservation or booking URL (or keep `#visit` if the form below is your booking).
- Directions link in `Visit`: now a Google Maps search for the invented address; owner's target: the Google Maps link of your real address.
- Instagram and Facebook icons in `Footer`: now the networks' home pages; owner's target: your own profile URLs.
- The booking form in `Visit` (fields `name`, `email`, `date`, `guests`, `notes`) and the Kettle Club form in `Footer` (field `email`) send nothing. Both use `components/ui/StatusForm.tsx`: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` before the message, or delete the form.
- The name Loud Kettle (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (24, Unsplash: opening 6, no-shortcuts 4, on-tap 5, brew-day 5, taproom 3, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Name, place and founding year: "Loud Kettle Brewing Co. · Strip District, Pittsburgh · since 2019" (opening sign-off line), Pittsburgh in the page title and description.
- Address: "The Old Tram Shed, 412 Foundry Lane, Pittsburgh, PA 15222" (visit, the Directions link) and "© 2026 Loud Kettle Brewing Co. · 412 Foundry Lane, Pittsburgh" (footer). Invented.
- Phone and email, already placeholders: (412) 000-0000 and hello@loudkettle.example (visit).
- Opening hours: Mon-Thu 3-11 pm, Friday 3 pm-1 am, Saturday 12 pm-1 am, Sunday 12-9 pm (visit); "Open seven days", "from 3 pm on weekdays and noon at weekends" (taproom).
- The beers, styles and strengths: Porch Crusher pale ale 5.2%, Static Haze hazy IPA 6.8%, Red Siren Irish red 5.6%, Peach Feedback peach sour 4.9%, Night Shift oatmeal stout 7.4% (on-tap, flights, and Static Haze also in the opening label "Now pouring · Tap 04"), Tram Shed Lager helles 4.6% (flights only).
- Prices: pints $7 and $8, halves $4 and $5 (on-tap); a flight of four five-ounce pours for $14 (flights); event prices Free, $10 and $18 (events).
- Brewery size and process: "seven barrels at a time", "forty feet from the tank" (opening, brew-day), grain milled at six in the morning, "four hundred pounds of grain", a ninety-minute boil with three hop additions, two weeks of fermentation, lagers six weeks near freezing, hazy beers three days, hops used inside the month, "two hundred pounds of Georgia peaches per batch", stout poured on nitro, "nothing is bottled" (no-shortcuts, on-tap, brew-day).
- Local claims: spent grain goes to a pig farm up the Allegheny (no-shortcuts); tanks named after retired tram drivers (brew-day); ciders from an orchard in Butler County (faq).
- The venue: an old tram shed, forty feet of bar, sixteen taps, tables from the depot's floorboards (opening, taproom); the back room seats forty, the whole place a hundred and sixty (faq, the booking form's guests options).
- House rules and services: dogs welcome inside and on the patio, kids until 8 pm with an adult, house root beer, a food truck every night, bring your own food, 32 oz crowlers and growler fills, a gluten-reduced pale and two dry ciders (taproom, faq).
- Response promises: "we'll call you within a day" (faq, the booking form's `data-sent` message); the newsletter "one email a month", "the odd free pint", "the first email lands on the next release day" (footer).
- Testimonials: six invented people quoted with first names and details, and "printed here with permission and a free pint" (overheard).
- Events: five dated events in October with times, a band name "The Allegheny Rattlers", promises such as "the winners drink free", "four-packs until they're gone, one per person", "a flight is included", a costume prize (events).
- Copyright year 2026 and the company name in the footer.

## Known limits
- The booking form, the flight picker and the newsletter form only show a message on the page; nothing is sent until you connect them.
- Without scroll-driven animation support (Firefox today), without JavaScript or with reduced motion, the scroll motion is off and the page shows its finished layout: the brew-day steps are a plain row (a column on phones) with no wheel, the tap list a static staircase on desktop and the quotes a grid. The first screen's load-in and the orbiting photos are plain CSS, so they still play in Firefox and stop only with reduced motion.
- The counts are fixed by CSS: the four cards of the no-shortcuts column, the five beer cards, the five brew-day steps and the five events each have their own rules (nth-of-type selectors and per-card classes in `styles/sections/` and `styles/scenes/`). To add or remove one, add or remove its rules too; the stair offsets, the wheel angles and the dealt event rows otherwise break.
- There is no age check or responsible-drinking notice; add one if your local rules require it.
- The copy mixes "nothing is bottled" (brew-day) with cans, crowlers and growlers (events, faq): align it with how you really sell.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Loud Kettle left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #120c07, `primary` or `on-surface` #f5e4c7, `surface-raised` #2a221a, `secondary` #e3a43c, `tertiary` #f15a26, `ale-red` #c21d24, `peach` #f19656, `muted-foreground` #b4a387. DESIGN.md's `muted` is `muted-foreground` here, because shadcn/ui uses `muted` for light backgrounds. Fonts: `font-bricolage-grotesque`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Flights.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-tag`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
