# A Family's Day Spent the Sunnah Way!: 40 s promo reel

- **File:** `family-day-sunnah-promo-720p.mp4`, 720×1280 (9:16), 30 fps, 40 s, H.264 + AAC
- **Voice-over:** Danish Tufail (ElevenLabs, eleven_v4), English, warm and cheerful, `voiceover-danish-tufail-english.mp3`
- **Background:** the Salawat track ("Allahumma Salli Ala Muhammad wa Ali Muhammad"), mixed low under the voice, rising for the outro
- **Outro:** Zam Zam logo animation
- **Style:** the book's own pastel sky, rainbow and clouds, with bouncy "jelly" kids' typography (Baloo 2), floating hearts and 4-point sparkles

## Script

> Dear children… did you know you have a very special hero? Our beloved Nabi Muhammad, sallallahu alayhi wasallam! Presenting — A Family's Day Spent the Sunnah Way! Join a happy family through a whole day of sunnahs — SubhanAllah on the stairs, the car du'a, salaam when entering home, eating the sunnah way, a little qayloola nap… and Barakah with milk! Practise these sunnahs, make our Nabi happy… and Allah will be happy with us. Order now, from Zam Zam Publishers!

## Scenes

| Time | Scene |
|---|---|
| 0–4.3 s | "Dear children…" speech bubble, then letters of "VERY SPECIAL" drop in and "HERO?" jelly-pops |
| 4.3–8.4 s | Masjid an-Nabawi illustration rises with turning light rays: "Our beloved Nabi Muhammad ﷺ" |
| 8.4–12 s | "PRESENTING": the cover spins in with a 3D flip, pulses on each title word, then a shine and a "NEW BOOK FOR KIDS!" sticker |
| 12–15 s | "Join a happy family": a sun travels a dashed arc and turns into a moon, with "A WHOLE DAY of Sunnahs!" |
| 15–24.3 s | 6 whip-pan sunnah cards using the book's illustrations, one on each spoken word, with a progress track: stairs, car du'a, salaam, eating, qayloola, milk |
| 24.3–29.5 s | "Practise these sunnahs": a beating heart, "Make our Nabi ﷺ HAPPY… and Allah will be happy with us!" |
| 29.5–33 s | Booklet mockup rises with a shine, ORDER NOW, WhatsApp 0302 8478552, website |
| 33–40 s | Zam Zam logo outro |

Flash check: max frame-to-frame luminance jump 35.7 (threshold 40), no flags.

## Rebuild

```bash
cd source && python3 build.py && node render.js $PWD/reel.html /abs/out/frames 30 40
```

`mock.py` builds `img/mock.png` from the front cover (page 1).
