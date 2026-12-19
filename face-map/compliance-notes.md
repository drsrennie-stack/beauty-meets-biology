# Compliance notes: "Where are your lines?" face map

1. Project: Refinery Aesthetics, Beauty Meets Biology. File: where-are-your-lines.html. Date: December 19, 2026.
2. Target: WCAG 2.2 AA (AAA contrast where possible). Semantic landmarks (main, sections, header), one h1, h2/h3 in order, skip link, aria-live answer panel, aria-pressed on area buttons, every face dot is a labeled button (44px target), the same four areas repeated as text buttons under the face, visible gold focus ring, prefers-reduced-motion turns off the pulse and fade-in.
3. Contrast (on #1A1A1A unless noted): body #F4EFE6 15.2:1 pass AAA; gold #D9BB7C 9.4:1 pass AAA; soft text #D0CDC8 11.0:1 pass AAA; on panel #242424 gold 8.4:1, soft text 9.8:1 pass AAA; button text #1A1A1A on gold 9.4:1 pass AAA; credit #A6A39E about 6.9:1 pass AA (small print).
4. Keyboard: skip link, face dots, area buttons, Next button, Book online, Try another spot, phone link. Focus moves to the next control after each reveal.
5. Screen reader: checked by structure only (headless Chrome render). Not yet tested with VoiceOver or NVDA.
6. Known limits: the photo needs alt text decided once Brianna's image is in (currently decorative, areas are named by the buttons). Edit mode (#edit) dragging is pointer-only; positions can also be typed into the settings.
7. Reviewer: Claude (draft). Dr. Rennie to confirm.
