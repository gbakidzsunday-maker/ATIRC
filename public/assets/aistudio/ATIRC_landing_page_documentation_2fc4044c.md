# ATIRC landing page documentation

Dec 21, 2026 · @perfect

## Overview

The ATIRC landing page is a single 1440 × 10119 px desktop screen that introduces the centre, its four pathways (Learning, Incubation, Research, Consulting), its impact numbers, latest news and FAQs. It is the home page of the ATIRC website at atirc.org.ng.

| Item | Value |
| --- | --- |
| Figma file | ATIRC (file key nUSrMdumkL0QxjhNUts0EH), page “Landing page” |
| Frame | “Landing Page”, node 81:4686 |
| Size | 1440 × 10119 px (desktop) |
| Page background | #F9F0F2 |
| Fonts | Inter, Droid Serif, Noto Sans, Poppins, Noto Serif |
| Stack | React, Vite, Tailwind |

The frame holds 12 blocks, from the announcement bar to the footer, listed in order in the Page structure section. Two parts are still placeholders: the Graphics Banner and the testimonial text.

## Design tokens

The page uses a deep-red and ATIRC-red palette on a warm off-white background, with Droid Serif for large headings and Inter for everything else. Values below were read from the Figma variables and the generated design code for this frame.

### Colours

| Token or use | Hex | Where it appears |
| --- | --- | --- |
| Page background | #F9F0F2 | Root “Landing Page” frame |
| brand/atirc-red | #F3212B | Primary buttons (gradient start), “ATIRC” in hero copy, logo mark |
| Button gradient end | #C70009 | Primary buttons, top to bottom gradient from #F3212B |
| ATIRC red 700 | #AA171E | Active tab fill in the “What we do” tab bar |
| brand/deep-red, text/link, action/primary | #801719 | Eyebrow label text, “Next step” section background, links |
| ATIRC red 100 | #FEE9EA | Eyebrow chip background |
| Stats bar background | #300505 | Impact numbers strip |
| Deep red 950 / announcement bar | #130304 | Announcement bar, footer background |
| text/primary, brand/charcoal, border/default | #202020 | Body text, secondary button border |
| Headline muted word | #816E70 | “Tomorrow” in the hero headline |
| Highlight pink | #E58B91 | “learning, incubation, research and consultancy.” in the intro statement |
| border/subtle | #D9D9DC | Dividers and card borders |
| White | #FFFFFF | Cards, secondary buttons, text on dark |
| Neutral greys also used | #E1E1E1, #EAEAEA, #F3F3F3, #767676, #717276, #5E4949 | Borders, muted text and fills |

### Typography

| Style | Font | Size / line height | Weight | Notes |
| --- | --- | --- | --- | --- |
| Hero headline | Droid Serif Regular | 72 / 80 px | 400 | Letter spacing -3 px, centred |
| Intro statement | Inter Medium, “ATIRC” in Bold | 40 / 54 px | 500 | Letter spacing -0.4 px, white on dark |
| Section headings | Droid Serif | 40 to 52 px | Regular / Bold | e.g. “Four Pillars. One Shared Purpose.” |
| Display xs | Inter | 24 / 32 px | 600 |  |
| Text lg | Inter | 18 / 28 px | 600 |  |
| Hero sub-copy | Inter | 20 / 27 px | 400, “ATIRC” in 600 | Letter spacing -0.3% |
| Label large / Body default | Inter | 16 / 24 px | 600 / 400 | Button labels, body text |
| Label small / Body small | Inter | 14 / 20 px | 600 / 400 |  |
| Eyebrow | Inter | 12 / 16 px | 600 | Uppercase, letter spacing 8% |
| Caption | Inter | 12 / 16 px | 400 |  |

### Spacing, radius and elevation

- Spacing variables: space/8 = 8 px, space/16 = 16 px, space/24 = 24 px; the design-kit variables also define 8, 12 and 24 px steps.
- Button padding is 24 px horizontal and 16 px vertical.
- Corner radii in use: 4, 8, 9, 10, 12, 16, 18, 24, 32 and 40 px. Buttons use 8 px; eyebrow chips use 4 to 9 px; strip photos use 8 px; the tab bar and pathway photos use 18 px; pathway cards use 32 px.
- Strip photo cards have a 4 px white border; FAQ accordion items add a 4 px white outer ring (box-shadow 0 0 0 4px white).
- Card shadow, three layers: 0 6.3 px 42 px rgba(0,0,0,0.08), 0 4.2 px 25.2 px rgba(0,0,0,0.04), 0 2.1 px 33.6 px rgba(0,0,0,0.12).
- Page width is 1440 px; most content blocks sit in a 1280 px or 976 px centred column.

## Page structure

The page is 12 stacked blocks on a 1440 px canvas, from the announcement bar to the footer. Y is the distance from the top of the frame.

| # | Block | Y (px) | Height (px) | Figma node |
| --- | --- | --- | --- | --- |
| 1 | Announcement bar | 0 | 64 | 81:4742 |
| 2 | Navigation | 79 | 73 | 81:4743 |
| 3 | Hero | 60 | 762 | 81:4723 and 81:4732 |
| 4 | Photo strip | 738 | 338 | 84:3845 |
| 5 | Who we are and impact numbers | 953 | 1061 | 81:4687 and 81:4697 |
| 6 | What we do: heading and tabs | 2157 | 234 | 81:4709 |
| 7 | Four pathway cards | 2463 | 2596 | 103:493 |
| 8 | Graphics banner (placeholder) | 5167 | 551 | 326:32788 |
| 9 | Latest updates | 5826 | 1014 | 122:5194 |
| 10 | Testimonials | 6864 | 871 | 125:8950 |
| 11 | FAQ | 7811 | 816 | 126:11435 |
| 12 | Newsletter and footer | 8891 | 1203 | 202:3587 |

### 1. Announcement bar

Full-width bar, 64 px high, background #130304, 80 px side padding. Left: “Discover the latest opportunities, research and activities at ATIRC.” in Droid Serif 12 px, white. Right: a small button “Explore what’s new →” (Inter 600, 12 px, white text on 10% white, 4 px radius).

### 2. Navigation

A floating glass bar, 1344 × 73 px, centred at y 79, with 12 px radius, 40 px side padding, a translucent white fill (10%) and a thin bottom border (#E7E9EA).

- Left: ATIRC logo (136 × 37 px), then seven items in Inter Medium 14 px, colour #132128, letter spacing -0.3 px: About, What We Do (with a chevron, so it opens a dropdown), Resources, Careers, Gallery, News & Events, Contact. Each item has 10 px horizontal and 8 px vertical padding.
- Right: a search icon (24 px) and a vertical divider, then “Login” (Noto Sans Medium 14 px, #1C1C1E), then a “Get Started” button (164 px wide, flat #F3212B, 8 px radius, Inter Bold 16 px, white).

### 3. Hero

Centred column, 772 px wide, starting at y 254.

1. Eyebrow chip: “ROOTED IN AFRICA. BUILT FOR THE WORLD.” Inter 600, 12 px, uppercase, 8% letter spacing, colour #801719 on #FEE9EA, 9 px radius, 16 × 8 px padding.
2. Headline: “Shaping Tomorrow Together.” Droid Serif Regular 72/80 px, letter spacing -3 px, colour #242424, with “Tomorrow” in #816E70. It breaks after “Shaping”, so it renders on two lines.
3. Sub-copy: “ATIRC helps people build skills, develop ideas and turn research into practical solutions that drive progress across Africa.” Inter 20/27 px, “ATIRC” in #F3212B.
4. Two buttons, 24 px apart: primary “Explore What We Do” and secondary “Get to Know Us”.

Three layers sit behind the text: a #FDF8F9 panel (1376 × 604 px, inset 32 px), a 1440 × 674 px overlay that fades #FDF8F9 in and out, and a 1749 × 911 px “Canvas” background image, offset left and up, with a blurred glow shape on top. Together they make the soft pink hero background.

### 4. Photo strip

Six square photo cards, 285 × 285 px, each with a 4 px white border and 8 px rounded corners, spaced about 310 px apart. A grey (#ABABAB) fill sits behind the first image. Cards 1, 3 and 5 sit 53 px lower than cards 2, 4 and 6, so the row zigzags. The row is 1836 px wide and runs from x -198 to x 1638, so the first and last cards are cut off by the viewport. This implies a looping horizontal marquee; the file shows no motion settings, so the speed and direction are for the developer to choose.

### 5. Who we are and impact numbers

A 1061 px tall band with a #801719 base, a photo at 80% opacity, a Bauhaus-style line graphic and a dark overlay (#2802024F). Inside, centred:

- Eyebrow chip “WHO WE ARE” with the ATIRC mark.
- Statement, Inter Medium 40/54 px, white, 976 px wide: “**ATIRC** is a centre for learning, research and innovation. We equip people with skills, support emerging ideas and help turn knowledge into practical solutions through learning, incubation, research and consultancy.” The last phrase is #E58B91.
- Button “Learn About Us” (primary gradient, Inter ExtraBold 16 px, arrow icon).

At the bottom of the band, a stats strip on #300505 with 52 px vertical padding. Numbers are Droid Serif Bold 48/55 px, white, letter spacing -1.44 px; labels are Noto Sans Regular 18/26 px in #E1E1E1.

| Number | Label |
| --- | --- |
| 30+ | Research Completed |
| 250M+ | People Impacted |
| 250M+ | People Impacted |
| 6,000+ | People Trained |
| 6,000+ | People Trained |

### 6. What we do: heading and tabs

White eyebrow chip “WHAT WE DO”, then the heading “Four Pillars. One Shared Purpose.” (Droid Serif Regular 52/54 px, #202020, letter spacing -0.4 px). Below it, a white tab bar (18 px radius, 16 px padding, soft shadow) holds four 165 × 40 px tabs: Learning, Incubation, Research, Consulting. The active tab has a #AA171E fill with white Droid Serif Bold 16 px text; inactive tabs use #5E4949 Droid Serif Regular on white with a 40 px radius. In the design, Learning is active.

### 7. Four pathway cards

Four cards, each 1282 × 589 px with a 32 px radius, stacked with an 80 px gap. The card fill is a gradient from white (at 30%) to #FAEDF0 (at 87%) at about 85 degrees. A faint Bauhaus or abstract line graphic (30% opacity, tilted about 5 degrees) sits behind each one. Text and image swap sides on each card, starting with text on the left.

Each photo is a 438 × 423 px image with an 18 px radius, tilted 2.8 degrees and skewed -0.9 degrees, on top of a darker plate at 20% opacity so it looks like a stacked print. The text column is 533 px wide: an uppercase label (Inter 600, 16 px, #801719, 8% spacing), a Droid Serif Bold 40/54 px heading, a body paragraph, and a secondary button.

| Order | Label in design | Heading | Button | Text side |
| --- | --- | --- | --- | --- |
| 1 | 01. Learning | Build skills for the future. | Explore Our Pathways | Left |
| 2 | 03. INCUBATION | Turn ideas into reality. | Discover Incubation | Right |
| 3 | 02. Research | Discover knowledge. Create solutions. | Explore Our Research | Left |
| 4 | 04. Consultancy | Expertise that drives progress. | Explore Our Consultancy | Right |

### 8. Graphics banner (placeholder)

A white 1280 × 551 px block at x 80 with the words “Graphics Banner” (Droid Serif Bold 40/54 px) centred in it. It is a placeholder: the design for this banner is not finished.

### 9. Latest updates

Centred header: eyebrow chip “LATEST UPDATES”, heading “What’s Happening at ATIRC?” (Droid Serif Regular 40/54 px, with “ATIRC?” in bold #F3212B) and the line “Stay up to date with our latest activities, announcements, events and stories from across the centre.”

Below it, a 1288 px wide grid with a 32 px gap:

- Left: one large card, 628 × 464 px. Image, then a meta line (“PARTNERSHIPS • 20 Jan 2022”, Inter 600, 14 px, #C64143), the title “MAPOLY and ATIRC: a new chapter for African innovation” (Inter 600, 24/32 px, #101828) with an arrow-up-right icon, the excerpt “A landmark MoU sets the foundation for a new technology incubation and research hub.” (16/24 px, #767676), and a “Research” badge.
- Right: two horizontal cards, each 628 × 216 px, with the image on the left. Meta “Phoenix Baker • 19 Jan 2022”, title “ATIRC Appoints HRM Oba (Prof) Saka Adelola Matemil...” (18/28 px, truncated), a two-line excerpt starting “The Advanced Technological Incubation and Research Center (ATIRC) is...”, and a badge (“Announcement” on the first, “Event” on the second).
- Below the grid: a centred button “All insights and News” (216 × 56 px, #F3212B, Inter Bold 16 px).

Badges are #F3F3F3 pills with a 16 px radius and Inter Medium 14 px text.

### 10. Testimonials

Full-width, 871 px tall, on a blurred dark photo. Eyebrow chip “TESTIMONIAL”. Heading “Real Experiences.” (48/72 px, white) and “Lasting Impact.” in Droid Serif Italic. On the right, 22/33 px text: “Hear from the people who have learned, collaborated, researched and grown with ATIRC.”

A carousel shows three white cards at once. The centre card is larger (about 610 × 319 px) and the two side cards (about 512 × 268 px) are cropped by the viewport edges. Each card has a 62 px avatar, a name in Poppins SemiBold (#0F1125), a role in Poppins Medium (#717276) with the values Contractor, Student and NGO, a red ATIRC mark in the top-right corner, and a body quote. Below the cards are nine pagination dots; the first is red.

All three cards use the placeholder name “Dazzle Healer” and lorem ipsum text.

### 11. FAQ

Eyebrow chip “FAQ”; heading “Got Questions?” (Droid Serif Bold) with “We Have Answers.” beneath it in #735F5F; on the right, “Have questions about ATIRC, our programmes or how to get involved? Find helpful answers to some of the most common questions below.”

- Left (696 px wide): five accordion items with a 10 px radius, a #EAEAEA border and 24 × 32 px padding. The first (“What is ATIRC?”) is open and shows its answer; the other four are closed, 92.8 px high, with a 16 px plus icon. Question text is Inter 20/28.8 px.
- Right (528 × 541 px, 16 px radius): a red abstract-image card with a white ATIRC logo tile, “Need More Help?” (Droid Serif Bold 26 px, white), a line starting “Didn’t find what you’re looking for? Our team is happy to answer you...”, and a white “Contact Support” button (62 px high, Inter 600, 18 px).

### 12. Newsletter and footer

The footer is a #130304 panel, 1407 × 1203 px with a 24 px radius, with a large outlined “ATIRC” wordmark and rotated line art along the bottom. At the top sits the newsletter panel: 1280 × 472 px, 24 px radius, filled with a 135 degree gradient from #801719 to #C82028 to #F3212B, with a faint (6% opacity) tile pattern. It contains the eyebrow chip “SUBSCRIBE TO OUR NEWSLETTER”, the heading “Stay close to what’s next.” (Droid Serif Bold 40/54 px, white), the line “Ideas, opportunities and news from the ATIRC community.”, an “Email address” field (placeholder “you@example.com”), a “Subscribe” button (169 × 56 px), and the note “Unsubscribe whenever you like.”

Below the panel, four columns:

| Column | Content |
| --- | --- |
| Brand (380 px) | ATIRC logo; “African ingenuity. Global possibility.” (Noto Serif Bold 32/48 px); “Learning, research and incubation for the next generation.” |
| Explore | About ATIRC, What We Do, News & insights, FAQs |
| Get involved | Learn with us, Build with us, Partner with us, Contact our team |
| Find us | Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria; +234 904 598 3176; atirc.org.ng |

After a divider: “© 2026 ATIRC. All rights reserved.” on the left and “Connect with us” with five 32 px social icons on the right.

## Reusable components

The page repeats about a dozen parts. Build these once and reuse them. Figma component names are in brackets where they exist.

| Component | Where it appears | Key specs |
| --- | --- | --- |
| Button \[ATIRC/Button\] | Nav, hero, who we are, pathway cards, news, newsletter, FAQ help card | Kinds Primary, Secondary, Tertiary; sizes Compact 40, Default 48, Large 56; 8 px radius; see Buttons below |
| Eyebrow chip | Above every section heading | #FEE9EA (or white on tinted bands) background, #801719 text, Inter 600, uppercase, 8% letter spacing, ATIRC mark icon (21 × 20 px) before the text |
| Section header | What we do, updates, testimonials, FAQ, newsletter | Chip, then heading (Droid Serif 40 to 52 px), then one supporting line, centred or split left/right |
| Tab bar | What we do | White pill bar, 18 px radius, four 165 × 40 px tabs; active tab #AA171E with white Droid Serif Bold |
| Pathway card | Block 7 | 1282 × 589 px, 32 px radius, gradient fill, tilted photo with offset plate, label, heading, body, secondary button |
| Photo card | Photo strip | 285 × 285 px, 4 px white border, 8 px radius |
| Stat | Impact strip | Droid Serif Bold 48 px number over a Noto Sans 18 px label |
| Blog post card \[Blog post card\] | Latest updates | Two layouts: vertical (628 × 464 px) and horizontal (628 × 216 px); meta line, title, excerpt, badge |
| Badge \[\_Badge base\] | Blog post cards | #F3F3F3 fill, 16 px radius, 10 × 2 px padding, Inter Medium 14 px |
| Testimonial card | Testimonials | White, 8 to 10 px radius, 62 px avatar, Poppins name and role, red ATIRC tile, quote |
| Accordion item | FAQ | 10 px radius, #EAEAEA border, 4 px white outer ring, 24 × 32 px padding, 16 px icon |
| Help card | FAQ | 528 × 541 px, 16 px radius, red abstract background, white logo tile, white button |
| Newsletter form | Footer | Label, email input, “Subscribe” button 169 × 56 px, helper text |
| Footer link column | Footer | Inter 600 heading, then Inter 400 links, 16 px apart |
| Announcement bar | Top of page | 64 px high, #130304 |
| Navigation \[Navigation\] | Top of page | 1344 × 73 px glass bar with a dropdown on “What We Do” |

### Buttons

The Figma component is \[ATIRC/Button\] with these documented rules:

- Use a real `<button>`; Enter and Space activate it.
- Focus-visible shows a 2 px outline with a 2 px gap.
- Loading sets `aria-busy`, blocks a second submit, and replaces the label with a progress verb.
- Disabled uses the native `disabled` attribute.
- On this page, use the button styles in the table below.
- One primary action per task.
- States: Default, Hover, Pressed, Focus, Disabled, Loading. Only Default is drawn on this page.

Button styles used on this page:

| Button | Fill | Label style | Size |
| --- | --- | --- | --- |
| Hero “Explore What We Do” | Gradient #F3212B to #C70009, top to bottom | Inter 600, 16 px | 24 × 16 px padding |
| Hero “Get to Know Us” (secondary) | White, 0.5 px #202020 border | Inter Medium, 16 px | 24 × 16 px padding |
| “Learn About Us” | Same gradient, with an arrow icon | Inter ExtraBold, 16 px | 24 × 16 px padding |
| Nav “Get Started” | Flat #F3212B | Inter Bold, 16 px | 164 px wide, 16 × 12 px padding |
| “All insights and News”, “Subscribe” | Flat #F3212B | Inter Bold, 16 px | 56 px high |
| “Contact Support” | White | Inter 600, 18 px | 62 px high |

The pathway card buttons are secondary (outlined) buttons with the labels listed in the page structure table.

### Behaviour the design implies

Figma has no prototype wiring for this frame, so the behaviour below is inferred from the layout and must be confirmed.

| Element | Expected behaviour |
| --- | --- |
| Navigation | “What We Do” opens a dropdown; the bar is likely sticky; Login and Get Started link to the auth pages |
| Photo strip | Continuous horizontal scroll (marquee) |
| Impact strip | Static; render the five items as drawn in Figma |
| What we do tabs | Switch the active tab; the pathway cards below show all four at once, so the tabs may scroll to or filter a card |
| Pathway card buttons | Link to the Learning, Incubation, Research and Consultancy pages |
| Blog cards | Whole card links to the article |
| Testimonials | Carousel with swipe, arrows or dots; centre card is the active one |
| FAQ | One item open at a time; click toggles |
| Newsletter | Email validation, submit, success and error states |

## Copy inventory

Every visible string on the frame, in page order. Items marked placeholder are dummy text in the design and need real content before launch.

| Section | Element | Text |
| --- | --- | --- |
| Announcement bar | Message | Discover the latest opportunities, research and activities at ATIRC. |
| Announcement bar | Button | Explore what’s new → |
| Navigation | Links | About; What We Do; Resources; Careers; Gallery; News & Events; Contact |
| Navigation | Actions | Login; Get Started |
| Hero | Eyebrow | ROOTED IN AFRICA. BUILT FOR THE WORLD. |
| Hero | Headline | Shaping Tomorrow Together. |
| Hero | Sub-copy | ATIRC helps people build skills, develop ideas and turn research into practical solutions that drive progress across Africa. |
| Hero | Buttons | Explore What We Do; Get to Know Us |
| Who we are | Eyebrow | WHO WE ARE |
| Who we are | Statement | ATIRC is a centre for learning, research and innovation. We equip people with skills, support emerging ideas and help turn knowledge into practical solutions through learning, incubation, research and consultancy. |
| Who we are | Button | Learn About Us |
| Impact strip | Stats | 30+ Research Completed; 250M+ People Impacted; 250M+ People Impacted (repeat); 6,000+ People Trained; 6,000+ People Trained (repeat) |
| What we do | Eyebrow | WHAT WE DO |
| What we do | Heading | Four Pillars. One Shared Purpose. |
| What we do | Tabs | Learning; Incubation; Research; Consulting |
| Pathway 1 | Label, heading | 01. Learning — Build skills for the future. |
| Pathway 1 | Body | We provide practical learning opportunities that equip people with the knowledge and skills to solve problems and grow their careers. |
| Pathway 1 | Button | Explore Our Pathways |
| Pathway 2 | Label, heading | 03. INCUBATION — Turn ideas into reality. |
| Pathway 2 | Body | We support innovators and entrepreneurs with guidance, resources and opportunities to develop their ideas into viable solutions and businesses. |
| Pathway 2 | Button | Discover Incubation |
| Pathway 3 | Label, heading | 02. Research — Discover knowledge. Create solutions. |
| Pathway 3 | Body | We conduct research that explores real challenges, generates new knowledge and supports practical solutions. |
| Pathway 3 | Button | Explore Our Research |
| Pathway 4 | Label, heading | 04. Consultancy — Expertise that drives progress. |
| Pathway 4 | Body | We work with organisations and institutions to provide expert advice, technical support and solutions to their challenges. |
| Pathway 4 | Button | Explore Our Consultancy |
| Banner | Text (placeholder) | Graphics Banner |
| Latest updates | Eyebrow | LATEST UPDATES |
| Latest updates | Heading | What’s Happening at ATIRC? |
| Latest updates | Sub-copy | Stay up to date with our latest activities, announcements, events and stories from across the centre. |
| Latest updates | Card 1 | PARTNERSHIPS • 20 Jan 2022; MAPOLY and ATIRC: a new chapter for African innovation; A landmark MoU sets the foundation for a new technology incubation and research hub.; badge Research |
| Latest updates | Card 2 | Phoenix Baker • 19 Jan 2022 (placeholder author); ATIRC Appoints HRM Oba (Prof) Saka Adelola Matemil... (title is cut off in the design); The Advanced Technological Incubation and Research Center (ATIRC) is proud to announce the ... (excerpt cut off); badge Announcement |
| Latest updates | Card 3 | Same meta, title and excerpt as card 2; badge Event |
| Latest updates | Button | All insights and News |
| Testimonials | Eyebrow | Testimonial |
| Testimonials | Heading | Real Experiences. Lasting Impact. |
| Testimonials | Sub-copy | Hear from the people who have learned, collaborated, researched and grown with ATIRC. |
| Testimonials | Cards (placeholder) | Dazzle Healer — Contractor, Student, NGO; each with the quote “Lorem ipsum dolor sit amet consectetur. Dolor aliquam tortor risus pellentesque. Tempus elit orci nunc purus augue. Dictum leo lectus aliquam adipiscing mauris hendrerit nec viverra non. Sit purus scelerisque mauris ultricies ac.” |
| FAQ | Eyebrow | FAQ |
| FAQ | Heading | Got Questions? We Have Answers. |
| FAQ | Sub-copy | Have questions about ATIRC, our programmes or how to get involved? Find helpful answers to some of the most common questions below. |
| FAQ | Q1 and answer | What is ATIRC? — ATIRC is a centre focused on learning, research, incubation and consultancy, helping people develop skills, grow ideas and create practical solutions. |
| FAQ | Q2 to Q5 (no answers written) | What does ATIRC do?; How can my organisation work with ATIRC?; How can I apply for a programme?; Does ATIRC support startups and entrepreneurs? |
| FAQ | Help card | Need More Help? — Didn’t find what you’re looking for? Our team is happy to answer your questions and help you find the information you need. Button: Contact Support |
| Newsletter | Eyebrow | SUBSCRIBE TO OUR NEWSLETTER |
| Newsletter | Heading | Stay close to what’s next. |
| Newsletter | Sub-copy | Ideas, opportunities and news from the ATIRC community. |
| Newsletter | Form | Label: Email address; placeholder: you@example.com; button: Subscribe; note: Unsubscribe whenever you like. |
| Footer | Brand | African ingenuity. Global possibility. — Learning, research and incubation for the next generation. |
| Footer | Explore | About ATIRC; What We Do; News & insights; FAQs |
| Footer | Get involved | Learn with us; Build with us; Partner with us; Contact our team |
| Footer | Find us | Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria; +234 904 598 3176; atirc.org.ng |
| Footer | Legal row | © 2026 ATIRC. All rights reserved.; Connect with us (five social icons, platforms not labelled in the file) |

## Assets

The page needs logos, icons, photos, background graphics and five font families. The zip you sent covers the logos only; the photos and graphics have to come from Figma.

Logos: the zip holds the ATIRC mark and wordmark as PNGs; the nav logo is 136 × 37 px (for example Image (Artic-Logo)-25.png). Export SVG versions from Figma for sharp rendering.

### What the Figma design code references

The design code for this frame references 49 files: 17 PNG (photos and backgrounds) and 32 SVG (icons, logo masks, line art and decorative graphics). Export them from Figma; the download links expire after 7 days.

| Asset group | Count | Used for |
| --- | --- | --- |
| Strip photos (“Frame 136” to “Frame 141”) | 6 PNG | Photo strip |
| Background images | 4 PNG | Wave pattern tile (“5 1”), who-we-are background, hero canvas, testimonial background |
| Pathway photo frames (“Frame 166”, “Frame 167”) | 2 PNG | Photo and plate in the pathway cards |
| Blog images (“Image 5” to “Image 7”) | 3 PNG | Latest updates cards |
| Other images (“Image 9”, “Frame 187”) | 2 PNG | Help card and one more image |
| Icons, arrows, logo masks, Bauhaus and abstract graphics, line dividers | 32 SVG | Nav, buttons, accordion, cards, footer |

### Fonts

| Font | Weights used | Where |
| --- | --- | --- |
| Inter | 400, 500, 600, 700, 800 | Body, labels, buttons, nav, FAQ, news |
| Droid Serif | 400, 700, italic | Large headings, tabs, stats, FAQ heading |
| Noto Sans | 400, 500 | Stat labels, “Login” |
| Poppins | 500, 600 | Testimonial name and role |
| Noto Serif | 700 | Footer tagline, “Graphics Banner” placeholder |

As far as I know, Droid Serif is no longer in the Google Fonts catalogue; Noto Serif is its successor and the closest free match. Confirm the font choice with the designer, or reduce the set (for example, Noto Serif for all serif text and Inter for all sans text).

### Icons

The icons on the page are an arrow-up-right (24 px), a nav chevron (20 px), a search icon (24 px), the accordion plus and minus (16 px), a button arrow (24 px) and five social icons (32 px). The “Design System” Figma page holds the full vuesax icon set (linear, bold and outline) that these come from.

## Implementation notes

The plan is to build this page as a React, Vite and Tailwind app. Treat the Figma export as a visual reference, not as code to paste: it positions everything absolutely, and the page needs flex and grid layout to work at other widths.

### Suggested approach

1. Set up Vite with React and TypeScript, and Tailwind. Load Inter, Noto Serif (standing in for Droid Serif), Noto Sans and Poppins with the Fontsource packages so the fonts are self-hosted.
2. Put the tokens from this document into the Tailwind theme (example below).
3. Build the shared components first: Button, EyebrowChip, SectionHeader, Badge, then the section components in page order.
4. Use a centred container: 1280 px max width for content, with full-bleed backgrounds for the who-we-are band, testimonials and footer.
5. Download every asset from Figma into `src/assets`, and replace the temporary URLs before anything ships.
6. Add the behaviour listed in the Behaviour table: marquee, tabs, accordion, carousel and form validation.

Example theme (Tailwind v4 syntax; in v3, put the same values under `theme.extend`):

```css
@theme {
  --color-page: #f9f0f2;
  --color-atirc-red: #f3212b;
  --color-atirc-red-dark: #c70009;
  --color-atirc-red-700: #aa171e;
  --color-atirc-red-100: #fee9ea;
  --color-deep-red: #801719;
  --color-deep-red-900: #300505;
  --color-deep-red-950: #130304;
  --color-charcoal: #202020;
  --color-border-subtle: #d9d9dc;
  --font-sans: "Inter", system-ui, sans-serif;
  --font-display: "Droid Serif", "Noto Serif", Georgia, serif;
  --radius-card: 32px;
}
```
