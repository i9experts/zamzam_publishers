# Zam Zam Publishers: Solvexo store graphics

Store graphics for https://zam-zam-publishers.solvexo.store/, styled after Sidr Productions (off-white space, eyebrow labels, rounded pills, books on soft tiles) and adapted to the Zam Zam brand: green and gold, Roboto Slab and Inter, and the mihrab-arch motif. The set uses no 8-point or six-point stars.

`preview-overview.jpg` shows the whole set on one board.

| Set | Files | Design size | Export | Where it goes |
|---|---|---|---|---|
| Hero sliders | `out/sliders/*.jpg` (4) | 1600 × 700 | 3200 × 1400 JPG (2x) | Home → Hero slider (replaces the current 1600 × 700 slides) |
| Category icons | `out/category-icons/*.png` (12) | 800 × 800 | 1600 × 1600 transparent PNG | Home → Popular Categories, and category thumbnails |
| Promo banners | `out/banners/*.jpg` (4) | 1440 × 630 | 2880 × 1260 JPG | Home banner blocks (the current 1440 × 630 slots) |
| Collections | `out/collections/*.jpg` (10) | 800 × 1000 | 1600 × 2000 JPG | Collection tiles; the 4 "shop-by-age" cards link to the age filters |

## Suggested links
- Sliders: Holy Quran → The Holy Quran category · Dars-e-Nizami → Dars e Nizami · Children → Children Books / Shop By Age · New arrivals → new-arrivals collection (Al Fiqh-ul Muyassar, Sacred Spellings, Glimpses of True Beauty)
- Icons: holy-quran, islahi-books, dars-e-nizami, children-books, accessories, imported-books, qaida-namaz, pocket-size, tajweed, hadith, seerah, deals
- Banners: free delivery (Rs 3,000 threshold, the same as the store top bar) · book fair (**take it down after 21 Dec 2026**) · deal of the week → Deal Product · Islamic essentials → Accessories
- Collections: learn-arabic, pocket-duas, qaida-tajweed, story-time, classical-english, new-from-zamzam, shop-by-age-1-3 / 3-5 / 6-12 / teens

## Notes
- Text sits on the left 50% of sliders and banners. If the theme crops on mobile, keep the crop anchored left.
- The book covers in `img/` come from the current store's product images (cropped). Swap in better scans where available.
- To edit: change `build.py`, then run `python3 build.py && node render.js [filter]`. The renders land in `out/` as PNG; convert non-icon files to JPG as before.

## 5. Scrolling book-wall video (Sidr-style)
`out/video/`: seamless 18-second loops, no audio, made for autoplay + muted + loop.

| File | Size | Use |
|---|---|---|
| `hero-scrolling-books-1920x1080.mp4` / `.webm` | **1920 × 1080 (Full HD, 16:9)** | The main version: full hero with headline, buttons, stats and the scrolling book wall |
| `hero-scrolling-books-1920x840.mp4` / `.webm` | 1920 × 840 (same ratio as 1600 × 700) | A complete video hero slide: headline, buttons and stats on the left, scrolling book columns on the right |
| `collage-scrolling-books-1080x1200.mp4` / `.webm` | 1080 × 1200 | The book wall alone, to sit beside the theme's own live HTML headline (like Sidr's hero) |
| `*-poster.jpg` | | First frame, used as the poster or fallback image |

Embed snippet, if the theme accepts custom HTML:
```html
<video autoplay muted loop playsinline poster="collage-scrolling-books-1080x1200-poster.jpg" style="width:100%;border-radius:24px">
  <source src="collage-scrolling-books-1080x1200.webm" type="video/webm">
  <source src="collage-scrolling-books-1080x1200.mp4" type="video/mp4">
</video>
```
To rebuild: `python3 video.py`, then `node render-video.js video-hero 1600 700 1.2 <frames>` (or `video-hero-1080 1600 900 1.2`, `video-collage 720 800 1.5`), then encode the frames with ffmpeg.

## 6. Page-header banners
`out/page-banners/`: About Us, Sale New, Contact Us, FAQ and Shipping Policy. Each comes in two sizes:
- **Desktop:** 1920 × 600. Text is on the left (with a Home › Page breadcrumb) and the artwork is on the right.
- **Mobile:** 1080 × 1080. Text is on top and the artwork below.

Contact details are from the store header: +92 309 8204773, Urdu Bazaar, Karachi. The Sale banner makes no claim about a discount percentage. To rebuild: `python3 pages.py && JOBS=pages-jobs.json node render.js`.
