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
