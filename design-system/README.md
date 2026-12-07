# Zam Zam Publishers — Brand Design System

**Zam Zam Publishers · Book Sellers & Exporters.** Karachi (Urdu Bazaar), since 1992. A publisher, printer, distributor and exporter of authentic Islamic books in Urdu, Arabic and English. They sell to families in Pakistan and to Islamic bookstores in more than a dozen countries.

This system formalises the identity they already have: the green emblem logo, the slab-serif wordmark and the cream-and-green book covers. It is one source of truth for three workstreams:

1. **eCommerce store**: the storefront, product cards, banners and promotions.
2. **Social media**: Instagram, Facebook, TikTok, YouTube and WhatsApp posts, stories and reels covers.
3. **Campaigns**: Ramadan, Eid, Back-to-Madrasa, New Arrivals, Deal of the Week.

> Status: **v1, built from the public website and logo (Dec 2026).** The palette and type are proposals for client sign-off. Items marked *[confirm]* need Zam Zam's approval.

---

## 1. Brand essence

| | |
|---|---|
| **Promise** | Authentic Islamic knowledge, beautifully produced, delivered to your door. |
| **Personality** | Trustworthy · Reverent · Warm · Scholarly, never stiff |
| **Proof points** | Est. 1992 · 640+ titles · Urdu, Arabic and English · exported to 12+ countries · free delivery over Rs 3,000 |
| **Audiences** | (1) Pakistani families and parents buying Quran, Qaida and children's books, Urdu first. (2) Students and teachers of Dars-e-Nizami. (3) Diaspora readers and overseas Islamic bookstores, English first. |

## 2. Voice & content fundamentals

Zam Zam speaks like a respected family bookseller in Urdu Bazaar: knowledgeable, welcoming and never pushy.

**Do**
- Lead with the benefit to the reader's faith or family: *"Teach your little ones their first du'as."*
- Name the book, the language and the format: *"Munajat-e-Maqbool, 4-colour, pocket size."*
- Use respectful honorifics in full on first mention: "Prophet Muhammad ﷺ", "Maulana …".
- Write bilingual posts as **Urdu headline + English support** (local) or **English headline + Urdu title** (export). Never machine-translate Urdu.
- Keep offers clear: price in **Rs** with a thin space and comma, e.g. `Rs 1,040`, and the original price struck through.

**Don't**
- Hype words that cheapen sacred content ("insane deal", "crazy sale"), or exclamation-mark chains.
- Emoji next to Allah's name, the Prophet's name ﷺ or Quranic text. Elsewhere use at most 2 per post, from 🌙 📖 ✨ 🎁 🚚.
- Urgency tricks on religious items ("only 2 Qurans left!"). Urgency is fine for **bundles and delivery cut-offs**.

**Sample lines**
- Hero: *Unlock a Universe of Knowledge.*
- Offer: *Deal of the Week · Moral Stories for Young Believers · Rs 1,040 ~~Rs 1,300~~*
- Shipping: *Free delivery across Pakistan on orders over Rs 3,000.*
- Urdu: *معیاری اسلامی کتب — ۱۹۹۲ سے آپ کی خدمت میں*

## 3. Visual foundations

### Colour
The palette comes from the master logo file (**zamzam-green** `#3b8476` and **crescent-yellow** `#fff685`) and the house cover style (parchment, sand, deep green).

| Role | Token | Rule |
|---|---|---|
| Brand | `zamzam-green` | Big fills, emblem panels, headlines 24px+. **Never small text** (4.4:1 on white). |
| Action | `zamzam-green-700` | Buttons, links, prices. White text on it. |
| Depth | `zamzam-green-900` | Footers and dark posts. Parchment, gold or crescent-yellow text on it. |
| Ground | `parchment` → `sand` → `white` | Pages use parchment; cards are white or sand. |
| Offer | `gold` | "Shop now", Deal of the Week, Eid accents. Ink text on it. |
| Sale | `sale-red` | Discounts **only**. Never decorative. |

**Ratio for any layout or post:** ~60% parchment or deep green ground, ~30% brand greens, ≤10% gold or red accent.

**Retired:** the navy `#1a1d3e` and teal `#448477` from the current WordPress theme. They don't belong to the logo. Replace them with `zamzam-green-900` and `zamzam-green`.

### Typography
| Use | Family | Why |
|---|---|---|
| English display | **Roboto Slab** 600–700 | A slab serif that echoes the logo wordmark. Already loaded on the site. |
| English text and UI | **Inter** 400–600 | Already on the site, very legible on mobile. |
| Urdu | **Noto Nastaliq Urdu** | Proper Nastaliq for headlines and captions. Line height ≈ 2× size. |
| Arabic | **Amiri** | Classical Naskh for du'a, verse panels and Arabic titles. |

All four are free Google Fonts: `https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@600;700&family=Inter:wght@400;600&family=Noto+Nastaliq+Urdu:wght@400;700&family=Amiri:wght@400;700&display=swap`.

Rules: one display line plus one support line per post. Urdu text is never smaller than 16px on screen, or 28px on a 1080px post. Set Urdu and Arabic with `dir="rtl"`.

### Layout, shape and imagery
- **Spacing** on a 4px base (`space-1` … `space-16`). Social posts use a **64px safe margin** on a 1080px canvas.
- **Corners:** `radius-md` (10px) echoes the logo's rounded emblem. Banners use `radius-lg`, chips `radius-pill`.
- **Pattern:** a quiet **8-point star (khatam)** or geometric lattice at 6–10% opacity on green grounds. It is decoration, never behind body text.
- **Product imagery:** real book covers on parchment or a soft green studio backdrop, as in the site's "New Arrival" banner, with `shadow-book`. Avoid AI-generated scenes of people *[confirm: the site currently uses Gemini images]*.
- **People:** hands holding books, open pages and flat lays are fine. Faces only with client approval *[confirm]*.

## 4. Logo
See **Assets → Logos**. The master is the client's Illustrator file (`zamzam-logo-master.pdf`, Illustrator 24, vector). Official colours in it: green `#3b8476`, crescent and lettering yellow `#fff685`, white keyline, near-black outline `#231f20`.
- **Emblem** (the primary mark: green arched panel, crescent, calligraphy and ZAM ZAM PUBLISHERS). Use `zamzam-emblem.svg` everywhere it can be vector (web, print, Canva and Figma) and `zamzam-emblem-1024.png` where a PNG is needed.
- **Social avatar:** `zamzam-avatar-1080.png` (emblem centred on parchment) for every profile picture, so all channels match.
- **Horizontal lockup** (emblem, slab wordmark and "Book Sellers & Exporters") for the website header, invoices and export catalogues. Only a web raster exists so far *[confirm: request the lockup as vector too]*.
- Clear space: ¼ of the emblem's width on all sides. Minimum size: emblem 32px tall on screen, 12 mm in print.
- Its white keyline and dark outline let the emblem sit on parchment, white, sand **and** deep green. **Don't** recolour, stretch, rotate, add shadows or glows, or place it over busy photos.

## 5. Components (store and social)
| Component | Use |
|---|---|
| **Button** | Primary green, Offer gold, Outline. One primary per view. Verb first: "Add to cart", "Shop Ramadan picks". |
| **Badge** | Sale %, New, Bestseller, language (EN / اردو / عربي), Imported. |
| **ProductCard** | Book cover, bilingual title, author, language chip, price with strike-through. |
| **AnnouncementBar** | The site-wide strip: free delivery, sale live, Ramadan dispatch cut-off. |
| **SocialPost** | Three 1:1 templates (New Arrival, Deal of the Week, Hadith/Quote) as the base for the campaign calendar. |

## 6. Iconography
Line icons with a 1.75px stroke and rounded joins, coloured `zamzam-green-700` on light grounds and `parchment` on dark (e.g. Lucide: book-open, truck, gift, moon-star, globe). Never use icons as stand-ins for sacred calligraphy.

## 7. Using this system (for designers and agents)
- Colours, type, spacing and radii are tokens. Use the token **name**, never a raw hex.
- Components are plain HTML and CSS with a `zz-` class prefix (`components/bundle.css`), so they port to WooCommerce, Solvexo, Canva or Figma.
- See the **Social Media** section for sizes and templates, and **Content Guidelines** for religious-content rules.
