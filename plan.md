# Add an 11th Theme — Chrome Storm

Update the existing portfolio theme switcher by adding one new theme named **Chrome Storm**.

Do not modify, remove or rename any of the existing 10 themes. This must be an additional 11th theme that integrates seamlessly with the existing global theme system.

## 1. New Theme: Chrome Storm

Use these six HEX colors exactly as provided:

| Color | HEX | Usage |
|---|---|---|
| Deep Charcoal | `#101316` | Main website background |
| Dark Graphite | `#282D32` | Navbar, cards and secondary surfaces |
| Slate Gray | `#505361` | Borders, panels and structural accents |
| Steel Gray | `#858F99` | Secondary accents, icons and supporting text |
| Silver | `#C1CAD2` | Highlights, subtitles and secondary text |
| Chrome White | `#F1F4F6` | Main headings and primary text |

## 2. Theme Design Direction

Create a premium monochromatic metallic aesthetic inspired by chrome, brushed steel and graphite.

The overall appearance should feel:

- Sophisticated and professional.
- Minimalist and modern.
- Premium and refined.
- Deep charcoal with layered graphite surfaces.
- Balanced silver and steel-gray accents.
- Clean typography with strong contrast.

Avoid excessive metallic gradients, shiny chrome effects, neon styling, glowing borders and distracting visual effects.

## 3. Global Theme Integration

When Chrome Storm is selected, apply its six colors across the entire portfolio:

- Navbar and navigation links.
- Hero section and profile image frame.
- Headings and highlighted text.
- About section.
- Skills and technology badges.
- Experience and timeline.
- Project cards and buttons.
- Education and certifications.
- Contact section and forms.
- Footer.
- Photo gallery and lightbox.
- Dropdowns and floating overlays.
- Background decorations, borders and dividers.
- Hover, active and focus states.
- Scrollbars and interactive elements.

Use the existing centralized CSS variables and global theme architecture. Do not hardcode colors separately in individual components.

## 4. Theme Selector Update

- Add Chrome Storm as the 11th option in the existing navbar theme dropdown.
- Display its name and a preview of all six colors.
- Ensure its selection indicator works correctly.
- Preserve the existing dropdown design and functionality.
- Ensure the new option works on desktop, tablet and mobile.

## 5. Signature Accent Compatibility

Keep the existing shared signature accent `#1EFFA2`.

Use it selectively for:
- Primary CTA buttons.
- Important highlighted words.
- Interactive hover states.
- Timeline points.
- Active navigation indicators.
- Cursor details and selected icons.

Maintain a restrained balance between the monochromatic Chrome Storm palette and the mint signature accent. Do not allow the mint accent to overpower the graphite and silver theme.

## 6. Persistence and Verification

- Ensure Chrome Storm can be saved as the visitor's selected theme in localStorage.
- Restore it correctly after refreshing the page.
- Ensure switching between Chrome Storm and the other 10 themes works instantly without reloading.
- Test every section and interactive component.
- Verify that no colors from the previously selected theme remain after switching.
- Ensure responsive behavior remains correct across mobile, tablet and desktop.

## Strict Implementation Requirements

- Keep all existing 10 themes unchanged.
- Add Chrome Storm as theme number 11.
- Do not change any of the supplied HEX values.
- Do not remove the `#1EFFA2` signature accent.
- Do not change website content, layout or functionality unnecessarily.
- Do not introduce additional colors.
- Do not rebuild the theme switcher.

**Final objective:** Add Chrome Storm as a fully functional 11th theme, delivering a premium graphite-and-silver appearance while preserving the existing theme system, signature accent, responsiveness and all current functionality.