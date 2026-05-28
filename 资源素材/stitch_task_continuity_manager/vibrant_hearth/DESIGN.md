---
name: Vibrant Hearth
colors:
  surface: '#fff8f2'
  surface-dim: '#e0d9d0'
  surface-bright: '#fff8f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2e9'
  surface-container: '#f5ede4'
  surface-container-high: '#efe7de'
  surface-container-highest: '#e9e1d8'
  on-surface: '#1e1b16'
  on-surface-variant: '#564334'
  inverse-surface: '#34302a'
  inverse-on-surface: '#f8efe6'
  outline: '#897362'
  outline-variant: '#ddc1ae'
  surface-tint: '#904d00'
  primary: '#904d00'
  on-primary: '#ffffff'
  primary-container: '#ff8c00'
  on-primary-container: '#623200'
  inverse-primary: '#ffb77d'
  secondary: '#635d5a'
  on-secondary: '#ffffff'
  secondary-container: '#e6ded9'
  on-secondary-container: '#67625e'
  tertiary: '#605e5a'
  on-tertiary: '#ffffff'
  tertiary-container: '#aca9a4'
  on-tertiary-container: '#3f3e3a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc3'
  primary-fixed-dim: '#ffb77d'
  on-primary-fixed: '#2f1500'
  on-primary-fixed-variant: '#6e3900'
  secondary-fixed: '#e9e1dc'
  secondary-fixed-dim: '#cdc5c0'
  on-secondary-fixed: '#1e1b18'
  on-secondary-fixed-variant: '#4b4642'
  tertiary-fixed: '#e6e2dc'
  tertiary-fixed-dim: '#c9c6c1'
  on-tertiary-fixed: '#1c1c18'
  on-tertiary-fixed-variant: '#484743'
  background: '#fff8f2'
  on-background: '#1e1b16'
  surface-variant: '#e9e1d8'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  max-width: 1280px
---

## Brand & Style
The design system embodies a "Vibrant Hearth" aesthetic—a mix of **Minimalism** and **Soft Modernism**. It targets a contemporary audience looking for tools that feel both energetic and comforting. The goal is to evoke a sense of optimistic productivity: the warmth of a home studio combined with the clarity of a professional workspace.

The style relies on expansive whitespace, soft-edged containers, and a singular, high-energy focal point. By pairing a high-chroma accent with a muted, organic base, the UI achieves a distinctive balance that is approachable yet highly functional.

## Colors
The palette is centered around the tension between the **Vibrant Orange** primary and the **Warm Cream** background.

- **Primary (#FF8C00):** Used exclusively for high-priority interactive elements, primary buttons, and active states. It provides the "spark" within the interface.
- **Background/Tertiary (#FDF9F3):** A soft, warm cream that reduces eye strain and provides a sophisticated, paper-like canvas.
- **Secondary (#2D2926):** A deep charcoal used for primary text to ensure high legibility against the cream background.
- **Neutral (#6B665F):** A muted taupe for secondary text, borders, and inactive icons.

## Typography
Typography is expressive and welcoming. **Plus Jakarta Sans** is used for headings to provide a friendly, geometric character with high impact. **Be Vietnam Pro** handles body copy and UI labels, offering a contemporary feel that remains legible at smaller scales.

Use tight letter-spacing for large headlines to maintain visual tension, and slightly increased tracking for small labels to ensure clarity against the warm background.

## Layout & Spacing
The design system utilizes a **Fixed Grid** on desktop and a **Fluid Grid** on mobile.

- **Desktop:** 12-column grid centered within a 1280px container. Large 64px outer margins create a "frame" effect that reinforces the minimalist aesthetic.
- **Mobile:** 4-column fluid grid with 16px margins. 
- **Rhythm:** All spacing (padding, margins, gaps) must be multiples of the 8px base unit. Use generous vertical padding between sections to maintain an airy, uncrowded feel.

## Elevation & Depth
Depth is achieved through **Tonal Layers** rather than heavy shadows. 

1. **Base:** The main canvas is the Warm Cream (#FDF9F3).
2. **Elevated Containers:** Cards and modals use a pure white (#FFFFFF) background to subtly lift them off the cream base.
3. **Soft Shadows:** When necessary for functional depth (e.g., dropdowns or floating action buttons), use a very soft, diffused shadow: `box-shadow: 0 10px 30px rgba(107, 102, 95, 0.08)`. Avoid pure black shadows; always tint shadows with the neutral taupe to maintain the warm atmosphere.

## Shapes
The shape language is overtly **Rounded**, reinforcing the friendly and approachable brand personality.

- **Default (Base):** 0.5rem (8px) for input fields and small components.
- **Large:** 1rem (16px) for cards and main containers.
- **Extra Large:** 1.5rem (24px) for modals and featured sections.
- **Interactive:** Primary buttons should use the 0.5rem radius to maintain a structural but soft appearance.

## Components
- **Buttons:** Primary buttons are Solid Orange (#FF8C00) with White text. Secondary buttons are Ghost-style with an Orange outline or Cream fill and Orange text. Use a slight scale-down transform (0.98) on click to add tactile feedback.
- **Input Fields:** Use a subtle 1px border (#6B665F at 20% opacity). On focus, the border thickens and changes to the Primary Orange.
- **Cards:** White backgrounds on the Cream canvas. No borders; use the soft ambient shadow for definition.
- **Chips/Tags:** Rounded-pill shapes using a 10% opacity version of the Primary Orange with Solid Orange text for high contrast without being overwhelming.
- **Checkboxes & Radios:** When selected, these should be Solid Orange. The transition should be a soft "pop" animation.
- **Progress Indicators:** Use the Primary Orange for the fill and the Neutral Taupe (at 10% opacity) for the track.