# Design audit and design system (December 2026)

The site is one page with seven sections: Hero, Ventures, About, Experience, Work, Skills and Contact. The navbar and footer are shared components. Every section was checked at 1440px (desktop), 820px (tablet) and 390px (mobile), before and after the changes.

## Final palette

| Role | Token | HEX | Share |
|---|---|---|---|
| Page background | `--canvas` | `#F7F5F0` | 60% |
| Cards and sheets | `--surface` | `#FFFFFF` | 30% |
| Hero, Experience, Contact, footer, nav | `--charcoal` | `#1C2230` | 30% |
| Cards on charcoal | `--charcoal-raised` | `#262E3E` | |
| Borders on charcoal | `--charcoal-line` | `#3A4458` | |
| Headings and body text | `--navy` | `#14213D` | |
| Secondary text | `--text-muted` | `#4A5468` | |
| Captions | `--text-subtle` | `#5F687A` | |
| Text on charcoal | `--on-dark` | `#F5F3EE` | |
| Secondary text on charcoal | `--on-dark-muted` | `#B3BAC8` | |
| Captions and code comments on charcoal | `--on-dark-subtle` | `#8D96A8` | |
| Borders | `--border` / `--border-strong` | `#E3DED4` / `#CDC6B8` | |
| Wells, tags, card headers | `--surface-sunk` | `#EFEBE3` | |
| Accent and primary actions | `--teal` | `#0F766E` | 10% |
| Accent hover and pressed | `--teal-strong` | `#0B5C56` | |
| Selected and soft fills | `--teal-tint` | `#E2F0ED` | |
| Accent on charcoal | `--teal-on-dark` | `#5CCFBF` | |
| Brand mark: Yieldport, monogram | `--turmeric` | `#E2A11B` | marks only |
| Brand mark: VyuhanAI | `--chilli` | `#A8261C` | marks only |
| Brand mark: Pi Pursuit | `--cumin` | `#7A5C33` | marks only |

The spice colours (`--rice`, `--wheat` and `--pulses` as well) now appear only in the logo monogram, the venture dots and motifs, the code-editor syntax and the footer's brand strip.

Radius tokens: `--r-sm` 8, `--r-md` 12, `--r-lg` 16, `--r-xl` 20, `--r-pill` 999. Shadow tokens: `--shadow-sm`, `--shadow-md`, `--shadow-lg` and `--shadow-dark`.

## Issues found, section by section

**Global**
- There were 11 colours plus 6 spice colours, and pure black was used for both text and dark bands. No colour was clearly dominant. This is fixed with the tokens above, used in a 60-30-10 split.
- There were 13 different border-radius values (4, 9, 10, 12, 14, 16, 18, 20 and 24px). They now use 5 tokens.
- There were 16 one-off box-shadows. They now use 4 tokens.
- Focus, hover, selected and pressed states used red, turmeric or black depending on the section. All interactive states now use teal, and a disabled state was added for buttons.

**Navbar**
- The active-section pill was turmeric with black text. It is now teal with white text.
- The progress bar used a three-colour gradient. It is now a single teal line.

**Hero**
- The background was pure black. It is now charcoal.
- The primary button was turmeric. It is now teal.
- The code line numbers measured **2.48:1** and the comments **3.94:1**. Both now pass at 5.35:1 or higher.
- At 820px the editor ran off the right edge and cut off the terminal card. It now stays inside the viewport.
- A six-colour stripe at the bottom of the hero was removed.

**Ventures**
- The whole section's background switched between turmeric, red and brown as you clicked. The section is now off-white with white cards. The company colour shows only on its dot, the motif nodes and the sheet's top edge.

**About**
- The four principle cards each had a different full-colour background. They are now white cards with one teal marker.
- The About section repeated the same four stats as the hero, so that duplicate was removed. The stats still appear in the hero.

**Experience**
- The band was black with turmeric labels. It is now a charcoal band with teal labels.
- The certificate cards had four different coloured tops. They now share one teal top on a raised charcoal card.

**Work**
- Project card headers were filled with four spice colours. They are now a neutral well with teal drawings, white cards and a light shadow.
- The selected filter chip was black. It is now teal.

**Skills**
- The four badges used four different colours. They now use the same teal tint.
- The cards had no border or shadow on the beige background. They now have a hairline border and a light shadow.

**Contact**
- On the turmeric background, the grey intent descriptions measured **1.8:1**, a hard WCAG failure. The section is now a charcoal band with a raised card, and the same text measures 6.98:1.

## Contrast (WCAG 2.2 AA)

Every visible text node was measured in a headless browser against its real composited background, at 390px, 820px and 1440px.

- **Before:** 3 failing colour pairs (1.8:1, 2.48:1 and 3.94:1).
- **After:** 0 failing pairs at all three widths. The lowest ratio is 5.02:1, for the navbar subtitle.

Key pairs: navy on canvas 14.66, muted text on white 7.61, white on teal 5.47, teal on white 5.47, teal-on-dark on charcoal 8.43, and muted text on charcoal 8.16.

## Remaining issues and limits

- Most colours now come from tokens, but some translucent `rgba()` values for glass effects and the floating icon tiles are still hard-coded.
- `globals.css` is still one large file with media queries spread across it. Splitting it per component would be the next cleanup.
- Only the light theme exists. There is no dark mode.
- The checks ran in headless Chromium. Safari and Firefox were not tested.
