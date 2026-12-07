# PowerflowUmbilo

Website for a franchise company that fits, repairs and manufactures exhaust systems and branches.

Powerflow Umbilo is based at 107 Umbilo Road, Congela, Durban. This site replaces their previous
[Google Sites page](https://sites.google.com/powerflowumbilo.com/home), keeping its content.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Hero, mission statement, service cards (installation, manufacturing, repairs, commercial, industrial), calls to action |
| Team | `team.html` | Cards for each team member (name and role) |
| Branches | `branches.html` | Product cards for 61 exhaust branches, in alphabetical order of product code |
| Contact Us | `contact.html` | Enquiry form, email and WhatsApp details |

## Project structure

```
├── index.html, team.html, branches.html, contact.html
├── css/styles.css      # all styling; colours, fonts and header sizes are variables at the top
├── js/main.js          # header on scroll, mobile menu, image right-click block, enquiry form
└── assets/images/      # WebP images
```

There is no build step and there are no dependencies. The pages are plain HTML, CSS and JavaScript.

## Design

- **Fonts:** Oswald (uppercase headings) and Open Sans (body), loaded from Google Fonts
- **Colours:** orange accent `#F5832C`, dark grey header `#2B2B2B`, text `#1F1F1F` / `#212121`
- **Header:** logo and white menu links; transparent over the home hero until you scroll
- **Cards:** every page uses the same product-card style (3px orange border, image, heading, text)
- **Buttons:** orange; on hover they turn black with white text
- **Responsive:** tested from 320px phones to 2560px screens. Cards go from 4 or 3 across, to 2,
  to 1. Below 900px the menu becomes a ☰ button. Hover effects only run on devices with a mouse.

## Running locally

Open `index.html` in a browser, or serve the folder with a local server
(for example the VS Code **Live Server** extension).

## Images

All images are WebP and live in `assets/images/`. Right-click and dragging are disabled on images.

- **Product images** (`DB*.webp`) are named by product code and have black backgrounds. Each has a
  card on `branches.html`: vehicle make as the orange eyebrow, code as the heading, models as the
  description. Add a product by copying a card and changing the code, image and text.
- **Logo:** `PFU Logo.webp` (header on every page)
- **Home hero:** `hero-cover.webp` (2400×1000, cropped from the centre to fit each screen)
- **Service photos:** `installation`, `manufacturing`, `repairs`, `commercial`, `industrial`
- **Team photos:** one per person (e.g. `emmanuel.webp`), full-length figures shown uncropped on white
- **Still needed:** a square favicon (browser tab icon)

## Enquiry form

The form on `contact.html` opens the visitor's email app with the enquiry filled in, addressed to
`enquiries@powerflowumbilo.co.za`. To have messages delivered directly instead, use a form service
such as Formspree; the comment above the form explains what to change.
