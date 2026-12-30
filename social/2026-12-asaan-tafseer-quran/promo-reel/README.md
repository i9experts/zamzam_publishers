# آسان تفسیر قرآنِ مجید (Asaan Tafseer Quran Majeed): 40 s promo reel

- **File:** `asaan-tafseer-quran-promo-720p.mp4`, 720×1280 (9:16), 30 fps, 40 s, H.264 + AAC
- **Voice-over:** Danish Tufail (ElevenLabs, eleven_v4), Urdu, `voiceover-danish-tufail-urdu.mp3`
- **Background:** the Salawat track ("Allahumma Salli Ala Muhammad wa Ali Muhammad"), mixed low under the voice, rising for the outro
- **Outro:** Zam Zam logo animation
- **Palette:** the cover's maroon #5a2333/#7a3346, cream #f6ecd9 and gold #e9c46a. Type: Noto Nastaliq Urdu, with Amiri for قرآنِ مجید

## Script

> قرآنِ مجید… اللہ کا کلام، جو ہر دل کی ضرورت ہے۔ مگر کیا آپ اسے سمجھ کر پڑھتے ہیں؟ پیش ہے — آسان تفسیر قرآنِ مجید! مولانا خالد سیف اللہ رحمانی کی مستند تفسیر — سورۂ فاتحہ سے سورۂ ناس تک، مکمل ایک جلد میں، ایک ہزار آٹھ سو اسّی صفحات۔ آسان زبان… مستند حوالے… اور ہر آیت کا مفہوم واضح۔ گھر، مسجد اور مدرسہ — ہر جگہ کے لیے۔ آج ہی منگوائیں… Zam Zam Publishers سے!

## Scenes

| Time | Scene |
|---|---|
| 0–5 s | Gold "قرآنِ مجید" blooms out of a blur with a glowing halo; "اللہ کا کلام / جو ہر دل کی ضرورت ہے" rises |
| 5–8 s | Over the real page-flip footage: the question appears word by word, "سمجھ کر" is highlighted gold, and a big "؟" slams in |
| 8–11 s | The cover medallion spins in under rotating light rays: "پیش ہے", then "آسان تفسیر" slams and "قرآنِ مجید" blooms |
| 11–14.5 s | Real cover footage drops in, the author's nameplate wipes open, and a "مستند تفسیر" stamp hits with a shake |
| 14.5–21 s | Page-flip footage in a frame: سورۂ فاتحہ → سورۂ ناس pills with an arrow, "مکمل ایک جلد", a counter racing to 1880 صفحات |
| 21–25.4 s | A real tafseer page (Surah Fatiha) tilts in with a camera push, and three gold bars slide in: آسان زبان / مستند حوالے / ہر آیت کا مفہوم واضح |
| 25.4–28.8 s | گھر / مسجد / مدرسہ icon cards pop on each word, then "ہر جگہ کے لیے" |
| 28.8–32.5 s | 3D book mockup rises with a shine: "آج ہی منگوائیں", WhatsApp 0302 8478552, website |
| 32.5–40 s | Zam Zam logo outro |

Flash check: max frame-to-frame luminance jump 18.7 (threshold 40), no flags.

## Rebuild

The video clips in `v/` are not committed (they are large). Re-extract them from the Drive videos: `cover` v1 0.2 s +2.5 s; `flip` v1 27 s +4 s; `toc` v1 18.5 s; `anfal` v1 47.5 s; `saba` v1 66 s; `back` v2 0.1 s. Use the standard `fps=30,scale=720:-1,eq…,unsharp` filter. Then run:

```bash
cd source && python3 build.py && node render.js $PWD/reel.html /abs/out/frames 30 40
```

`mock.py` builds `img/mock.png` (a thick 1880-page volume with a maroon spine) from the front cover.
