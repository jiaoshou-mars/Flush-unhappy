---
name: Emotional Hearth
colors:
  surface: '#fff8f7'
  surface-dim: '#f5d2d0'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ef'
  surface-container: '#ffe9e8'
  surface-container-high: '#ffe1e0'
  surface-container-highest: '#fddad9'
  on-surface: '#291716'
  on-surface-variant: '#5e3f3e'
  inverse-surface: '#402b2a'
  inverse-on-surface: '#ffedeb'
  outline: '#926e6d'
  outline-variant: '#e8bcbb'
  surface-tint: '#bf0029'
  primary: '#bb0028'
  on-primary: '#ffffff'
  primary-container: '#e80535'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb3b1'
  secondary: '#5f5f59'
  on-secondary: '#ffffff'
  secondary-container: '#e4e3db'
  on-secondary-container: '#65655f'
  tertiary: '#4b605c'
  on-tertiary: '#ffffff'
  tertiary-container: '#647974'
  on-tertiary-container: '#f4fffb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad8'
  primary-fixed-dim: '#ffb3b1'
  on-primary-fixed: '#410007'
  on-primary-fixed-variant: '#92001d'
  secondary-fixed: '#e4e3db'
  secondary-fixed-dim: '#c8c7bf'
  on-secondary-fixed: '#1b1c17'
  on-secondary-fixed-variant: '#474742'
  tertiary-fixed: '#d1e7e2'
  tertiary-fixed-dim: '#b5cbc6'
  on-tertiary-fixed: '#0b1f1c'
  on-tertiary-fixed-variant: '#364b47'
  background: '#fff8f7'
  on-background: '#291716'
  surface-variant: '#fddad9'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  button-text:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.02em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  element-gap: 16px
  section-margin: 48px
  touch-target: 48px
---

## Brand & Style

The design system is centered on the concept of "Emotional Alchemy"—transforming heavy, unhappy thoughts into light, manageable experiences through a tactile and safe digital environment. The brand personality is deeply empathetic, acting as a supportive companion rather than a clinical tool. It balances playfulness with serenity to reduce the friction of emotional venting.

The visual style is **Claymorphism**. This approach uses soft, rounded 3D shapes, inner shadows to create volume, and diffused outer shadows to suggest a floating, weightless quality. The UI should feel "squishy" and interactive, inviting users to touch, press, and release. By moving away from flat, rigid structures, the design system evokes a sense of physical comfort and safety.

## Colors

The palette is anchored by a vibrant, "Heart-Warm Red" (#FF2442), which symbolizes vitality and the courage to face emotions. Unlike aggressive reds, this shade is softened by its orange undertones, making it feel energetic yet approachable. 

The background uses a "Creamy Silk" (#FFFDF5) instead of pure white to reduce eye strain and provide a more organic, paper-like warmth. "Healing Mint" (#E0F7F1) and "Optimistic Yellow" (#FFF59D) serve as secondary accents for success states, highlights, and categorization, ensuring the interface remains bright and encouraging. Text is rendered in a warm dark charcoal to maintain legibility without the harshness of pure black.

## Typography

The design system exclusively utilizes **Plus Jakarta Sans** for its inherently soft terminals and modern, friendly proportions. The typography is designed to be highly legible and "bubbly" without losing professional clarity.

Headlines should use tight letter spacing and heavy weights to emphasize the clay-like, impactful nature of the brand. Body text is given generous line height (1.6) to create a "breathing" effect on the page, ensuring that long-form venting or reading feels effortless. Avoid using all-caps for labels; instead, use sentence case or title case to maintain a conversational and gentle tone.

## Layout & Spacing

The layout philosophy follows a **"Cushioned Grid"** model. It uses a 12-column fluid system for desktop and a single column for mobile, but with significantly larger internal padding and margins than standard enterprise apps. The goal is to avoid information density; white space (or rather, "creamy space") is treated as a functional element that provides emotional relief.

Elements should never feel "stuck" to the edges. Use large gutters (24px+) to allow the claymorphic shadows to breathe. Components should be centered and grouped in soft "islands" of content rather than rigid, edge-to-edge blocks.

## Elevation & Depth

Depth is the primary communicator of hierarchy in this design system. We use a multi-layered shadow technique to achieve the **Claymorphism** effect:

1.  **Outer Shadows:** Use two layers of shadows. One small, slightly darker shadow for definition, and one large, very blurry, low-opacity shadow tinted with the primary color to create a "glow" and a floating effect.
2.  **Inner Shadows (The "Clay" Effect):** Apply subtle light inner shadows on the top-left and dark inner shadows on the bottom-right of elements to give them a 3D, tactile volume.
3.  **Active States:** When a button or card is pressed, the outer shadow should shrink, and the inner shadows should deepen, mimicking the physical compression of clay or foam.
4.  **Recessed Layers:** For input fields and "wells," use only inner shadows to make the element look like it has been pressed into the background surface.

## Shapes

The shape language is strictly **Ultra-Rounded**. There are no sharp corners in this design system. 

The base radius for standard components is 1rem (16px), but the system leans heavily toward "pill" shapes for buttons and large containers (2rem+). Circles are used for avatars and status indicators to reinforce the "soft" brand identity. This lack of sharp edges is a psychological cue for safety and approachability, reducing the perceived "threat" or stress of the interface.

## Components

### Buttons
Primary buttons use the Warm Red (#FF2442) with white text. They must feature the claymorphic inner/outer shadow stack. The "hover" state should slightly increase the element's size (scale: 1.02), and the "active" state should scale it down (scale: 0.95) to simulate physical squishiness.

### Cards
Cards are the primary container for thoughts and vents. They should have a large radius (24px) and a soft Healing Mint or Gentle Yellow background to differentiate between different emotional categories. Shadows should be extra-diffused to make them look like they are hovering over the Creamy Silk background.

### Input Fields
Inputs should look like "pressed" surfaces. Use an inner shadow to create a recessed effect. The focus state should highlight the border with a soft 2px stroke of the primary red and a very light red outer glow.

### Chips & Tags
Chips are fully pill-shaped. They use low-saturation versions of the secondary colors (Mint/Yellow) with slightly darker text for contrast. They serve as soft labels for "Feelings" or "Categories."

### Interaction: The "Flush" Action
A unique component for this system is the "Flush" button—a large, circular, highly tactile button used to release an unhappy thought. It should have the most dramatic claymorphic depth and a satisfying animation (haptic feedback on mobile) when triggered.