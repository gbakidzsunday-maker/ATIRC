# ATIRC login page documentation

Dec 21, 2026 · @perfect

## Overview

The login page is a modal dialog, 1161 × 817 px, centred over the darkened landing page. It has a photo panel on the left and the sign-in form on the right, and it exists in two states: default and error.

| Item | Value |
| --- | --- |
| Figma file | ATIRC (file key nUSrMdumkL0QxjhNUts0EH), page “Landing page” |
| Frames | “Landing Page/Login”, 1440 × 1132 px each |
| Default state | Node 236:9633 (node 236:14594 is an identical copy) |
| Error state | Node 236:15785: wrong email or password |
| Modal | 1161 × 817 px, 20 px radius, top 147 px, centred horizontally |
| Stack | React, Vite, Tailwind |

Sign up, Forgot password, Create account and Check mail are separate frames in the same file and are not covered here.

## Layout

Three layers stack on a 1440 × 1132 px canvas, back to front: the landing page, a dark overlay, and the modal.

1. **Landing page.** The home page sits behind the dialog. In the Figma screenshot it looks blurred, but the exported code has no blur value, so choose one (for example a small backdrop blur) and check it against the design.
2. **Overlay.** Full canvas (1440 × 1132 px), two stacked fills: black at 40% and #1C0101 at 40%.
3. **Modal.** White, 1161 × 817 px, 20 px radius, shadow 1px 6px 32px rgba(0,0,0,0.06), top edge 147 px from the top, centred horizontally.

### Inside the modal

| Part | Position and size | Details |
| --- | --- | --- |
| Photo panel | Left, 493 × 817 px, full height | Photo, covered to fill; a vertical gradient on top runs from transparent at 47% down to #200808 at the bottom |
| Close button | 32 × 32 px icon, 40 px from the top, 52 px from the right edge | “x” icon, grey |
| Content column | 452 px wide, starts 108 px right of the photo panel, vertically centred | Holds everything below; 52 px gap between the header and the form block |

### Content column, top to bottom

| # | Element | Size | Spacing and style |
| --- | --- | --- | --- |
| 1 | ATIRC logo | 118 × 32 px | Centred |
| 2 | Title | Full width | 24 px below the logo; Inter 600, 30/38 px, #101828, centred |
| 3 | Subtitle | Full width | 12 px below the title; Inter 400, 16/24 px, #667085, centred |
| 4 | Email field | 452 px wide | Label above (6 px gap), then input |
| 5 | Password field | 452 px wide | 20 px below the email field |
| 6 | Options row | 452 px wide | Checkbox and label on the left, “Forgot password” link on the right; 24 px below the fields |
| 7 | Sign in button | 452 px wide | 24 px below the options row |
| 8 | Google button | 452 px wide | Sits in a group with 16 px top and bottom padding; the group is 16 px below the Sign in button |
| 9 | Sign-up line | Centred | 32 px below the Google button group; 4 px between the text and the link |

The photo panel is 493 px wide because the modal is 1161 px: the right panel is 668 px, and the 452 px content column is centred in it with 108 px on each side.

## Fields, buttons and states

The form has two text fields, a checkbox, two links, a primary button and a Google button. Heights in Figma include the 1 px border, so use border-box sizing with the heights below.

### Components

| Component | Size | Style |
| --- | --- | --- |
| Text input | 452 × 52 px | White fill, 1 px #D0D5DD border, 8 px radius, 14 px padding, shadow 0 1px 2px rgba(16,24,40,0.05); text Inter 400, 16/24 px; placeholder colour #667085 |
| Field label | 20 px line | Inter 500, 14/20 px, #344054; 6 px above the input |
| Checkbox | 16 × 16 px | White fill, 1 px #D0D5DD border, 4 px radius; label 8 px to the right, Inter 500, 14/20 px, #344054 |
| Text link (“Forgot password”, “Sign up”) | 20 px line | Inter 600, 14/20 px, #C64141 |
| Sign in button | 452 × 56 px | Fill #CF1C25, 1 px #D95656 border, 8 px radius, 18 × 16 px padding, same shadow as inputs; label Inter 600, 16/24 px, white, centred |
| Google button | 452 × 56 px | White fill, 1 px #D0D5DD border, 8 px radius, 16 px padding, same shadow; 24 px multicolour Google “G”, 12 px gap, label Inter 600, 16/24 px, #344054 |
| Close button | 32 × 32 px | Grey “x” icon |

The Sign in button here is a flat #CF1C25, not the red gradient used on the landing page buttons.

### States drawn in Figma

| Element | Default | Error (node 236:15785) |
| --- | --- | --- |
| Email input | Border #D0D5DD, placeholder “Enter your email” | Unchanged |
| Password input | Border #D0D5DD, eight dots (••••••••) in #667085 | Border #FDA29B, plus a 16 px red alert-circle icon on the right inside the input |
| Error message | None | Toast, see below |

Only the password field is marked in the error design; the email field stays neutral.

### Error toast

Shown after a failed sign-in. It sits on the top right of the canvas and overlaps the top-right corner of the modal.

| Property | Value |
| --- | --- |
| Size | 458 px wide; height follows the two lines of text (about 66 px) |
| Position | 110 px from the top of the canvas, 40 px from the right edge (left edge at x 942 in the 1440 px frame) |
| Fill, radius, padding | #FFF6F7, 4 px radius, 16 px left and right, 12 px top and bottom |
| Icon | 32 px red error-outline icon, 12 px gap to the text |
| Text | Inter 400, 14/21 px, #0A0A0A, letter spacing -1%; text width 374 px |

### Not drawn in Figma

The design has no hover, pressed, focus, disabled or loading state for the buttons and links, no checked or focus state for the checkbox, no focus ring on the inputs, no show-password toggle, no empty-field validation message and no loading state. The Figma button component documents these rules: use a real `<button>`, a focus-visible outline of 2 px with a 2 px gap, `aria-busy` while loading, and native `disabled`. Define the rest to match the closest drawn style.

### Behaviour the design implies

Figma has no prototype wiring for this frame, so the table below is inferred and must be confirmed.

| Element | Expected behaviour |
| --- | --- |
| Close (x) | Closes the dialog and returns to the landing page |
| Sign in | Submits email and password; on failure shows the error state |
| Remember for 30 days | Keeps the session for 30 days |
| Forgot password | Opens the Forgot password page |
| Sign in with Google | Starts Google sign-in |
| Sign up | Opens the Create account page |

## Copy

Every string on the login dialog. The apostrophes in “Don’t” and “don’t” are curly (’) in the design.

| Element | Text |
| --- | --- |
| Logo | ATIRC (mark and wordmark) |
| Title | Log in to your account |
| Subtitle | Welcome back! Please enter your details. |
| Email label | Email |
| Email placeholder | Enter your email |
| Password label | Password |
| Password field (as drawn) | •••••••• |
| Checkbox label | Remember for 30 days |
| Link | Forgot password |
| Primary button | Sign in |
| Google button | Sign in with Google |
| Sign-up line | Don’t have an account? Sign up |
| Error toast | Sorry, we don’t seem to recognize your email or password. Kindly try again or reset your password. |

## Design tokens

The login dialog uses one font (Inter) and a neutral grey palette with two reds: #CF1C25 for the button and #C64141 for links.

### Colours

| Hex | Used for |
| --- | --- |
| #FFFFFF | Modal, inputs, Google button, checkbox |
| #101828 | Title |
| #667085 | Subtitle, input placeholder and password dots, sign-up text |
| #344054 | Field labels, checkbox label, Google button label |
| #D0D5DD | Borders of inputs, checkbox and Google button |
| #CF1C25 | Sign in button fill |
| #D95656 | Sign in button border |
| #C64141 | “Forgot password” and “Sign up” links |
| #FDA29B | Password input border in the error state |
| #FFF6F7 | Error toast fill |
| #0A0A0A | Error toast text |
| #200808 | Bottom end of the photo gradient |
| #000000 at 40% and #1C0101 at 40% | Two stacked overlay fills behind the modal |

### Typography (Inter)

| Use | Weight | Size / line height |
| --- | --- | --- |
| Title | 600 | 30 / 38 px |
| Subtitle | 400 | 16 / 24 px |
| Field label, checkbox label | 500 | 14 / 20 px |
| Input text and placeholder | 400 | 16 / 24 px |
| Button labels | 600 | 16 / 24 px |
| Links | 600 | 14 / 20 px |
| Sign-up text | 400 | 14 / 20 px |
| Error toast | 400 | 14 / 21 px, letter spacing -1% |

### Radius and shadow

| Element | Radius | Shadow |
| --- | --- | --- |
| Modal | 20 px | 1px 6px 32px rgba(0,0,0,0.06) |
| Inputs, Sign in and Google buttons | 8 px | 0 1px 2px rgba(16,24,40,0.05) |
| Checkbox | 4 px | None |
| Error toast | 4 px | None |

## Assets and build notes

The default dialog uses 1 photo and 4 icon files; the error state adds 2 more icons. Export them from Figma (the temporary download links expire after 7 days).

| Asset | Format | Used for |
| --- | --- | --- |
| Photo (“Frame 2087328404”) | PNG | Left panel, covered to 493 × 817 px |
| ATIRC logo (mask and fill) | SVG | Logo above the title, 118 × 32 px; the same mark and wordmark are in ATIRC.zip as PNG |
| x-close | SVG | Close button, 32 px |
| Google “G” (multicolour) | SVG | Google button, 24 px |
| alert-circle | SVG | Password input, error state, 16 px |
| error-outline | SVG | Error toast, 32 px |

The photo shows a real person. Confirm you have permission to publish it.

### Build notes

1. Build four small components: `TextField` (label, input, error icon), `Checkbox`, `Button` (primary and Google variants) and `ErrorToast`, then compose them in `LoginModal`.
2. Render the dialog over the landing page, either as a route that shows the landing page behind it or as a modal opened from the nav “Login” link.
3. Use `role="dialog"` with `aria-modal="true"` and `aria-labelledby` pointing at the title. Move focus into the dialog on open, keep it inside, close on Escape, and return focus to the Login link on close.
4. Tie each label to its input with `htmlFor`. In the error state set `aria-invalid="true"` on the password input, and give the toast `role="alert"` so it is announced.
5. Use `type="email"` and `autocomplete="email"` on the email input, and `autocomplete="current-password"` on the password input.

Example theme additions (Tailwind v4 syntax; in v3 put the same values under `theme.extend`):

```css
@theme {
  --color-ink: #101828;
  --color-muted: #667085;
  --color-label: #344054;
  --color-field-border: #d0d5dd;
  --color-signin: #cf1c25;
  --color-signin-border: #d95656;
  --color-link: #c64141;
  --color-error-border: #fda29b;
  --color-toast: #fff6f7;
  --shadow-field: 0 1px 2px rgb(16 24 40 / 0.05);
  --shadow-modal: 1px 6px 32px rgb(0 0 0 / 0.06);
}
```
