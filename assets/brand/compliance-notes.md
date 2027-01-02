# Accessibility compliance notes: Refinery website new look

1. **Project:** Refinery Aesthetics website, new logo, font and light effect. Files: `refinery-look.css`, `refinery-logo-light.webp`, used on all 10 published pages. Date: January 2, 2027.
2. **Standard:** WCAG 2.2 AA targeted. This note covers only what the new look changed (color, type, layout), not a full site audit.
   - 1.4.3 Contrast: met, see table. Body text reaches AAA on dark sections.
   - 1.4.10 Reflow: no sideways scrolling at 390 or 927 px on the live pages checked.
   - 2.3.3 Motion: the light effect is still; no new animation.
   - 1.3.1 and 2.4.7: page structure, skip link and focus outlines are unchanged.
3. **Color contrast audit** (the light effect is measured at its brightest or darkest point)

   | Text | Color | Background | Ratio |
   |---|---|---|---|
   | Champagne on black | #e0c8a7 | #1a1a1a | 10.77 |
   | Champagne on brightest light | #e0c8a7 | #383735 | 7.35 |
   | White on brightest light | #faf8f4 | #383735 | 11.21 |
   | Button text on champagne | #1a1a1a | #e0c8a7 | 10.77 |
   | Small heading on cream, darkest shade | #6e5527 | #e4ddd3 | 5.21 |
   | Gold heading word on cream, darkest shade (large text, needs 3) | #8a6d3b | #e4ddd3 | 3.60 |
   | Muted text on cream, darkest shade | #5f574f | #e4ddd3 | 5.26 |
4. **Keyboard:** the phone menu opens and reports its state. A full keyboard pass was not repeated.
5. **Screen reader:** not tested with a screen reader for this change.
6. **Known limitations:** the big homepage logo is a background image; the header logo link already names the business. Kajabi form and Cherry widget styles are set by those companies.
7. **Reviewer:** Claude, automated and visual checks. Human review pending.
