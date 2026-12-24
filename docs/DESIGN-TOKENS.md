# ISMO Design Tokens (Extracted from Active Kit #13 & Live Computed Styles)

All values below map directly to the active computed CSS tokens observed in `post-13.css`, `post-14.css`, `post-2962.css`, `post-82.css`, and `style.css`.

---

## 1. Color System

| Token Name | Hex / RGBA | RGB Equivalent | Usage |
| --- | --- | --- | --- |
| `--color-bg-page` | `#F8F4EF` | `rgb(248, 244, 239)` | Global body/page background & header background |
| `--color-primary-dark` | `#220E01` | `rgb(34, 14, 1)` | Dark section backgrounds (Hero, Testimonials, Footer, Inner Banners), light-section headings, dark button hover fills |
| `--color-secondary-surface` | `#F4EED8` | `rgb(244, 238, 216)` | Inset rounded section backgrounds (Services, Features, How We Work, FAQs), What We Do cards, right-column Blog cards |
| `--color-accent` | `#FA7629` | `rgb(250, 118, 41)` | Top bar bg, primary buttons, dropdown menu bg, mobile drawer bg, active step card, circular icon badges, hover fills, eyebrows |
| `--color-text-muted` | `#84786F` | `rgb(132, 120, 111)` | Default body text on light sections, nav link default color |
| `--color-white` | `#FFFFFF` | `rgb(255, 255, 255)` | Headings/body on dark/orange surfaces, card backgrounds (Services, Fun Facts alt), button labels, icon circles |
| `--color-black` | `#000000` | `rgb(0, 0, 0)` | Pure black utility |
| `--color-divider-light` | `rgba(34, 14, 1, 0.1)` | `#220E011A` | Hairline dividers on light sections (`Who We Are`, `What We Do`, `FAQs`) |
| `--color-divider-dark` | `rgba(255, 255, 255, 0.1)` | `#FFFFFF1A` | Dark-section borders, Footer contact strip bg, Newsletter pill input bg, Testimonial slider arrow buttons |
| `--color-glass-dark` | `rgba(34, 14, 1, 0.62)` | — | Frosted glass caption cards inside `Our Features` (`backdrop-filter: blur(12px)`) |
| `--color-team-gradient` | `linear-gradient(180deg, rgba(34,14,1,0) 35%, rgba(34,14,1,0.92) 100%)` | — | Bottom legibility gradient overlay on Team / Division cards and featured Blog post |

---

## 2. Typography Tokens

- **Font Family**: `"Anek Bangla", sans-serif` (Google Fonts weights `400`, `500`, `600`, `700`)

| Role | Desktop (`>=1025px`) | Tablet (`<=1024px`) | Mobile (`<=767px`) | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- | --- |
| Hero H1 / Inner Page H1 | `68px` | `48px` | `34px` | `600` | `1.1em` (`1.2em` inner banner) | `-0.02em` (`-1.36px`) |
| Section H2 | `50px` | `42px` | `32px` | `700` | `1.2em` | `-0.02em` (`-1px`) |
| Card / Step / Quote H3 | `22px` | `20px` | `20px` | `600` | `1.2em` (`1.3em` FAQ, `1.6em` quote) | `0em` |
| Checklist Item Title | `20px` | `18px` | `18px` | `600` | `1.2em` | `0em` |
| Body Copy | `18px` | `16px` | `16px` | `400` | `1.6em` | `0em` |
| Nav Link / Button Label / Top Bar | `16px` | `16px` | `16px` | `400` nav / `600–700` CTA | `1.2em` nav / `1em` CTA | `0em` |
| Eyebrow / Sub-heading | `14px` | `14px` | `14px` | `600` | `1.3em` | `0.2em` (`2.8px`), `uppercase` |
| Fun Facts / Testimonial Display Metric | `56px` | `46px` | `40px` | `600` | `1.2em` | `-0.02em` |
| Process Step Number (`01`–`06`) | `50px` | `40px` | `34px` | `600` | `1.4em` | `0em` |
| Who We Are Circle Value | `30px` | `20px` | `18px` | `700` | `1.2em` | `0em` |
| What We Do Highlight Value | `34px` | `28px` | `24px` | `600` | `1.2em` | `0em` |

---

## 3. Spacing, Layout & Radii Tokens

| Token | Value | Notes |
| --- | --- | --- |
| `--container-max-width` | `1300px` | Boxed inner content width with `10px` (`0.625rem`) horizontal padding (`<=767px` max-width `767px`) |
| `--section-outer-max-width` | `1820px` | Outer wrapper for inset rounded bands (`~20px–24px` side margin on `1440px` desktop) |
| `--section-padding-y` | `100px` (`60px` tablet/mobile) | Standard vertical padding across all sections (`padding-bottom: 70px` on Latest Blog) |
| `--section-header-gap` | `60px` (`40px` Services) | Vertical gap between section header row and body grid |
| `--grid-gap-default` | `30px` | Standard column & row gap across Services, Fun Facts, Team, Features, What We Do |
| `--grid-gap-blog` | `50px` | 2-column split gap in Latest Blog |
| `--grid-gap-steps` | `20px` | Vertical gap between How We Work step cards |
| `--topbar-padding` | `5px 10px` | Left info gap `30px`; social border-right `1px solid #FFFFFF` with `padding-right: 20px` |
| `--header-height-desktop` | `80px` (`15px` vertical padding + `50px` row) | Shrinks to `60px` (`5px` vertical padding + `50px` row) on `<=1024px` |
| `--radius-section` | `30px` (`0px` `<=1024px` on Hero) | Hero, Services, Features, How We Work, Testimonials, FAQs, Footer, Inner Banners |
| `--radius-card` | `20px` | Cards, photo frames, dropdown panel, footer top contact banner, hero floating cards |
| `--radius-process-card` | `40px` | How We Work step cards |
| `--radius-pill` | `100px` (`50px` buttons) | Pill CTA buttons, newsletter input, circle icon buttons |
| `--button-height` | `50px` | `padding: 5px 5px 5px 20px` (`15px` left `<=1024px`), inner arrow circle `40×40px` (`35×35px` `<=991px`) |
| `--icon-circle-size` | `50px` | Services card arrow button, Testimonial prev/next arrows, Footer contact circles |
