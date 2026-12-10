# Accessibility compliance notes

1. **Project:** Beauty Meets Biology Recording Studio (Refinery Aesthetics). File covered: `beauty-meets-biology-recording-studio.html`. Date: December 9, 2026.
2. **Standard:** WCAG 2.2, level AA targeted, AAA contrast where achievable.
   - 1.3.1 Info and relationships: landmarks (header, main), one h1, h2 per panel, ordered lists, fieldset and legend for the script choice. Met.
   - 1.4.3 / 1.4.6 Contrast: see audit below. Met at AAA for body text.
   - 2.1.1 Keyboard: every control is a native button, radio, link, summary or textarea. Right and left arrow keys move the script. Met.
   - 2.4.1 Bypass blocks: skip link. Met.
   - 2.4.7 / 2.4.11 Focus visible: 3px white outline with offset. Met.
   - 2.5.8 Target size: controls are at least 48px tall. Met.
   - 3.3.2 Labels: textarea has a label via for and id; download links carry the take number in their accessible names. Met.
   - 4.1.3 Status messages: status line and current line are announced through polite live regions. Met.
   - 2.3.3 Motion: the only transition is disabled unless the user has no reduced motion preference. Met.
3. **Color contrast audit**
   | Text | Background | Ratio | Result |
   |---|---|---|---|
   | #F4EFE6 body | #1A1A1A page | 15.2:1 | AAA |
   | #F4EFE6 body | #242220 panel | 13.8:1 | AAA |
   | #D8D2C6 small text | #242220 | 10.6:1 | AAA |
   | #DCC48E headings | #242220 | 9.4:1 | AAA |
   | #C8A96E eyebrow | #1A1A1A | 7.7:1 | AAA |
   | #1A1A1A button text | #C8A96E | 7.7:1 | AAA |
   | #FFFFFF | #8E2A22 Record button | 8.6:1 | AAA |
   | #FFFFFF script line | #121212 prompter | 18.7:1 | AAA |
   Ratios are calculated values, not instrument measurements.
4. **Keyboard flow verified (automated browser test):** skip link, script choice, Back one line, Next line, Turn on camera, Practice, Record, Stop, text size, Change the wording, takes and downloads. Arrow keys advance the script while recording.
5. **Screen reader testing:** not yet run with a screen reader. Structure and live regions were checked in code only.
6. **Known limitations and plan:** a recorded take has no captions (it is raw footage for editing; captions are burned in on the finished video). The camera preview is visual only; the microphone level is exposed as a meter. The page needs a browser with camera recording (Chrome or Edge on a computer when opened as a file). A screen reader pass with VoiceOver is still owed.
7. **Reviewer:** Claude, for Dr. Sharilyn Rennie. Human review pending.

## Update: December 10, 2026 (Refinery cream, black and gold restyle; phone layout)

Files covered: beauty-meets-biology-recording-studio.html and studio-repo/index.html (same page). Target: WCAG 2.2 AA, AAA contrast where achievable.

### Color contrast audit (new palette)

| Text | Background | Ratio | Result |
|---|---|---|---|
| Ink #1A1A1A body text | Cream page #F4EFE6 | 15.2:1 | Pass AAA |
| Ink #1A1A1A body text | Card #FBF8F2 | 16.4:1 | Pass AAA |
| Bronze #5C4718 legends, links, list numbers | Card #FBF8F2 | 8.3:1 (7.7:1 on cream) | Pass AAA |
| Soft gray #4A4640 small text, script lines | Card #FBF8F2 | 8.8:1 | Pass AAA |
| Ink #1A1A1A current script line | #EFE6D3 | 14.0:1 | Pass AAA |
| White and cream header text | Ink #1A1A1A | 15.2:1 or higher | Pass AAA |
| Light gold #DCC48E header accents | Ink #1A1A1A | 10.2:1 | Pass AAA |
| White button text | Ink #1A1A1A | 17.4:1 | Pass AAA |
| Ink text on Next line button | Light gold #DCC48E | 10.2:1 | Pass AAA |
| White text on Record button | Maroon #7A1F1F | 10.3:1 | Pass AAA |
| Teleprompter: white, #D8D2C6, said words #B9B1A2 | #121212 | 8.8:1 or higher | Pass AAA |
| Highlighted word: ink | Light gold #DCC48E | 10.2:1 | Pass AAA |

Focus indicator: 3px ink outline plus light gold ring, visible on cream, white and black areas.

### Verified on December 10, 2026

- Automated browser test (Chromium, simulated camera) at 1280 px and at 390 px phone width: page loads with no script errors, no sideways scrolling at 390 px, camera turns on, Practice highlights words.
- Reduced motion: button lift and smooth scroll are off when the device asks for reduced motion.
- Structure unchanged: skip link, one h1, h2 per panel, fieldset and legend groups, label for every input, live regions for status.

### Known limitations

- Not yet tested on a real iPhone or Android phone, or with a screen reader (VoiceOver, NVDA). Remediation: Dr. Rennie or Megan to try the hosted link on a phone; screen reader pass still owed.
- iPhone Safari records .mp4; some Android browsers record .webm. Both are accepted for editing.
- The camera only works on a secure (https) address such as GitHub Pages, or from a file opened in Chrome or Edge on a computer.

Reviewer: Claude (automated checks); human review pending.

## Update: December 10, 2026 (script library)

Files covered: index.html, scripts.js. The script picker is now a library grouped by status.

- Each script is a radio button in one fieldset with a legend. Group headings and status badges are text, so status never depends on color alone (Draft also uses a dashed border).
- Choosing a script announces its name and status through the live region, and a status note under the list explains what the status means for that script.
- Contrast: badge text ink #1A1A1A on white 17.4:1 and on light gold #DCC48E 10.2:1; draft badge #4A4640 on white 9.3:1; white on ink 17.4:1; draft warning text #7A1F1F on white 10.3:1. All pass AAA.
- Tested in Chromium at 1280 px and 390 px with a simulated camera: no script errors, no sideways scrolling, keyboard arrow keys move between scripts.
- Still owed: real phone test and a screen reader pass.
