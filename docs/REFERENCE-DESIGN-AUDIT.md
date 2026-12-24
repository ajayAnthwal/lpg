# Reference Design Audit — `firegard/fire-services`

- **Audited URL**: `https://demo.awaikenthemes.com/firegard/fire-services/`
- **Inner Pages Verified**: `/about-us/`, `/services/`
- **Viewports Inspected**: `1440×900` (Desktop, 100% zoom), `1280×800` (Laptop), `768×1024` (Tablet), `390×844` (Mobile)
- **Audit Method**: Live Chrome DevTools inspection (`get_css_styles`, `get_network_request`, `take_snapshot`, live hover/scroll/click interactions, and section-by-section viewport screenshots).

---

## 1. Visual Identity & Architectural Summary

The reference theme (`Firegard — Fire Services` demo) pairs a **warm cream canvas** (`#F8F4EF`), **sand-beige inset sections** (`#F4EED8`), **deep espresso-brown dark blocks** (`#220E01`), and **vibrant safety orange accents** (`#FA7629`).

Key structural characteristics observed in live Chrome DevTools:
1. **Inset Rounded Section Language (`.border-radius-section`)**: Major alternating bands (Hero, Services, Features, How We Work, Testimonials, FAQs, Footer) are wrapped in `30px` rounded containers inset horizontally on desktop (`~24px` gutter on `1440px`, max outer container width `1820px`), switching to full-bleed `0px` corners on tablet/mobile (`<= 1024px`).
2. **Grid Alignment**: Inner boxed content consistently locks to `max-width: 1300px` with `10px` side padding (`padding: 0 10px`).
3. **Header Behavior**:
   - Top Utility Bar: Full-bleed `#FA7629`, `padding: 5px 10px`, 2-column split (Working Hours + Email left; 3 social icons + vertical white divider + Contact right).
   - Main Header: Transparent over `#F8F4EF`, `80px` desktop height (`50px` nav + `15px` top/bottom padding), `60px` tablet/mobile (`5px` top/bottom padding). Verified **static (`position: relative`, NOT sticky)** on scroll.
4. **Typography**: Active Elementor Kit #13 overrides the base theme fallback (`Manrope` / `#0C2D59`) with **`Anek Bangla`** (`100–900` WOFF2) across all headings, body copy, navigation, counters, and buttons.
5. **Dual-Button Pill Pattern**: Signature `50px`-tall `100px`-radius pill buttons (`padding: 5px 5px 5px 20px`) containing a `40×40px` (`35×35px` on `<=991px`) circular arrow badge on the right (`gap: 10px`), with a right-to-left sweeping fill overlay on hover.

---

## 2. Extracted CSS Architecture (Verified Sources)

- `css-variable.css` — Base fallback palette (`#0C2D59`, `#F4F4E1`, `#00224E`, `#FA4729`, `"Manrope"`). **Overridden** at runtime by `.elementor-kit-13`.
- `post-13.css` — Active Elementor Kit #13 global tokens (`#220E01`, `#F4EED8`, `#84786F`, `#FA7629`, `#F8F4EF`, `#FFFFFF`, `#220E011A`, `#FFFFFF1A`, `"Anek Bangla"`).
- `style.css` — Firegard theme styles, including `.fire-services` pill button rules, hover sweeps, icon circle styles, and responsive sizing.
- `post-2962.css` — Header template (Top Bar + Navigation Bar + `Contact Us` CTA).
- `post-14.css` — Homepage section layouts, gaps, paddings, radii, typography overrides, and background overlays.
- `post-82.css` — Footer template (rounded `#220E01` container, `#FA7629` + `#FFFFFF1A` top contact banner, 4-column link/newsletter grid, bottom legal strip).
- `function.js` + `animate-numbers.js` + `accordion.js` + `nav-menu.js` + `magiccursor.js` — Scroll reveal, GSAP/ScrollTrigger image clip reveals, counter animations, FAQ single-item accordion, Swiper carousel, and mobile offcanvas drawer.

---

## 3. Responsive Breakpoints Observed

| Breakpoint | Range | Container Max Width | H1 Size | H2 Size | Body Size | Key Structural Adaptations |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | `>= 1025px` | `1300px` (outer rounded `1820px`) | `68px` | `50px` | `18px` | Full 4-col Services/Fun Facts/Team, 3-col Features, static `80px` header, rounded `30px` Hero |
| Tablet | `<= 1024px` | `1300px` (full-bleed sections) | `48px` | `42px` | `16px` | Header `60px`, hamburger menu (`38×38px` `#FA7629`), Hero `border-radius: 0px`, Services/Features drop to 2-col, Fun Facts 3-col, Top bar hides hours & social icons |
| Mobile | `<= 767px` | `767px` | `34px` | `32px` | `16px` | Single/stacked hero buttons, stacked Top Bar Email & Contact, full-height `#FA7629` slide-out mobile nav drawer (`0.6s`) |

---

## 4. Reference Demo Quirks & Adaptation Rules for ISMO

During the live audit, several leftover placeholder strings were observed in the WordPress demo (`"Talk to our 48+ Doctors"`, `"eco-friendly farming practices"`, `"Agro Consultant"`, `"cardboard credit card"`). For **ISMO Gas Pipeline Installation & Maintenance**:
- **Preserve**: Exact visual hierarchy, color system, `Anek Bangla` typography scale, `1300px` container width, `30px`/`20px` radii, section rhythm, hover wipes, frosted glass overlays, and interactive behaviors.
- **Replace strictly**: All copy, icons, and custom photography adapted cleanly to ISMO's three divisions (**LPG Gas Engineering Solutions** as primary identity, **Gas Cookers, Hobs, Ovens & Kitchen Solutions**, and **Fire Alarm & Firefighting Solutions**).
- **Zero Fabrication Policy**: No invented ratings, reviews, certifications, project counts, experience years, or fake staff profiles. Non-fabricated engineering benchmarks/factual LPG & fire safety insights replace fabricated demo numbers; team cards represent ISMO's specialized engineering divisions; testimonials provide clearly labeled editable placeholders.
