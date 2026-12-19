# RS Titanium

Rahul Sinha’s responsive profile card for the AveFold assignment. Built with OpenAI Codex using HTML, CSS and JavaScript.

## Open the card

Open [index.html](index.html) in a browser. Keep [assets](assets/) beside it. The page works offline, including the QR code and contact download. The external social profiles and résumé viewer need a connection.

## Try it

- Move a pointer across the front to tilt the card and move the spotlight across the engraving. The pool of light beneath the card follows the movement.
- Switch themes using the sun or moon. The initial theme follows the device, and the browser remembers a manual selection when storage is available.
- Click or tap the card to reveal the email, social profiles and QR code. Drag or flick the card horizontally to turn it with a spring. Use the flip hint with the keyboard, or press **Escape** to return.
- Choose **Save contact** on either side to download a vCard. Scan the code from another device to get the same contact details.
- Choose **Share card** for the native share sheet, clipboard or manual copy. A hosted page shares its URL without query parameters or fragments. Local files and localhost share the public contact details.
- Select the email to copy it. If clipboard access is blocked, the address is selected for manual copying.

## Implementation

The [design system](DESIGN.md) defines the typography, metal finishes and motion. The two sides occupy the same grid cell. Each uses a separate decorative texture with live text, links and controls. A temporary, non-interactive layer shares the same geometry during the circular theme reveal. The mask starts at the switch and reverses on a second press. Reduced motion skips the wipe, rotation and tilt.

The theme icon follows the [Classic reference](https://toggles.dev/toggles/classic). All artwork and contact data are local. The sample details in the design previews have been replaced on the working page.

## Browser tests

The [regression checks](tests/profile.cjs) use Node.js and Playwright. With Playwright and its browser binaries installed, run `node --test tests/profile.cjs`. To run one engine, use `BROWSER=webkit node --test tests/profile.cjs` or substitute `chromium` or `firefox`.

The checks cover both faces at 11 viewport sizes, fixed control positions, theme persistence, reduced motion, flipping, Escape, clipboard success and failure, and the downloaded vCard. Additional design checks compared the 896 × 560 and 390 × 810 layouts with the approved previews, including the circular reveal at 1× and 2× pixel density.

## Updating contact details

Keep the displayed details in `index.html` and [Rahul-Sinha.vcf](assets/Rahul-Sinha.vcf) in sync. The local file download is generated from the page because WebKit can open a local vCard as plain text. When the contact changes, regenerate the QR with `qrencode -t PNG -l M -m 4 -s 8 -r assets/Rahul-Sinha.vcf -o assets/contact.png` and check that it scans.

The résumé opens in Google Drive in a new tab. Drive controls viewer downloads. Keep the PDF outside the project.
