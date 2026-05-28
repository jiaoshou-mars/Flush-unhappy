---
name: Emotional Purification System
colors:
  surface: '#fbf9f1'
  surface-dim: '#dcdad2'
  surface-bright: '#fbf9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f4ec'
  surface-container: '#f0eee6'
  surface-container-high: '#eae8e0'
  surface-container-highest: '#e4e3db'
  on-surface: '#1b1c17'
  on-surface-variant: '#584145'
  inverse-surface: '#30312c'
  inverse-on-surface: '#f3f1e9'
  outline: '#8c7075'
  outline-variant: '#dfbec4'
  surface-tint: '#b22156'
  primary: '#b22156'
  on-primary: '#ffffff'
  primary-container: '#ff5e8e'
  on-primary-container: '#65002a'
  inverse-primary: '#ffb1c1'
  secondary: '#006a68'
  on-secondary: '#ffffff'
  secondary-container: '#9deeeb'
  on-secondary-container: '#0a6e6c'
  tertiary: '#695e35'
  on-tertiary: '#ffffff'
  tertiary-container: '#b9ab7b'
  on-tertiary-container: '#493f19'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9df'
  primary-fixed-dim: '#ffb1c1'
  on-primary-fixed: '#3f0018'
  on-primary-fixed-variant: '#8f003f'
  secondary-fixed: '#a0f1ee'
  secondary-fixed-dim: '#84d4d1'
  on-secondary-fixed: '#00201f'
  on-secondary-fixed-variant: '#00504e'
  tertiary-fixed: '#f2e2ae'
  tertiary-fixed-dim: '#d5c694'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#504620'
  background: '#fbf9f1'
  on-background: '#1b1c17'
  surface-variant: '#e4e3db'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  stack-gap: 12px
  section-margin: 48px
---

## Brand & Style

The design system is centered on the concept of "emotional purification" through a playful, ritualistic metaphor. It aims to transform the heavy burden of negative emotions into something light, manageable, and eventually, disposable. The target audience is young adults seeking a digital "safe space" to vent and reset.

The visual style is a blend of **Glassmorphism** and **Tactile/Claymorphism**. It utilizes soft, pillowy volumes and translucent surfaces to create an environment that feels both high-tech and incredibly gentle. The aesthetic avoids clinical coldness in favor of a "game-like" interface where every interaction feels like a satisfying, tactile reward. The overall mood is healing, whimsical, and deeply comforting.

## Colors

The palette is a collection of "healing pastels" designed to lower cortisol levels and spark joy.

- **Primary (Strawberry Pink):** Used for main actions (the "Flush" button) and critical highlights. It represents the energy of transformation.
- **Secondary (Mint Green):** Represents freshness and the "after-flush" feeling of cleanliness.
- **Tertiary (Soft Yellow):** Used for warm accents and light-hearted details.
- **Background (Cream/Neutral):** A soft, off-white base that is easier on the eyes than pure white, providing a cozy, parchment-like foundation.
- **Sky Blue:** Used for water-related metaphors and background gradients to provide depth and a sense of openness.

Backgrounds should utilize soft radial gradients blending Cream into Sky Blue or Pink to create a dreamlike atmosphere.

## Typography

Typography in the design system focuses on legibility and a "friendly" personality. 

**Plus Jakarta Sans** is used for headlines to provide a modern, geometric, yet soft appearance. For Chinese characters, use a high-quality Rounded Sans-Serif (like **PingFang SC Rounded**) to maintain the "squishy" and approachable vibe.

- **Headlines:** Should be bold and impactful, often appearing in a dark plum or deep gray rather than pure black to keep the mood soft.
- **Body Text:** Uses **Be Vietnam Pro** for its contemporary and warm character, ensuring that even longer descriptions feel like a friendly letter.
- **Short Phrases:** The system is optimized for 4-6 character Chinese phrases, which should be given ample letter spacing to feel airy and "unhurried."

## Layout & Spacing

The layout follows a **fluid-to-fixed** hybrid model. On mobile, elements use a 24px safe margin. On desktop, content is contained within a "card-like" central stage to mimic a handheld gaming device or a ritualistic altar.

- **Philosophy:** Spatial breathing. Never crowd the interface. Use generous white space (or "cream space") to separate the stages of the ritual.
- **Grid:** A simple 8px rhythmic grid governs all padding and margins. 
- **Reflow:** Components should stack vertically on mobile, but transition to a side-by-side "Process Map" on desktop, emphasizing the journey from "Unhappy" to "Clean."

## Elevation & Depth

Depth is the core differentiator of the design system. It uses three distinct layers:

1.  **Background Base:** Soft radial gradients with very large (200px+) blurs.
2.  **The Stage (Glassmorphism):** Main content areas use a "Frosted Cream" effect—semi-transparent white (#FFFFFF80) with a 20px backdrop blur and a thin, 1px white inner border to catch the "light."
3.  **The Objects (Claymorphism):** Buttons and interactive icons should look like physical, "squishy" objects. This is achieved using two shadows:
    *   An **outer ambient shadow**: Large, soft, and tinted with the primary color (e.g., Pink shadow for pink buttons).
    *   An **inner highlight**: A white semi-transparent top-inner-shadow to give the element a 3D, extruded volume.

## Shapes

The design system strictly avoids sharp corners. Everything is "friendly-to-the-touch."

- **Containers:** Use `rounded-xl` (1.5rem / 24px) to create a safe, cradled feel.
- **Buttons:** Always fully rounded (pill-shaped) or use `rounded-lg` (1rem / 16px) for larger blocks.
- **Input Fields:** Use a distinctive "concave" look, appearing slightly recessed into the surface.
- **Sticker-style elements:** Floating labels or badges should have a slightly irregular "hand-cut" feel or a thick white outline to mimic physical stickers.

## Components

### Buttons
- **Primary Flush Button:** High-saturation Pink, pill-shaped, with a subtle 3D "press" animation.
- **Secondary Actions:** Mint or Light Blue with glassmorphic backgrounds.

### Input Fields
- Large text areas for venting should feel like a soft "well" on the page. Use a light cream background with an inner shadow to suggest depth.

### Chips/Tags
- Used for "Emotion Labels." These should look like colorful candies or soft pebbles. When selected, they should "glow" with their representative color.

### The "Purification Card"
- A central component that generates a report. Use a sticker-style layout with "stamps" (3D claymorphic icons) that signify the successful flush.

### Progress Ritual
- Avoid standard progress bars. Use a "Water Level" or "Filling Tank" metaphor with animated liquid physics to represent the purification process.

### Interactive "Clay" Accents
- Small 3D-rendered icons (bubbles, a smiling toilet mascot, floating hearts) that react with a "jiggle" animation when the user hovers or taps.