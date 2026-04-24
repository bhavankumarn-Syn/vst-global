# VS Global Group — Website

A polished, professionally written replacement for the existing vsglobalgroup.com site. Static HTML, CSS, and a small amount of JavaScript — ready to drop onto any web host.

## Pages

**Main pages**
- `index.html` — Homepage
- `about.html` — About Us
- `services.html` — Services overview (core + specialist)
- `products.html` — Products (nutraceuticals, cosmeceuticals, pharmaceuticals, personal care)
- `project.html` — Project portfolio (with filter)
- `gallery.html` — Visual gallery
- `blog.html` — Journal / blog index
- `reach-us.html` — Contact page with form and map

**Specialist service pages (linked from footer)**
- `business-research.html`
- `incubation-center.html`
- `operational-process.html`
- `business-loan.html`
- `product-design.html`

**Shared assets**
- `css/styles.css` — Single shared stylesheet
- `js/main.js` — Mobile nav toggle + project filter + form handling

## Design system

- **Palette:** Deep navy `#0E1B35`, antique gold `#B8935F`, warm ivory `#F7F3ED`
- **Display typeface:** Fraunces (serif, with italic variants used for emphasis)
- **Body typeface:** Manrope
- Fonts load from Google Fonts; no build step required.

## Logo

The navigation references the existing logo at
`https://vsglobalgroup.com/wp-content/uploads/2023/02/logo-2.png`

If the logo URL is unreachable, an automatic fallback wordmark displays instead. To use a local copy, download the logo and replace the `src` attribute in each HTML file's nav block.

## Images

All images currently reference files on the live vsglobalgroup.com server (so they render immediately). For production use, download the images locally and update the paths — or replace them with higher-quality brand photography.

## Hosting

No build step. Upload the whole folder to any static host:
- Netlify, Vercel, Cloudflare Pages (drag-and-drop)
- A standard web host (cPanel, FTP) — drop into public_html
- GitHub Pages

## Editing content

All copy is in clean, semantic HTML. To change wording, open the relevant `.html` file in any editor. Shared elements (top bar, nav, footer) are duplicated across pages by design — this keeps hosting simple and makes each page self-contained.

## What was fixed from the original site

- All Latin/Lorem ipsum placeholder text removed
- Daycare template leftovers stripped out (Yolanda Jenkins, Ella Stark, Infant/Toddlers/Preschool, teacher bios, etc.)
- Every grammar error corrected ("one of the holding company", "We are please to announce", "based their headquarter", "15 years' experience... IT companies", "We shows and promote", etc.)
- Meaningless headings replaced with real propositions
- Typos fixed (newletter → newsletter, address spacing, etc.)
- Consistent voice and tone across all pages

## License

All content and design are provided for VS Global Group's use.
