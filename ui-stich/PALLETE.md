---
name: PyQuest
colors:
  surface: "#161024"
  surface-dim: "#161024"
  surface-bright: "#3d364c"
  surface-container-lowest: "#110b1e"
  surface-container-low: "#1e1633"
  surface-container: "#221c35"
  surface-container-high: "#2d273c"
  surface-container-highest: "#383147"
  on-surface: "#e9defa"
  on-surface-variant: "#debfc2"
  inverse-surface: "#e9defa"
  inverse-on-surface: "#342d42"
  outline: "#a68a8d"
  outline-variant: "#4a3b5c"
  surface-tint: "#9ccaff"
  primary: "#74b9ff"
  on-primary: "#003256"
  primary-container: "#74b9ff"
  on-primary-container: "#004979"
  inverse-primary: "#0062a0"
  secondary: "#ffb86c"
  on-secondary: "#492900"
  secondary-container: "#794700"
  on-secondary-container: "#ffb86c"
  tertiary: "#6ee7b7"
  on-tertiary: "#003827"
  tertiary-container: "#0f3329"
  on-tertiary-container: "#6ee7b7"
  error: "#ffb4ab"
  on-error: "#690005"
  error-container: "#93000a"
  on-error-container: "#ffdad6"
  primary-fixed: "#d0e4ff"
  primary-fixed-dim: "#9ccaff"
  on-primary-fixed: "#001d35"
  on-primary-fixed-variant: "#00497a"
  secondary-fixed: "#ffdcbc"
  secondary-fixed-dim: "#ffb86c"
  on-secondary-fixed: "#2c1600"
  on-secondary-fixed-variant: "#683c00"
  tertiary-fixed: "#80f9c8"
  tertiary-fixed-dim: "#6ee7b7"
  on-tertiary-fixed: "#002115"
  on-tertiary-fixed-variant: "#00513a"
  background: "#161024"
  on-background: "#e9defa"
  surface-variant: "#383147"
typography:
  display-lg:
    fontFamily: Silkscreen
    fontSize: 48px
    fontWeight: "700"
    lineHeight: 56px
    letterSpacing: 0.02em
  display-lg-mobile:
    fontFamily: Silkscreen
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Silkscreen
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Silkscreen
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Silkscreen
    fontSize: 24px
    fontWeight: "400"
    lineHeight: 32px
  headline-sm:
    fontFamily: Silkscreen
    fontSize: 18px
    fontWeight: "400"
    lineHeight: 26px
  title-lg:
    fontFamily: Space Mono
    fontSize: 18px
    fontWeight: "700"
    lineHeight: 26px
  title-md:
    fontFamily: Space Mono
    fontSize: 16px
    fontWeight: "700"
    lineHeight: 24px
  body-lg:
    fontFamily: Space Mono
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  body-md:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  body-sm:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: "400"
    lineHeight: 20px
  label-md:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: "700"
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Space Mono
    fontSize: 11px
    fontWeight: "700"
    lineHeight: 14px
    letterSpacing: 0.04em
  label-badge:
    fontFamily: Space Mono
    fontSize: 12px
    fontWeight: "700"
    lineHeight: 16px
    letterSpacing: 0.04em
  label-counter:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: "700"
    lineHeight: 16px
  code-lg:
    fontFamily: Space Mono
    fontSize: 15px
    fontWeight: "500"
    lineHeight: 24px
  code-md:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: "500"
    lineHeight: 20px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system powers **PyQuest**, a gamified Python learning platform built for aspiring developers, students, and self-taught coders. The visual identity blends **Lofi Pixel (Dark)** aesthetics with **Tactile** arcade mechanics, creating an immersive, retro-game atmosphere. The palette uses deep plum backgrounds with pastel blue, warm amber, and soft mint accents — designed for comfortable long coding sessions.

The UI should evoke curiosity, momentum, and playful mastery — turning syntax challenges and debugging into rewarding quest milestones without sacrificing code readability.

## Colors

The dark-mode palette pairs a deep plum-indigo canvas (`#161024`) with elevated surfaces (`#1e1633`, `#221c35`) and crisp accent colors:

- **Backgrounds & Surfaces:** Use `#161024` as the primary application canvas and `#1e1633` / `#221c35` for elevated cards, code editors, and quest panels. Interactive hover states step up to `#2d273c`.
- **Primary (`#74b9ff`):** Soft, vibrant pastel blue drives primary CTAs, active quest indicators, and key interactive highlights.
- **Secondary (`#ffb86c`):** Warm golden amber highlights XP counters, streaks, level-up badges, and secondary actions.
- **Tertiary (`#6ee7b7`):** Soft mint signals passed test cases, valid syntax, and completed quest states.
- **Typography & Borders:** Use warm off-white (`#e9defa`) for primary text, muted lavender (`#debfc2`) for secondary metadata, and `#a68a8d` for structural borders.

## Typography

The typographic system pairs **Silkscreen** (with **Press Start 2P** as an optional display alternative) for crisp pixel-art headings with **Space Mono** for body copy, UI labels, and Python code.

- **Display & Headings:** Rendered in Silkscreen to establish an unmistakable retro-game hierarchy. Avoid italicizing pixel fonts.
- **Body & Code:** Space Mono ensures clean alignment for indentation, brackets, and monospaced quest instructions.
- **Responsive Scaling:** Display and large headline roles step down on mobile viewports (`display-lg-mobile`, `headline-lg-mobile`) to prevent horizontal overflow on narrow screens.

## Layout & Spacing

This design system uses a **12-column fluid grid** on desktop (`>= 1024px`) with `1rem` (`16px`) gutters and `1.5rem` (`24px`) outer margins. The layout supports a split-pane workspace—pairing the quest briefing on the left (4–5 columns) with the interactive Python editor and console output on the right (7–8 columns).

- **Tablet (`768px – 1023px`):** Collapses to an 8-column grid; split-pane coding views stack vertically with the editor prioritized.
- **Mobile (`< 768px`):** Uses a 4-column grid with `1rem` outer margins and single-column card stacking.
- **Rhythm:** All component padding and element gaps strictly adhere to the `4px` (`0.25rem`) base increment to keep pixel borders and drop shadows aligned.

## Elevation & Depth

Depth is communicated through **bold crisp borders** paired with **hard-edged pixel drop shadows** (zero blur radius).

- **Resting Elevation:** Cards, modals, and primary buttons sit on `#1e1633` surfaces with a `2px solid #a68a8d` border and a `3px 3px 0px #110b1e` offset shadow.
- **Interactive Actuation:** On hover, interactive elements shift `-1px, -1px` with a `4px 4px 0px` shadow. On active press, they translate `2px, 2px` down-right while the shadow collapses to `1px 1px 0px`, mimicking a physical arcade button press.
- **Focus States:** Keyboard focus uses a crisp `2px` outer outline in `#ffb86c` or `#6ee7b7` with a `2px` offset.

## Shapes

The shape language is **Sharp (`2px`)** to preserve an authentic pixel-art aesthetic with subtle micro-chamfers. Containers, buttons, badges, and input fields use `2px` corners (`rounded` = 2px, `rounded-lg` = 4px, `rounded-xl` = 8px). `rounded-full` remains 9999px for avatars/pills. Avoid smooth, large-radius pill shapes.

## Components

- **Buttons:** `2px` corners, `3px` solid rim shadow. Primary buttons use `#74b9ff` fill with `#003256` bold Space Mono text; secondary buttons use `#221c35` fill with `#e9defa` text; gold buttons use `#ffb86c` fill with `#492900` text.
- **Chips & Badges:** Compact `2px` rectangular tags for XP, streaks, and Python topic tags. Use `#ffb86c` for rewards and `#6ee7b7` for completed states.
- **Lists:** Quest logs and leaderboards use `#1e1633` rows separated by `2px solid #a68a8d` dividers, with `#2d273c` hover states and Silkscreen rank/level indicators.
- **Checkboxes & Radio Buttons:** `18px × 18px` sharp pixel squares with `2px` borders. Checked states fill with `#6ee7b7` and display a crisp pixel checkmark.
- **Input Fields & Code Editor:** `#110b1e` recessed background with `2px solid #a68a8d` border, transitioning to `#74b9ff` or `#ffb86c` on focus. Code editors use Space Mono at `13px` with generous `20px` line height.
- **Cards:** `#1e1633` surface, `2px` border, `3px 3px 0px #110b1e` shadow, and `space-lg` (`1.5rem`) internal padding.
