# VerifAi pitch film, review

**File** `renders/pitch_2026-12-05_11-39-33.mp4` · 1920x1080 · 30 fps · 2:43.9 · 35.2 MB

## The clock

The recording is the clock, not the written script. The script runs to 2:48 where the
audio ends at 163.87 s, and single lines drift up to four seconds, so every cue was
measured off the file:

    ffmpeg -i assets/audio.mp3 -af silencedetect=noise=-30dB:d=0.35 -f null -

The three voice changes land at **26.20 / 119.16 / 140.35**, not at 28 / 118 / 142 as the
script marks them. Each gets a hard sweep and a whoosh.

## What is on screen

Nineteen scenes in four acts, every scene its own file in `compositions/`.

| Act | Scenes | What carries it |
| --- | --- | --- |
| 1, the problem | hook, stat, blindspot, team | the BSTI standard mark, a 24 pack grid, the supply chain going dark |
| 2, the product | chain, vision, voice, rag, intel, moat, stake | **real screens, shot from the running app** |
| 3, the goals | sdg3, sdg12, sdg16 | the SDG marks beside the regulator screens that serve each target |
| 4, the business | cost, price, beachhead, scale, sign | 85 paisa, who pays, Dhaka, the world |

Every product shot in `assets/ui/` is a screenshot of the real app driven through its own
flows (scan, passport, scratch, reveal, verdict, clone, photo check, voice report, and six
role consoles), not a drawing of it. The script that took them is in the session scratch
folder; re-running it needs the dev server on.

## Checked

- `check`: **0 errors.** Three warnings left on purpose: `index.html` is long because the
  23 audio clips live on the root, and `caps.html` / `chrome.html` are dense because the
  skill asks for one captions host and one overlay host.
- Frames read at every scene and every seam, not just linted. Six passes fixed: the page
  background behind the phone screenshots' rounded corners, a grey slab where the team
  hairline should be, an empty caption pill, a washed-out veil, a map band standing in for
  a map, and `৬০.৯৭` where `৮৫` belonged.
- Mix measured on the rendered file: **-14.8 LUFS integrated, -1.0 dBTP, no clipping.**
  An onset lands within 0.3 s of all ten checked cues.

## Sound

Voiceover, plus a whoosh on each voice change, a pop on each landing (seal, counter, claim
tags, the three photo callouts, the SDG marks, the price) and a soft tap on each screen
change. Effects are the bundled set, placed so each peak lands one frame after its picture.

**There is no music bed.** No music source is reachable from this machine: the HeyGen CLI
is not installed and there is no local model, and writing a bed in code is worse than none.
To add one later: install the HeyGen CLI, `hyperframes auth login`, then
`hyperframes media-use resolve --type bgm --intent "..."`, place it at `data-volume="0.14"`
under the voice, and re-render.

## Known soft spots

- The narration was mastered from -20.3 LUFS to level; the untouched original is kept at
  `assets/audio-raw.mp3`.
- `bd-divisions.webp` is 250 px wide and is drawn at 700 px tall in `beachhead`, so its
  edge is soft. It is a flat silhouette, so it holds, but a larger source would be better.
- `bd-map.webp` is no longer used. It is a 2400x576 basemap band, not a Bangladesh
  silhouette, and behind the map it read as a lopsided smudge rather than texture.
- The six tiles in `stake` are thumbnails. They are meant to read as six real consoles
  rather than to be read.
- Measured, not heard: nobody listened to this render.
