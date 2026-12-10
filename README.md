# Refinery Aesthetics: Beauty Meets Biology Recording Studio

Live page: https://drsrennie-stack.github.io/beauty-meets-biology/

One link for every script in the series. The presenter chooses a script from the library, the page shows the words and highlights each one, records the camera and microphone, and lets her download the take. Nothing is uploaded anywhere. Recordings stay on the device until they are downloaded.

## Files

- `index.html`: the studio page.
- `scripts.js`: the script library. Every script and its status lives here.
- `compliance-notes.md`: accessibility notes.

## Script statuses

| Status | Meaning |
|---|---|
| Draft | Still being written or checked. Practice only. |
| Ready to record | Approved wording, waiting for a recording. |
| Recorded | A take has been sent back. |
| Approved | The finished video is approved. |
| Posted | The video has run. The date shows on the page. |

A script stays in the library after it is posted, so it can be recorded again later.

## Add or change a script

1. Open `scripts.js` on GitHub and press the pencil to edit.
2. To add a script, copy one whole block, from its opening `{` to its closing `},`, and paste it at the end of the list, before the final `];`.
3. Give it a new `id` (short, no spaces, for example `ep3`), a `title`, a `file` name, a `status`, today's date in `updated`, and one sentence per entry in `lines`.
4. To change a status, change the word after `"status":` to one of the five statuses above. For Posted, also add `"posted": "2027-01-05",` with the real date.
5. Press Commit changes. The live page updates in about a minute.

Keep every line inside straight double quotes, with a comma after each line except the last one in a list.

## Use

Text the live link to the presenter. On a phone or computer: choose a script, press Turn on camera, choose Allow, press Practice to rehearse, then Record. Download the video and the timing file and send both back.

The page asks search engines not to list it (noindex). It holds scripts only, no client information.
