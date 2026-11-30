# Portfolio design system

## Direction
A personal folio, with work arranged as an image index and readable project records. Use original production imagery. The site identity comes from the TL monogram, paired sans/serif name treatment, measured type, and a consistent alignment system.

- Page background: pure white `#FFFFFF`.
- Primary text: near-black `#15171C`; secondary copy uses neutral gray.
- Blue `#1649FF`: small index numbers, the name's final dot, link feedback, and pointer feedback. Never large blocks of blue headings.
- The original TL vector mark shares a stem between two initials and uses a blue terminal. It is a website identity symbol, not a portfolio work or client asset.
- Korean body copy uses the existing system sans stack. The surname uses a system serif italic as a small typographic contrast. No external font dependency.

## Composition
- Header: small TL mark, name, compact navigation.
- Cover: stacked name and signature at left; factual introduction and numbered project index at right.
- Three preview images retain equal frames and spacing: service UI, promotion, thumbnail. They are existing images, not generated replacements.
- Project records use image left / text right on desktop, stacked on mobile. Titles, summaries, scope and links remain outside the images.
- Main works section contains four examples; /works holds all published work and filters.
- Contact pairs a brief invitation with actual email and GitHub links.

## Controls and symbols
Use typography and a fine animated underline for navigation. Do not add repeated Unicode arrow glyphs or circular direction buttons. A small envelope identifies contact; image dialogs keep text labels and keyboard support. The pointer is a small outlined frame with a concise action label, disabled for touch and reduced motion.

## Responsive and motion
- 12-column section alignment, then a single reading column on mobile.
- All preview rows remain aligned. No scroll hijacking or auto-moving gallery.
- Reveal and hover are progressive enhancements: content remains visible without them.
- Preserve prefers-reduced-motion and native focus outlines.
- Local image files and static data remain the public rendering source.

## Research notes
Reviewed actual pages and public source for composition principles only:
- [Adam Ho](https://www.adamho.com/): compact project index, information arranged as visual material.
- [Laura Jouan archive](https://www.laurajouan.fr/archive): image-first archive and quiet metadata.
- [Katharina Lutz source](https://github.com/Katharina-Lutz/Creative-Practice-Portfolio): deliberate type scale and CSS hover states. Source was read; no code or artwork was copied.
- Pinterest search was attempted but could not be opened through the available browser search service.

Implementation owns exact values in src/app/globals.css. Original portfolio images, career records and external links must be preserved.
