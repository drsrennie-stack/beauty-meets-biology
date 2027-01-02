# Voice Studio: compliance notes

1. Project: Refinery voice recording page and listen page. Files: voice/index.html, voice/listen/index.html, voice/voice.css, voice/api.js. Date: January 2, 2027.
2. WCAG 2.2 AA target. Semantic landmarks, one h1, ordered h2s, labeled audio players, aria-live status, 64 px buttons.
3. Contrast (calculated by eye from brand values, main pairs measured): #F4EFE6 on #1A1A1A about 15:1; #E0C8A7 on #211F1D about 10:1; #1A1A1A on #C6A97F about 7.6:1; #FFFFFF on #8E2A22 about 8:1; script text #F4EFE6 on #1A1A1A about 15:1. Pass AA.
4. Keyboard: all controls are real buttons in reading order with a visible focus ring. Not fully walked through by hand.
5. Screen reader: not tested. The full script is readable text.
6. Limits: recording needs Safari or Chrome (Messenger and Facebook's built-in browsers may block the microphone). A list of scripts opens first, with sent ones marked in words as well as color. The script text resizes so the whole script and the buttons fit one phone screen. Tested in Chromium at 375 x 553 and 390 x 664 with a simulated microphone; not tested on a real iPhone.
7. Reviewer: Claude, for Dr. Sharilyn Rennie.

Privacy: recordings go to private storage (Supabase project "Sandbox-Developer", bucket voice-takes). Links carry a key after the # sign; keys and scripts are never in this repo. Staff voices only, no client or student information.
