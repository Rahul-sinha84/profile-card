# RS Titanium

**Design review 02 · Personal profile card · Approved for implementation**

The current design uses a softly lit studio wall, a textured floor and a floating shadow in both themes. The earlier previews show the original backdrop.

The [working page](index.html) uses the approved name, role and skills, plus the supplied public email and social profiles. The static previews below retain their illustrative email and QR pattern. The working QR and download both carry the same vCard.

[Visual guide](design/RS-Titanium.pdf) · [Desktop front](design/previews/front.png) · [Desktop back](design/previews/reverse.png) · [Mobile front](design/previews/mobile.png) · [Mobile back](design/previews/mobile-back.png)

[Theme transition storyboard](design/previews/transition.png) · [Classic toggle reference](https://toggles.dev/toggles/classic)

## Purpose and content

A visitor can identify Rahul Sinha, read his role and three skills, and save his contact details without turning the card over. The reverse supports copying, scanning and visiting social profiles.

| Item | Review copy | Before release |
| --- | --- | --- |
| Name and mark | Rahul Sinha · RS | Confirm the stylised monogram |
| Role | Software Engineer | Confirm wording |
| Skills | TypeScript / React / Node.js | Confirm all three |
| Contact | rahul@example.com · GitHub · LinkedIn | Replace email and supply public profile URLs |
| QR | Illustrative pattern | Encode the approved public contact details and test on two devices |

The previews are static artwork. Use the dimensions below for the final responsive layout. Keep type and interactive controls as live elements. Use only confirmed public data for contact export, QR and links. Omit any missing social link.

## Composition

One centred group with the card, an action row and space for feedback. The theme switch sits outside this group, at the page’s upper right. Preserve a clear path to Save contact on both faces.

| Measurement | Wide layout | Compact layout |
| --- | --- | --- |
| When to use | Available card width at least 520 px | Below 520 px or when contact text needs more room |
| Page inset | 32 px | 20 px, falling to 16 px below 360 px |
| Card | Up to 640 × 356 px | Centred, 320 × 480 px at a 390 px viewport, shrink to available width |
| Front | Landscape, approximately 1.8 to 1 | Portrait, 2 to 3 with mark above the name and skills |
| Reverse | Same footprint, two columns | Same portrait frame, QR above the contact actions |
| Corner radius | 28 px | 16 px |
| Inner padding | 32 px | 20 px, minimum 16 px |
| Card to actions | 36 px | 24 px |
| Theme switch inset | 24 px | 16 px plus safe area |

Use a 4 px spacing unit with steps of 4, 8, 12, 16, 24, 32 and 48 px. Align the front mark, name, role and skills on one left edge. Place the monogram at the top and group the other three lines near the bottom. Give the name and role 4 px separation and leave 16–24 px before the skills. The skill separators are decorative. Keep each skill together and allow wrapping.

Size both faces together. If larger type or wrapped text needs extra height, use the taller face for both. Keep the frame, rotation axis and action row fixed throughout a flip. On the portrait front, sweep the foil from the top into the right edge above the name. On the reverse, place the mark and name above the QR plate. Follow with the caption, a divider, email and social links. Long emails may wrap. Reserve room for the longer reverse label on both sides. Stack both sets of buttons at the same breakpoint if needed. Allow vertical scrolling on short screens, large text or zoom. Leave at least 16 px between the switch and the content.

## Colour

| Role | Silver | Graphite |
| --- | --- | --- |
| Page | #E6EDF7 | #14161D |
| Brushed metal base | #CDD0D7 | #35373F |
| Lettering, icons and secondary outline | #181A20 | #F7F8FB |
| Primary fill and status panel | #12141A | #F8F9FC |
| Primary label and status text | #FFFFFF | #101218 |
| Keyboard focus | #1746BB | #A8CCFF |
| Primary hover | #2D3039 | #E0E6EF |
| Secondary hover | #D6DFEC | #2B303A |
| Error message on page | #942039 | #FFB6C1 |
| QR ink and plate | #000000 on #FFFFFF | #000000 on #FFFFFF |

Calculated contrast for lettering against flat metal is 11.26∶1 in silver and 11.17∶1 in graphite. Primary labels reach 18.41∶1 and 17.78∶1. Check the rendered extremes of grain, light and motion separately. Aim for at least 4.5∶1 for small text and 3∶1 for controls and focus indicators.

## Artwork and depth

- Use a forward-leaning interlocked RS mark with open cuts, about 13% of the card width. Preserve its proportions. The mark carries the identity in place of a portrait.
- Run a fine horizontal brush across the metal. A 1 px light bevel and a recessed inner edge define its thickness. Illuminate from the upper left.
- Engrave a flowing S-shaped ribbon of fine lines on the right. Confine arctic blue #A7CBFF, lilac #D1BDF5 and champagne #F3DFC4 highlights to that pattern. Fade out before the lettering. Reduce it to the far edge on the back.
- For silver, use a contact shadow 4 px down with 8 px blur at 20% ink and an ambient shadow 20 px down with 40 px blur at 22% ink. For graphite, use black at 40% and 48%. Reduce both offsets and blur by a third on phones.
- Keep a matte white QR plate in both modes, 12 px outside radius, 144–192 px wide with a clear margin of four modules on every side. Keep the modules square and fully opaque. Never apply foil, grain or glare to the code.

## Typography

Prefer the installed Helvetica Neue family, then Arial or the system sans. Use Menlo, then Consolas or the system monospace for the skills. Use system fallbacks without distributing font files. Sizes below are font size / line height in CSS pixels. Interpolate between widths.

| Use | Wide | Compact | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Profile name | 48 / 52 | 37 / 42 | 500 | −0.04 em |
| Contact name | 42 / 48 | 30 / 36 | 500 | −0.04 em |
| Role | 22 / 28 | 19 / 24 | 400 | −0.015 em |
| Skills | 16 / 22 | 13 / 18 | 400 mono | Normal |
| Contact and social links | 18 / 24 | 16 / 22 | 400 | Normal |
| Buttons | 16 / 20 | 16 / 20 | 500 | Normal |
| Caption and feedback | 14 / 20 | 14 / 20 | 400 | Normal |

## Controls and feedback

Use 20 px outline icons with round joins and a consistent 1.75 px stroke. Use 8 px between icon and text. Pills are 48 px high with 20 px horizontal padding, a 12 px gap and a 1.5 px secondary outline. Interactive targets are at least 44 × 44 px. Show a 3 px focus ring with 3 px clearance. Give text links a visible underline on hover and focus.

| Control | Action | Feedback and fallback |
| --- | --- | --- |
| Person plus · Save contact | Offer Rahul-Sinha.vcf on either side | A download is not confirmation of an import. On failure keep the address available and offer Copy email. |
| Card surface or rotate-arrow hint | Reveal the contact side on click, tap or horizontal swipe | The hint reads Click card to flip or Tap card to flip. It is also a keyboard button. Contact links, email and QR have their own hit areas. Escape returns to the front. |
| [Classic](https://toggles.dev/toggles/classic) · 24 px glyph in a fixed 44 px target | Show a filled sun in light mode and a crescent in dark mode, without a visible outer ring | Name the action Switch to dark mode or Switch to light mode. Start with system preference, remember explicit choices and tolerate unavailable storage. |
| Overlapping sheets · Copy email | Copy the visible email | Replace the icon with a check and show Email copied for two seconds. If blocked, expose selectable text with Select and copy this email. |
| Outward arrow · GitHub or LinkedIn | Open the confirmed profile | Use real links with descriptive names. Keep the visible label on touch. |
| Scan to save | Scan the same contact data from a second device | The Save contact button offers the equivalent action on this device. |

Keep feedback in a reserved area below the controls and announce it once. Do not shift the card when a status message appears. Use a logical keyboard order, hide the inactive face from assistive technology and remove its links from the tab sequence. Keep all actions usable without hover, dragging or device sensors.

## Motion

Both colours use a single layout. Change only paint and the Classic glyph. Keep the same card outline, artwork paths, texture coordinates, text metrics, baselines, borders and action positions. Freeze the current tilt and reflection during the reveal. Keep the switch above the mask. Feather only the mask, keeping text and edges sharp. The storyboard uses a hard boundary to make registration easy to inspect.

| Interaction | Timing | Behaviour |
| --- | --- | --- |
| Theme | 480 ms, ease out | Expand a circular reveal from the current centre of the switch to the farthest viewport corner. Feather the boundary by 12 px. Return to silver by shrinking the graphite layer into that same point. Preserve the face and focus. |
| Classic icon | 400 ms base duration | As the reveal starts, retract the rays, enlarge the solar disc and cut out the crescent. Reverse on return. Switch immediately with reduced motion. |
| Flip | 520 ms, ease in and out | Rotate 180° around the vertical centre. Exchange faces edge-on. Keep the same dimensions on both sides and leave the action row outside the rotation. |
| Tilt | Follow pointer, return in 450 ms | Front only, fine pointers only. Limit pitch and yaw to 9°, lift 7 px and scale to 1.035×. Shift the reflection and shadow with the pointer. |
| Button | 120 ms hover, 90 ms press | Change fill on hover. Compress to 98% while pressed, then restore. |
| Copy feedback | 160 ms ease out | Crossfade the check and message. Keep failure guidance visible until resolved. |

Reverse interrupted transitions from their current position. Avoid continuous movement. With reduced motion, skip tilt, rotation, scaling and the circular wipe. Swap states immediately. When a circular reveal is unavailable, use a short 120 ms fade. Avoid animating through low-contrast intermediate text colours.

## Review before shipping

Capture each theme and the reveal at 25%, 50% and 75% in the same viewport. Compare the card corners, monogram, text baselines, engraved lines and actions at 1× and 2× scale. The target is zero pixels of displacement. Check both faces, including switches while tilted. Confirm the portrait frame and controls stay put before and after a flip.

Check both faces and modes at 320, 390, 768, 1366 and 1920 px, in landscape and at 200% zoom. Verify keyboard focus, reduced motion, repeated toggles, stored preferences, missing clipboard access and the full contact import flow. Scan the final QR from another screen. These checks belong to the future website build.
