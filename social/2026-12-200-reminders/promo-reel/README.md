# 200 Reminders for Muslim Teenagers: 40 s promo reel

- **File:** `200-reminders-promo-720p.mp4`, 720×1280 (9:16), 30 fps, 40 s, H.264 + AAC
- **Voice-over:** Danish Tufail (ElevenLabs, eleven_v4), English, `voiceover-danish-tufail-english.mp3`
- **Background:** the Salawat track ("Allahumma Salli Ala Muhammad wa Ali Muhammad"), mixed low (about -30 LUFS) under the voice, rising for the outro
- **Outro:** Zam Zam logo animation (arch, emblem reveal, end card)
- **Palette:** the cover's navy #2b2d3c and orange #f5a51b, with cream #f7f2e7. Type: Saira Condensed for impact words, Cinzel to match the cover, Inter for details

## Script

> Are you worried about your teenager's Iman? Presenting — 200 Reminders for Muslim Teenagers, by Hafsa Ahsan. Two hundred short, powerful reminders — on worship, career, technology, relationships, personality, money, family… and even sports. Discuss one reminder a day… ask what it means to them… and turn it into real action. For parents, for teachers, and for teens themselves. Help them stay steadfast on Islam. Order now… from Zam Zam Publishers!

## Scenes

| Time | Scene |
|---|---|
| 0–3 s | Hook: "WORRIED / ABOUT YOUR TEEN'S / IMAN?" words slam in with motion blur and shake, then a glitch on IMAN? |
| 3–7.9 s | A counter races 0 → 200 and punches, then REMINDERS wipes in, the subtitle rises and "by Hafsa Ahsan" gets an underline |
| 7.9–10.7 s | Real inside pages (p. 7, 95, 96) fly in as a card stack: "SHORT. POWERFUL." |
| 10.7–18 s | A grid of 8 category tiles, each popping and lighting up on its spoken word: Worship, Career, Technology, Relationships, Personality, Money Matters, Family, Sports |
| 18–24 s | A flip calendar ("One reminder a day", Day 1 → 2 → 3…) with steps 1 DISCUSS, 2 ASK, 3 ACT sliding in |
| 24–27 s | "MADE FOR" PARENTS / TEACHERS / TEENS slams |
| 27–33 s | "HELP THEM STAY STEADFAST ON ISLAM", then the 3D paperback mockup rises with a shine sweep, ORDER NOW, WhatsApp 0302 8478552, zamzampublishers.com.pk |
| 33–40 s | Zam Zam logo outro |

Moving diagonal stripes, a scrolling category ticker, drifting 4-point sparkles, grain and a vignette run underneath throughout.

## Rebuild

```bash
cd source && python3 build.py && node render.js $PWD/reel.html /abs/out/frames 30 40
```

Then mix `vo.wav` + `bed.wav` and encode, using the same ffmpeg steps as the other reels. `mock.py` builds `img/mock.png` from the cover jacket scan.

Flash check: max frame-to-frame luminance jump 15.8 (threshold 40), no flags.
