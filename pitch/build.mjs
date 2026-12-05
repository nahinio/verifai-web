/**
 * Emits the pitch film's root and scene files.
 *
 * Scene windows come from the recording, not the written script: measured with
 *   ffmpeg -i assets/audio.mp3 -af silencedetect=noise=-30dB:d=0.35 -f null -
 * The script runs to 2:48 where the audio ends at 2:43.87 and single lines
 * drift up to four seconds, so the recording is the clock.
 *
 * Run: node build.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs'

export const DUR = 163.87
export const WIPES = [26.2, 119.16, 140.35]

/** id, start, end, caption, act. Beats are absolute seconds. */
export const SC = [
  ['hook', 0, 7.4, 'But is it real?', 1, [0, 2.53, 5.88]],
  ['stat', 7.4, 14.2, 'Half the samples failed', 1, [7.55, 12.14]],
  ['blindspot', 14.2, 18.0, 'Nobody can see where', 1, [14.35, 16.0]],
  ['team', 18.0, 26.2, 'Team Peak Unemployment', 1, [18.07, 19.1, 21.4, 23.1]],
  ['chain', 26.2, 48.2, 'One code, one claim', 2, [26.5, 30.35, 36.12, 37.9, 42.7, 46.4]],
  ['vision', 48.2, 61.4, 'No code? Just show it', 2, [48.4, 53.0, 59.95]],
  ['voice', 61.4, 72.1, 'Or just talk to it', 2, [61.6, 63.4, 65.4, 69.1]],
  ['rag', 72.1, 80.9, 'Answers with a source', 2, [72.3, 74.4, 76.6, 78.4]],
  ['intel', 80.9, 89.4, 'Clone hotspots, ranked', 2, [81.1, 82.0, 85.2]],
  ['moat', 89.4, 99.0, 'Nothing else does this', 2, [89.6, 90.9]],
  ['stake', 99.0, 119.16, 'Six roles, one record', 2, [99.2, 101.2, 103.38, 105.38, 107.76, 109.76, 115.88]],
  ['sdg3', 119.16, 127.45, 'SDG 3.9', 3, [119.31, 121.35]],
  ['sdg12', 127.45, 133.2, 'SDG 12.4', 3, [127.63, 129.74]],
  ['sdg16', 133.2, 140.35, 'SDG 16.6', 3, [133.32, 136.11]],
  ['cost', 140.35, 144.3, '85 paisa a label', 4, [140.5, 141.5]],
  ['price', 144.3, 148.8, 'Brands pay, everyone else free', 4, [144.45, 146.0, 147.0]],
  ['beachhead', 148.8, 152.15, 'Start in Dhaka', 4, [148.95, 149.5]],
  ['scale', 152.15, 158.0, 'Built for the world', 4, [152.3, 152.9, 156.3]],
  ['sign', 158.0, 163.87, '', 4, [158.2, 159.8, 161.2]],
]

export const ACT_INK = { 1: 'var(--danger)', 2: 'var(--brand)', 3: 'var(--blue)', 4: 'var(--ink)' }

/** Brand tokens, lifted from src/styles/index.css so the film matches the product. */
export const TOKENS = `
      --bg:#FBFBFA; --surface:#FFFFFF; --surface-2:#FAFAFB; --surface-3:#F1F2F5;
      --line:#E8E9ED; --line-2:#D7D9E0;
      --ink:#14171C; --ink-2:#585F6B; --ink-3:#727986;
      --brand:#15803D; --brand-strong:#116632; --brand-bright:#46BC4B; --brand-tint:#EAF6EC;
      --danger:#C9382B; --danger-strong:#A8281C; --danger-tint:#FDF0EE;
      --warn:#AE8347; --warn-tint:#FDF2DF; --blue:#3D63DD; --blue-tint:#EDF1FD;
      --sh-sm:0 1px 2px rgba(20,23,28,.04), 0 1px 3px rgba(20,23,28,.05);
      --sh-lg:0 2px 4px rgba(20,23,28,.04), 0 12px 28px rgba(20,23,28,.08);
      --sh-xl:0 10px 24px rgba(20,23,28,.08), 0 30px 70px rgba(20,23,28,.12);`

/** Bangla and the serial mono face are not bundled, so they ship with the project. */
export const FACES = `
    @font-face{font-family:"Hind Siliguri";font-weight:400;font-display:block;
      src:url('assets/fonts/hind-siliguri-1.woff2') format('woff2')}
    @font-face{font-family:"Hind Siliguri";font-weight:600;font-display:block;
      src:url('assets/fonts/hind-siliguri-7.woff2') format('woff2')}
    @font-face{font-family:"Hind Siliguri";font-weight:700;font-display:block;
      src:url('assets/fonts/hind-siliguri-10.woff2') format('woff2')}
    @font-face{font-family:"Spline Sans Mono";font-weight:300 700;font-display:block;
      src:url('assets/fonts/spline-sans-mono-latin.woff2') format('woff2')}`

/** Type and surface rules every scene shares. */
export const BASE = `
    #root{position:absolute;inset:0;font-family:Inter,sans-serif;color:var(--ink);
      -webkit-font-smoothing:antialiased}
    .pad{position:absolute;inset:0;padding:150px 150px 185px}
    .mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
      justify-content:center;text-align:center;padding:0 150px 40px}
    .kicker{font-size:28px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3)}
    .h1{font-size:104px;font-weight:700;letter-spacing:-.04em;line-height:1.02}
    .h2{font-size:72px;font-weight:700;letter-spacing:-.035em;line-height:1.06}
    .h3{font-size:44px;font-weight:600;letter-spacing:-.025em;line-height:1.12}
    .body{font-size:30px;line-height:1.45;color:var(--ink-2)}
    .mono{font-family:"Spline Sans Mono",monospace;letter-spacing:-.01em}
    .bn{font-family:"Hind Siliguri",Inter,sans-serif}
    .g{color:var(--brand)} .r{color:var(--danger)} .w{color:var(--warn)} .bl{color:var(--blue)}
    .card{background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:var(--sh-lg)}
    .pill{display:inline-flex;align-items:center;gap:12px;border:1px solid var(--line-2);
      background:var(--surface);border-radius:999px;padding:12px 26px;font-size:28px;font-weight:600;
      box-shadow:var(--sh-sm)}
    .pill i{width:12px;height:12px;border-radius:999px;display:block;flex:none}
    .hid{opacity:0}
    .ph{display:block;filter:drop-shadow(0 26px 56px rgba(20,23,28,.20))}
    .bw{border-radius:18px;overflow:hidden;background:var(--surface);
      border:1px solid var(--line);box-shadow:var(--sh-xl)}
    .bw-bar[data-layout-ignore]{height:44px;display:flex;align-items:center;gap:9px;padding:0 18px;
      background:var(--surface-3);border-bottom:1px solid var(--line)}
    .bw-bar i{width:11px;height:11px;border-radius:999px;background:var(--line-2);display:block;flex:none}
    .bw-url{margin-left:16px;font-size:15px;color:var(--ink-3);font-family:"Spline Sans Mono",monospace}
    .bw img{display:block;width:100%}
    .ring{position:absolute;border:3px solid var(--brand);border-radius:14px;
      box-shadow:0 0 0 6px rgba(21,128,61,.14)}
    .ring.bad{border-color:var(--danger);box-shadow:0 0 0 6px rgba(201,56,43,.14)}
    .note{position:absolute;display:flex;align-items:center;gap:10px;background:var(--surface);
      border:1px solid var(--line-2);border-radius:12px;padding:13px 20px;font-size:28px;
      font-weight:600;box-shadow:var(--sh-lg);white-space:nowrap}
    .note i{width:10px;height:10px;border-radius:999px;display:block;flex:none}
    .clip{position:absolute;inset:0}`

/** A pack drawn rather than photographed, matching the product art on the site. */
export const PACK = (fill, stroke) => `<svg viewBox="0 0 100 120" width="100%" height="100%">
        <rect x="30" y="4" width="40" height="14" rx="4" fill="${stroke}" opacity=".9"/>
        <rect x="18" y="18" width="64" height="98" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
        <rect x="30" y="44" width="40" height="5" rx="2.5" fill="${stroke}" opacity=".45"/>
        <rect x="30" y="58" width="28" height="5" rx="2.5" fill="${stroke}" opacity=".3"/></svg>`

/** A real app screen, shot from the running product. */
export const PHONE = (id, src, h = 770) =>
  `<img id="${id}" class="ph" style="height:${h}px;border-radius:${(h * 0.0531).toFixed(1)}px"
            src="assets/ui/${src}.webp" alt="" />`

export const BROWSER = (id, src, url, w = 1180) =>
  `<div id="${id}" class="bw" style="width:${w}px">
          <div class="bw-bar" data-layout-ignore><i></i><i></i><i></i><span class="bw-url">${url}</span></div>
          <img src="assets/ui/${src}.webp" alt="" />
        </div>`

export const TICK = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor"
        stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 5.5"/></svg>`
export const CROSS = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor"
        stroke-width="3.2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>`

/** Writes one scene file. `body` and `js` are already local to the scene clock. */
export function scene(id, dur, css, body, js) {
  const html = `<template>
  <style>
    #root{${TOKENS.replace(/\n\s+/g, ' ').trim()}}
${FACES}
${BASE}
${css}
  </style>
  <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
${body}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
${js}
    window.__timelines["${id}"] = tl;
  </script>
</template>
`
  mkdirSync('compositions', { recursive: true })
  writeFileSync(`compositions/${id}.html`, html)
  return html
}
