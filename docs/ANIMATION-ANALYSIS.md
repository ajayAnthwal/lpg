# Animation & Interaction Analysis (`firegard/fire-services`)

Every animation, transition, and interactive widget behavior documented below was observed directly via Chrome DevTools CSS rules (`style.css`, `post-13.css`, `post-14.css`, `nav-menu.css`, `accordion.css`), `function.js`, and live browser interactions.

---

## 1. Scroll-Triggered Animations

| Effect | Reference Implementation | Timing & Easing | Framer Motion / CSS Equivalent |
| --- | --- | --- | --- |
| **Element Entrance (`fadeInUp`)** | `.elementor-invisible` -> `.animated.fadeInUp` (`opacity: 0; translate3d(0, 100%, 0)` -> `translate3d(0,0,0)`) triggered by viewport intersection | `~0.6s–0.75s`, `cubic-bezier(0.22, 1, 0.36, 1)`, staggered `0.08s–0.15s` per sibling | `Reveal` wrapper (`initial={{ opacity: 0, y: 28 }}` -> `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.15 }}`, `duration: 0.65`) |
| **Image Curtain Reveal (`.at-animation-image-style-1`)** | GSAP + ScrollTrigger animates `clip-path` from `inset(0 100% 0 0)` to `inset(0 0% 0 0)` while subtle image scale settles `1.08 -> 1` | `0.85s–1.0s`, `cubic-bezier(0.25, 1, 0.5, 1)` | `ImageReveal` component using `motion.div` (`clipPath: "inset(0 100% 0 0)"` -> `"inset(0 0% 0 0)"`) |
| **Glass Sheen Hover (`.at-shiny-glass-effect`)** | Pseudo-element `::after` diagonal white gradient beam sweeps left-to-right across card/photo on hover | `600ms linear` | CSS `::after` diagonal sheen sweep on hover (`transition: transform 0.6s linear`) |
| **Numeric Counters / Highlights** | `ElementsKit_Helper.observeElement` (`threshold: 1`) + `animateNumbers` (`500ms` swing easing from `0` to target) | `500ms–1100ms` ease-out on viewport entry | `AnimatedCounter` using `useInView({ once: true })` + `requestAnimationFrame` cubic ease-out (used strictly on factual engineering/spec metrics where numeric) |

---

## 2. Hover Transitions & Micro-Interactions

### A. Pill CTA Buttons (`.btn-default` & `.highlighted-btn`)
- **Base Style**: `border-radius: 100px`, `padding: 5px 5px 5px 20px`, `background: #FA7629`, `color: #FFFFFF`, `transition: all 0.5s ease-in-out`.
- **Background Sweep (`::after`)**: Starts anchored `right: 0; width: 0; height: 100%`; on `:hover` switches to `left: 0; right: auto; width: 100%` over **`0.4s ease-in-out`**:
  - On **light sections**: fills `#220E01`, text stays `#FFFFFF`.
  - On **dark sections** (`.highlighted-btn`, e.g., Hero & Testimonials): fills `#FFFFFF`, text transitions to `#220E01`.
- **Arrow Circle Badge (`40×40px` desktop, `35×35px` `<=991px`)**:
  - Rest: `#FFFFFF` circle with `#220E01` diagonal/right arrow (`transition: all 0.4s ease-in-out`).
  - Hover: circle turns `#FA7629` and arrow icon turns `#FFFFFF` (with subtle `45deg` or `3px` micro-nudge).

### B. Service Card Hover (`.hover_from_bottom`)
- **Rest**: `#FFFFFF` card (`border-radius: 20px`), `#FA7629` outline icon, `#220E01` H3, `#84786F` text, `#FA7629` `50×50px` circular `↗` button.
- **Hover Overlay**: `::before` layer filled `#FA7629` animates upward from `top: 100%` to `top: 0` over **`0.6s ease`**.
- **Foreground Shift**: Icon, heading, and description transition to `#FFFFFF` (`0.4s ease`); circular `↗` button background turns `#220E01` with `#FFFFFF` arrow.

### C. Team / Division Card Hover (`.team-body-fires`)
- **Rest**: Bottom gradient caption overlay shows `#FA7629` title and `#FFFFFF` subtitle (`z-index: 3`).
- **Hover**: Image scales slightly (`1.04`, `0.5s ease`); caption translates slightly upward (`-6px`) while an orange indicator dot and circular translucent action badges (`#FFFFFF1A` / `#220E01` hover `#FA7629`) fade in (`0.35s ease`).

### D. Navigation Dropdowns (`ul.elementskit-dropdown`)
- **Style**: `min-width: 230px`, `background: #FA7629`, `border-radius: 20px`, `padding: 5px 0`.
- **Transition**: Smooth hover reveal `opacity: 0 -> 1` and `translateY(-10px) -> translateY(0)` over **`0.4s ease`**. Links `#FFFFFF` (`padding: 8px 20px`), hover/active `#220E01`.

### E. Footer Contact Icon Circles
- `50×50px` `#FA7629` circles with `#FFFFFF` icons (`transition: all 0.35s ease`). Hovering the row inverts circle to `#FFFFFF` with `#220E01` icon.

---

## 3. Interactive Widgets

1. **Testimonial Carousel**: Smooth horizontal slide transition (`AnimatePresence` / Motion `x` slide, `0.45s cubic-bezier(0.22, 1, 0.36, 1)`) controlled by `50×50px` circular `#FFFFFF1A` prev/next buttons (`0.3s ease-in-out`, hover `#FA7629`).
2. **FAQ Accordion**: Single-active accordion (`activeIndex` state). Clicking an item smoothly expands its panel (`height: 0 -> auto`, `opacity: 0 -> 1`, `0.4s ease`), rotates the `#FA7629` circular arrow `180deg`, and collapses the previously open item.
3. **How We Work Interactive Steps**: Clicking or hovering steps `01`–`06` smoothly highlights the active pill container (`border-radius: 40px`, `#FA7629` background, white text/number) via Motion shared layout / transition (`0.35s ease`).
4. **Mobile Navigation Drawer (`<=1024px`)**: `38×38px` `#FA7629` hamburger triggers a full-height (`100vh`) `#FA7629` drawer sliding from `left: -100% -> 0` over **`0.6s cubic-bezier(.6, .1, .68, .53)`**, with a top-right `38×38px` `#FFFFFF` rounded (`8px`) close button (`#220E01` `X`), hairline horizontal divider, and accordion submenus.
5. **Header Scroll State**: Audited reference header is static (`position: relative`, `80px` desktop / `60px` mobile). Preserved cleanly with no unrequested sticky distortion.
