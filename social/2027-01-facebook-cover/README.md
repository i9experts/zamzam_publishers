# Zam Zam Publishers: Facebook cover (evergreen, 2027)

The evergreen cover that replaces the KWBF 2026 "Meet us in person" cover once the fair is over. It mirrors the website hero: "Islamic books for every heart and every home".

- `zamzam-facebook-cover-1640x624.jpg` is for upload (the PNG is the lossless master)
- `preview-mobile-crop.jpg` shows what phones display (the centre 1110×624 of the image)

## Layout

- **Left:** a green arch window with the Noble Quran (13-line) mockup under soft rays. On mobile this side is cropped, so it is decorative only.
- **Centre** (safe on every device): eyebrow line, the headline "Islamic books for every heart and every home" in Roboto Slab with *heart* in brand green and *home* in gold, the Urdu line "ہر دل اور ہر گھر کے لیے اسلامی کتب", category chips, a "Shop online zamzampublishers.com.pk" button, WhatsApp 0302 8478552, and "Printed with care in Urdu Bazaar · Delivered across Pakistan · Since 1992".
- **Right:** a tilted "book wall" of pastel tiles like the website grid, with real 3D mockups. Titles: Quraan Made Easy, Asaan Tafseer, Al Fiqh-ul Muyassar, A Family's Day, The Little Blue Elephant, Aqeedatut Tahawi, 200 Reminders, Shamaa-il Tirmidhi, Munajat-e-Maqbool. It includes a dark-green Zam Zam emblem tile ("since 1992"), kept inside the mobile crop.

Colours and type follow `design-system/tokens.json`: zamzam-green-900, zamzam-green, gold, parchment and mint.

## Rebuild

```bash
node source/shot.js $PWD/source/cover.html /abs/out cover
```

`source/mock.py <cover.jpg> <out.png> 26 7 520 <spine-depth>` builds a 3D mockup from any flat cover in `store/solvexo-graphics/img/`.
