# Quraan Made Easy: promo reel

- **File:** `quraan-made-easy-promo-720p.mp4`. 720×1280 (9:16), 60 s, 30 fps, H.264 + AAC.
- **Voice-over:** ElevenLabs, Danish Tufail (Urdu, warm and inspiring), sped up ×1.1. "Quraan Made Easy" (4.9–7.6 s of the take) is a separate pickup line written in English so it is pronounced correctly. `voiceover-danish-tufail-urdu.mp3` is the patched take before speed-up.
- **Music:** "My Heart Calls Ya Allah", kept low under the voice and brought up for the outro.
- **Artwork and footage:** the front cover, the jacket spine, the 3D mockup, inside pages 71–76 and the flip-through video, all from the client's Drive folder. The medallion was cut out of the cover with `cut.py` (OpenCV GrabCut).

## VO script
کیا آپ قرآنِ مجید کو صرف پڑھنا نہیں… سمجھنا بھی چاہتے ہیں؟ پیش ہے — قرآن میڈ ایزی! سورۃ الفاتحہ سے سورۃ الناس تک، مکمل قرآنِ مجید — عربی متن کے ساتھ آسان اور رواں انگریزی ترجمہ۔ ہر آیت کے ساتھ بریکٹ میں مختصر وضاحت، تاکہ مشکل بات بھی آسانی سے سمجھ آ جائے۔ ترجمہ: مولانا اسماعیل ابراہیم۔ اور اسے اسلامک ریسرچ آرگنائزیشن نے، مفتی افضل حسین الیاس رحمہ اللہ کی نگرانی میں تیار کیا ہے۔ نیا، نظرثانی شدہ ایڈیشن… مکمل فہرست… اور موضوعات کا تفصیلی انڈیکس — جس سے آپ کسی بھی موضوع کی آیات فوراً تلاش کر سکیں۔ طلبہ ہوں، اساتذہ ہوں، یا وہ نوجوان جو انگریزی میں قرآن سمجھنا چاہتے ہیں — یہ کتاب ہر گھر کی ضرورت ہے۔ قرآن کو سمجھیں، اس پر عمل کریں، اور اپنی زندگی کو روشن کریں۔ آج ہی آرڈر کریں… زم زم پبلشرز!

## Scenes
| Time | Scene |
|---|---|
| 0–4.7 s | Hook over a scrolling wall of the book's pages: "قرآنِ مجید". The word "پڑھنا" is struck through, then "سمجھنا بھی!" pops in with a shockwave |
| 4.7–11.5 s | The cover medallion spins in under turning light rays. "QURAAN / MADE EASY" letters drop in, then the "Surah Al Fatiha → Surah An Naas" pill and a "مکمل قرآنِ مجید" seal |
| 11.5–20.5 s | Zoom through the medallion onto page 71. The camera moves to the Arabic text, then the English translation (with a highlighter sweep), then the notes in brackets. Ends on "مشکل بات بھی — آسانی سے سمجھ آئے" |
| 20.5–29.5 s | Title page from the flip-through video in a frame. Nameplates for the translator, the Islamic Research Organization and Mufti Afzal Hoosen Elias |
| 29.5–38.4 s | 3D carousel of video cards: new revised edition, full contents, detailed subject index with a moving magnifier |
| 38.4–45.6 s | "یہ کتاب کس کے لیے؟" Students, teachers and youth cards fly in over the page wall. Then the 3D mockup photo: "یہ کتاب ہر گھر کی ضرورت" |
| 45.6–53 s | "قرآن کو سمجھیں · اس پر عمل کریں · زندگی روشن کریں", then the spinning paperback book mockup (rendered by `source/mock.py` from the cover and jacket spine), ORDER NOW, WhatsApp and the website |
| 53–60 s | Zam Zam logo outro |

## Rebuild
`source/` holds the HTML timeline. Run `python3 build.py` to build it.

The video frames are not committed. Extract them from the client video (`video_20261216_160213.mp4`) into `source/v/<clip>/%03d.jpg` with `-vf "fps=30,scale=720:-1"`. Each clip is `name start length` in seconds:

| Clip | Start (s) | Length (s) |
|---|---|---|
| cover | 0 | 2.6 |
| title | 6.5 | 3.2 |
| contents | 12.4 | 2.8 |
| index | 37 | 2.8 |

Then render the frames:

```bash
node render.js <abs reel.html> <abs out dir> 30 60
```

Finally, encode the frames with the mixed audio.
