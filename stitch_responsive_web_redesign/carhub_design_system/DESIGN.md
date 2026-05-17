---
name: Carhub Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#d2dbea'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e6eefe'
  surface-container-high: '#e0e9f8'
  surface-container-highest: '#dae3f2'
  on-surface: '#131c27'
  on-surface-variant: '#5a413b'
  inverse-surface: '#28313c'
  inverse-on-surface: '#eaf1ff'
  outline: '#8f7069'
  outline-variant: '#e3beb6'
  surface-tint: '#b42806'
  primary: '#b42806'
  on-primary: '#ffffff'
  primary-container: '#ff5d39'
  on-primary-container: '#5c0d00'
  inverse-primary: '#ffb4a3'
  secondary: '#595e6b'
  on-secondary: '#ffffff'
  secondary-container: '#dbdfee'
  on-secondary-container: '#5e626f'
  tertiary: '#5b5f62'
  on-tertiary: '#ffffff'
  tertiary-container: '#909497'
  on-tertiary-container: '#292d2f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad2'
  primary-fixed-dim: '#ffb4a3'
  on-primary-fixed: '#3d0600'
  on-primary-fixed-variant: '#8b1900'
  secondary-fixed: '#dee2f1'
  secondary-fixed-dim: '#c2c6d5'
  on-secondary-fixed: '#171c26'
  on-secondary-fixed-variant: '#424753'
  tertiary-fixed: '#e0e3e6'
  tertiary-fixed-dim: '#c3c7ca'
  on-tertiary-fixed: '#181c1e'
  on-tertiary-fixed-variant: '#43474a'
  background: '#f8f9ff'
  on-background: '#131c27'
  surface-variant: '#dae3f2'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 1.5rem
  margin-mobile: 1rem
  section-padding: 5rem
  card-gap: 1.5rem
---

## Brand & Style
The brand personality is authoritative yet accessible, positioning itself as a premium automotive marketplace that prioritizes trust and clarity. The design style is **Corporate / Modern** with a high-performance edge. It utilizes a deep, sophisticated dark mode foundation for hero sections and footers to evoke a sense of luxury and technical precision, while transitioning to a clean, high-utility light mode for complex browsing and data-heavy listings. 

The emotional response should be one of confidence and efficiency. By mixing dark navy tones with energetic orange accents, the interface feels both professional and active, catering to serious buyers and car enthusiasts alike.

## Colors
This design system employs a high-contrast palette designed for clarity and action. 

- **Primary (Orange):** Reserved for primary calls to action, price highlights, and active state indicators. It provides a vibrant contrast against both light and dark backgrounds.
- **Secondary (Dark Navy):** Used for primary backgrounds in hero sections, headers, and footers, as well as for primary text titles.
- **Tertiary (Soft Blue-Grey):** Utilized for section backgrounds and card containers in light mode to provide subtle depth.
- **Neutral (Slate):** Applied to body text and secondary metadata to ensure readability without competing with primary headings.

## Typography
The system uses **Plus Jakarta Sans** across all levels to maintain a modern, friendly, and highly legible appearance. 

The hierarchy is strictly enforced through weight and color:
- **Headlines:** Use a bold weight (700) and the Secondary (Dark Navy) color for maximum impact.
- **Body Text:** Uses a regular weight (400) in Neutral (Slate) for long-form content to reduce eye strain.
- **Labels:** Small, often semi-bold, used for metadata (mileage, fuel type, etc.) to create a dense but readable information architecture within cards.

## Layout & Spacing
The design system utilizes a **12-column fluid grid** for desktop, transitioning to a **single-column stack** for mobile devices. 

- **Sectional Rhythm:** Large vertical padding (80px - 100px) separates major content blocks to provide breathing room.
- **Card-Based Grid:** Car listings are organized in a responsive grid. Desktop uses 3 or 4 columns, Tablet uses 2, and Mobile uses 1.
- **Listing Details:** Within cards, a tight 8px - 12px grid is used to group related car specifications (Year, Transmission, Fuel Type) into a scannable row of icons and text.

## Elevation & Depth
Depth is created through **Tonal Layers** rather than heavy shadows. 

- **Level 0 (Base):** White or Light Grey (#F4F7FA) backgrounds.
- **Level 1 (Cards):** White surfaces with a very soft, 1px neutral border or an extremely diffused ambient shadow (0px 4px 20px rgba(0,0,0,0.05)).
- **Level 2 (Interactive):** Hover states on cards slightly lift the element using a more pronounced shadow to indicate clickability.
- **Dark Mode Hero:** Uses subtle radial gradients behind high-value assets (like cars) to create a focal point without using physical elevation metaphors.

## Shapes
The shape language is consistently **Rounded**, reflecting a modern and approachable brand. 

- **Listing Cards:** Feature a 1rem (16px) corner radius to soften the grid.
- **Buttons:** Follow a standard 0.5rem (8px) radius for a professional look, though secondary "tags" or "chips" may use pill-shapes (full rounding) to distinguish them from primary actions.
- **Input Fields:** Use a 0.5rem (8px) radius to match the button style, ensuring a unified form-language.

## Components
- **Primary Buttons:** Solid Orange (#FF5D39) background with white text. Use bold weight and centered alignment.
- **Secondary Buttons:** Transparent background with an Orange or Dark Navy border (Ghost style).
- **Listing Cards:** Top-heavy with a large car image (aspect ratio 4:3 or 16:9), followed by a title, price in bold orange, and a bottom row of grayed-out icons for vehicle specs.
- **Filter Chips:** Small, rounded-pill containers with light grey backgrounds. Active states switch to primary orange background or border.
- **Input Fields:** Minimalist design with a subtle 1px border. In dark mode (search bar), inputs use a semi-transparent white overlay to maintain visibility against navy backgrounds.
- **Price Tags:** Always highlighted using the Primary color or a heavy weight to ensure the most critical information for the user stands out immediately.