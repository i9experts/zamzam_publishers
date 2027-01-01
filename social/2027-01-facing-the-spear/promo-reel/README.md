# Facing the Spear: 40 s promo reel (English)

- `facing-the-spear-promo-720p.mp4`: 720×1280, 30 fps, 40 s, H.264 + AAC, mixed to -16 LUFS
- Voiceover: ElevenLabs, voice Danish Tufail (eleven_v4), English (`voiceover-danish-tufail-english.mp3`)
- Background: Salawat (Allahumma Salli Ala Muhammad) at about -30 LUFS under the voice, rising after the VO ends, into the Zam Zam logo outro

## Voiceover script

> A lonely road… a pious Sahabi… and an armed thief who wants his life! What would you do? Abu Mi'laq, radiyallahu anhu, asked for just one thing: to pray. Four rak'ahs… and a heartfelt du'a: "O Helper, help me!" And Allah sent help from the heavens! Facing the Spear: a true story from the Dolphin Series, by Moulana Ebrahim Muhammad. Teach your children the power of du'a, and trust in Allah. Order now, from Zam Zam Publishers!

## Scenes (synced to word timings)

| Time | Scene |
|---|---|
| 0–6 s | Night version of the cover forest and a moon: "A lonely road… a pious Sahabi…". Then the spear thrusts in with a red pulse and "ARMED THIEF!" slams onto the screen |
| 6–7 s | "What would you do?" with a big swinging "?" |
| 7–12.5 s | "Abu Mi'laq رضي الله عنه", "asked for just 1 thing…", "TO PRAY" |
| 12.5–17.5 s | "4 Rak'ahs", the Arabic du'a box from the book (page 5), "O Helper, help me!" |
| 17.5–20 s | Light beams from the sky over the book's illustration: "Allah sent help from the heavens!" |
| 20–26 s | The 3D book flies in, FACING THE SPEAR slams in letter style, the Dolphin Series No.10 badge spins in, then "A TRUE STORY" and the author |
| 26–29.5 s | Inside pages fan out: "Teach your children", "The power of du'a", "Trust in Allah" |
| 29.5–32.5 s | CTA: ORDER NOW, WhatsApp 0302 8478552, zamzampublishers.com.pk |
| 32.5–40 s | Zam Zam logo outro animation |

Checks: largest frame-to-frame brightness jump is 30.5 (no flash flags).

## Rebuild
`source/`: `python3 build.py` → `reel.html`; `node render.js $PWD/reel.html frames 30 40`; then encode with ffmpeg together with the VO and Salawat mix. `build.py` needs a `v/` folder with at least one subfolder (this reel uses no video clips: create `v/none/001.jpg`).
