# KWBF 2026 invitation reel (Urdu)

`kwbf-2026-invitation-reel-720p.mp4`: 720×1280, 30 fps, 30 s.

- Urdu voiceover by Danish Tufail (ElevenLabs eleven_v4), sped up 10% to fit. The original take is `voiceover-danish-tufail-urdu.mp3`.
- "My Heart Calls Ya Allah" plays underneath, about 14 dB below the voice. It rises a little once the voice ends and fades out at the end.
- Footage: the client's stall photos and videos of Stall 58 (from the Drive folder), colour-graded.
- Scenes: Salaam → invitation card → KWBF 2026 on the stall → 17–21 Dec / Expo Centre Karachi → Hall 1 · Stall 58 → book-category montage (Quran, Tafaseer, Ahadith, Fiqh, children's books) → "sab aik hi jagah" grid → "bring your family" → Zam Zam logo outro.

Voiceover script:
السلام علیکم! زم زم پبلشرز آپ کو دل کی گہرائیوں سے دعوت دیتا ہے — کراچی ورلڈ بک فیئر، دو ہزار چھبیس۔ سترہ سے اکیس دسمبر، ایکسپو سینٹر کراچی۔ ہال نمبر ایک، اسٹال نمبر اٹھاون پر تشریف لائیں۔ قرآنِ مجید، تفاسیر، احادیث، فقہ اور بچوں کی دلچسپ کتابیں — سب ایک ہی جگہ۔ اپنے اہلِ خانہ کے ساتھ ضرور آئیں… زم زم پبلشرز، آپ کا منتظر!

Rebuild: extract the clip frames listed in `source/clips.txt` into `source/v/<name>/%03d.jpg` (30 fps), run `python3 build.py`, then `node render.js <abs>/reel.html <framesDir> 30 30`. Mux with the mix (see the audio notes above).
