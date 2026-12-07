# PowerflowUmbilo

Website for a franchise company that fits, repairs and manufactures exhaust systems and branches.

Powerflow Umbilo is based at 107 Umbilo Road, Congela, Durban. This site replaces their previous
[Google Sites page](https://sites.google.com/powerflowumbilo.com/home) and keeps its design and content.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Hero, mission statement, services (installation, manufacturing, repairs, commercial, industrial), calls to action |
| Team | `team.html` | Team photo, managers, fitters and welders |
| Branches | `branches.html` | Product cards for 61 exhaust branches, in alphabetical order of product code |
| Contact Us | `contact.html` | Email and WhatsApp details |

## Project structure

```
├── index.html, team.html, branches.html, contact.html
├── css/styles.css      # all styling; theme colours and fonts are variables at the top
├── js/main.js          # header colour change on scroll, mobile menu, image right-click block
└── assets/images/      # WebP images (see IMAGES.md)
```

There is no build step and there are no dependencies. The pages are plain HTML, CSS and JavaScript.

## Design

The design matches the Google Sites "Impression" theme that the old site used:

- **Fonts:** Oswald (uppercase headings) and Open Sans (body), loaded from Google Fonts
- **Colours:** orange accent `#F5832C`, text `#1F1F1F` / `#212121`, white background
- **Home hero:** photo behind a 50% dark overlay, with the title centred on it
- **Header:** dark grey (`#2B2B2B`) with white menu links; on the home page it is transparent over the hero until you scroll
- **Responsive:** columns stack on tablets and phones; phones get a menu button

## Running locally

Open `index.html` in a browser, or serve the folder with a local server
(for example the VS Code **Live Server** extension).

## Images

All images are WebP and live in `assets/images/`. Right-click and dragging are disabled on images.

- **Product images** (`DB*.webp`) are named by product code and have black backgrounds. Each one
  has a card on `branches.html` with the code as its heading, an orange eyebrow line and a
  description to fill in. Add a new product by copying a card and changing the code and image.
- **Logo:** `PFU Logo.webp` (header on every page).
- **Home hero:** `hero-cover.webp` (2400×1000, cropped from the centre to fit each screen).
- **Service photos:** `installation`, `manufacturing`, `repairs`, `commercial` and `industrial` (`.webp`), shown in product-card style on the home page.
- **Team photos:** one per person (e.g. `emmanuel.webp`), full-length figures shown uncropped on white.
- **Still needed:** a square favicon (browser tab icon).
  [`assets/images/IMAGES.md`](assets/images/IMAGES.md) lists their filenames and where they came
  from on the old site. If possible, get the original photos from the client, because the Google
  Sites copies are compressed.

## Content notes for the client

- The old home page's "Email us" button linked to `enquires@` (missing "i"). This site uses
  `enquiries@powerflowumbilo.co.za` everywhere.
- Each product card needs its eyebrow and description filled in (for example the vehicle make
  and the models it fits).
