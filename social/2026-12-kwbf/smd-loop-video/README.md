# KWBF 2026 SMD screen loop video

`zamzam-kwbf-2026-smd-loop-720p.mp4`: 1280×720, 30 fps, 97 s, H.264 + AAC. Built to play on repeat on the stall screen at Karachi World Book Fair 2026 (Stall 58, Hall 1, Expo Centre, 17–21 Dec).

- No voiceover. The background track is "My Heart Calls Ya Allah", faded in and out so the loop restart is smooth.
- The last frame matches the first, so it loops without a visible jump. Set the player to repeat.
- Order: intro, then Quran & Qaida (8 titles), Urdu & Arabic (37), English (15), Children's (15), then a stall/website end card. That is 75 titles in all, each shown with its name.
- Covers are the front covers from the client's Drive folder. Full back+spine+front artworks were cropped to the front (crop boxes are in `source/crop.py`).

Rebuild: `python3 source/build.py`, then `node source/render.js <abs path>/index.html <framesDir> 30 97`, then encode with ffmpeg.

## 9:16 version

`zamzam-kwbf-2026-smd-loop-9x16-720p.mp4`: 720×1280, 30 fps, 92.4 s. It has the same 75 titles, intro, section cards, end card and music as the 16:9 version. Each page shows 6 books on two shelves of 3. Like the 16:9 version, it loops seamlessly. The template is in `source-9x16/` and uses the same `img/` and `books.json` as `source/`.
