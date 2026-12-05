/** Root, persistent chrome, captions and Act 1. Run: node scenes-a.mjs */
import { writeFileSync } from 'node:fs'
import { SC, DUR, WIPES, ACT_INK, TOKENS, PACK, scene } from './build.mjs'

const S = Object.fromEntries(SC.map(s => [s[0], { start: s[1], end: s[2] }]))
/** Absolute second -> seconds from this scene's start. */
const L = (id, t) => +(t - S[id].start).toFixed(2)
const D = id => +(S[id].end - S[id].start).toFixed(2)
const N = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('\n')

/* ------------------------------------------------------------------ root */

const hosts = SC.map(([id, st, en]) => `      <div
        id="${id}"
        data-composition-id="${id}"
        data-composition-src="compositions/${id}.html"
        class="clip"
        data-start="${st}"
        data-duration="${+(en - st).toFixed(2)}"
        data-track-index="0"
        data-track-kind="graphics"
        data-width="1920"
        data-height="1080"
      ></div>`).join('\n')

writeFileSync('index.html', `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>VerifAi pitch</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      :root {${TOKENS}
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1920px; height: 1080px; overflow: hidden; background: var(--bg); }
      #root { width: 1920px; height: 1080px; font-family: Inter, sans-serif; }
      /* Untimed full-bleed ground, as a child so shader work cannot drop it. */
      #ground { position: absolute; inset: 0; background: var(--bg); z-index: 0; }
      #weave {
        position: absolute; inset: 0; z-index: 1; opacity: .5;
        background-image:
          linear-gradient(to right, rgba(20,23,28,.045) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(20,23,28,.045) 1px, transparent 1px);
        background-size: 64px 64px;
      }
      .clip { position: absolute; inset: 0; }
      [data-track-kind="graphics"] { z-index: 10; }
      #caps { z-index: 20; }
      #chrome { z-index: 30; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${DUR}"
      data-width="1920"
      data-height="1080"
    >
      <div id="ground"></div>
      <div id="weave"></div>

${hosts}

      <div
        id="caps"
        data-composition-id="caps"
        data-composition-src="compositions/caps.html"
        class="clip"
        data-start="0"
        data-duration="${DUR}"
        data-track-index="1"
        data-track-kind="captions"
        data-width="1920"
        data-height="1080"
      ></div>

      <div
        id="chrome"
        data-composition-id="chrome"
        data-composition-src="compositions/chrome.html"
        class="clip"
        data-start="0"
        data-duration="${DUR}"
        data-track-index="2"
        data-width="1920"
        data-height="1080"
      ></div>

      <audio
        id="vo"
        class="clip"
        src="assets/audio.mp3"
        data-start="0"
        data-duration="${DUR}"
        data-volume="0.8"
        data-fade-out="0.4"
        data-track-index="3"
      ></audio>

      <audio id="sfx-wh0" class="clip" src="assets/sfx/whoosh.mp3" data-start="26.071" data-playback-rate="1.0" data-duration="0.575" data-volume="0.56" data-track-index="4"></audio>
      <audio id="sfx-wh1" class="clip" src="assets/sfx/whoosh.mp3" data-start="119.021" data-playback-rate="0.94" data-duration="0.612" data-volume="0.56" data-track-index="4"></audio>
      <audio id="sfx-wh2" class="clip" src="assets/sfx/whoosh.mp3" data-start="140.232" data-playback-rate="1.07" data-duration="0.537" data-volume="0.56" data-track-index="4"></audio>
      <audio id="sfx-pop0" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="2.443" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop1" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="11.773" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop2" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="40.213" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop3" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="43.863" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop4" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="55.413" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop5" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="56.513" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop6" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="57.613" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop7" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="119.223" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop8" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="127.543" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop9" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="133.233" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-pop10" class="clip" src="assets/sfx/pop.mp3" data-duration="0.72" data-start="140.713" data-volume="0.84" data-track-index="5"></audio>
      <audio id="sfx-tap0" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="33.06" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap1" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="36.08" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap2" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="37.86" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap3" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="39.86" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap4" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="52.96" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap5" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="92.16" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap6" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="93.61" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap7" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="95.06" data-volume="1.11" data-track-index="6"></audio>
      <audio id="sfx-tap8" class="clip" src="assets/sfx/tap.mp3" data-duration="0.366" data-start="96.51" data-volume="1.11" data-track-index="6"></audio>
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`)

/* ---------------------------------------------------------------- chrome */
/* The wordmark holds top right for the whole film; each voice change gets a
   hard sweep. Both sit above every scene by z-index, set on the host. */

scene('chrome', DUR, `
    #chrome-mark-i{position:absolute;top:60px;right:104px;display:flex;align-items:center;gap:11px;opacity:0}
    #chrome-mark-i img{height:40px;width:auto;display:block}
    #chrome-mark-i .wm{font-size:34px;font-weight:700;letter-spacing:-.03em;line-height:1}
    .wipe-i{position:absolute;inset:0;background:var(--ink)}`,
`    <div id="chrome-mark" class="clip" data-start="1.2" data-duration="${(157.9 - 1.2).toFixed(2)}" data-track-index="0">
      <div id="chrome-mark-i">
        <img src="assets/img/logo.webp" alt="" />
        <span class="wm" data-layout-ignore><span style="color:#4C4C4C">Verif</span><span style="color:#44B046">Ai</span></span>
      </div>
    </div>
${WIPES.map((w, i) => `    <div id="wipe${i}" class="clip" data-start="${(w - .34).toFixed(2)}" data-duration="0.82" data-track-index="1">
      <div class="wipe-i" id="wipe${i}-i"></div>
    </div>`).join('\n')}`,
`    tl.fromTo("#chrome-mark-i", { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, 1.2);
    tl.to("#chrome-mark-i", { opacity: 0, duration: .45, ease: "power2.inOut" }, 157.45);
${WIPES.map((w, i) => `    tl.fromTo("#wipe${i}-i", { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: .3, ease: "power4.in" }, ${(w - .34).toFixed(2)})
      .to("#wipe${i}-i", { scaleX: 0, transformOrigin: "right center", duration: .38, ease: "power3.out" }, ${(w + .02).toFixed(2)});`).join('\n')}`)

/* -------------------------------------------------------------- captions */
/* A few words on a dot, inside the title-safe box. Never a subtitle track. */

const capped = SC.filter(s => s[3])
scene('caps', DUR, `
    .cap-i{position:absolute;left:196px;bottom:104px;display:flex;align-items:center;gap:14px;
      background:rgba(255,255,255,.93);border:1px solid var(--line);border-radius:999px;
      padding:13px 28px;box-shadow:var(--sh-sm);opacity:0}
    .cap-i i{width:11px;height:11px;border-radius:3px;display:block;flex:none}
    .cap-i b{font-size:30px;font-weight:600;letter-spacing:-.015em;color:var(--ink-2)}`,
capped.map(([id, st, en, cap, act]) =>
`    <div id="cap-${id}" class="clip" data-start="${(st + .3).toFixed(2)}" data-duration="${(en - st - .55).toFixed(2)}" data-track-index="0">
      <div class="cap-i" id="cap-${id}-i"><i id="cap-${id}-d" style="background:${ACT_INK[act]}"></i><b>${cap}</b></div>
    </div>`).join('\n'),
capped.map(([id, st, en]) =>
`    tl.fromTo("#cap-${id}-i", { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: .45, ease: "power3.out" }, ${(st + .35).toFixed(2)})
      .fromTo("#cap-${id}-d", { scale: .3 }, { scale: 1, duration: .4, ease: "back.out(2)" }, ${(st + .35).toFixed(2)})
      .to("#cap-${id}-i", { opacity: 0, duration: .3, ease: "power2.in" }, ${(en - .52).toFixed(2)});`).join('\n'))

/* =============================================================== ACT ONE */

/* 1. A real pack, a real seal, and the doubt that arrives with it. */
scene('hook', D('hook'), `
    #hook-row{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:210px}
    #hook-pack{width:430px;height:516px;position:relative;flex:none}
    #hook-seal{position:absolute;left:131px;bottom:58px;width:168px;height:168px;opacity:0}
    #hook-seal img{width:100%;height:100%;object-fit:contain}
    #hook-copy{text-align:left;width:640px}`,
`    <div id="hook-g" class="clip" data-start="0" data-duration="${D('hook')}" data-track-index="0" data-layout-allow-overlap>
      <div id="hook-row">
        <div id="hook-pack">
          ${PACK('var(--surface)', 'var(--ink)')}
          <div id="hook-seal"><img src="assets/img/bsti.png" alt="BSTI mark" /></div>
        </div>
        <div id="hook-copy">
          <div id="hook-k" class="kicker hid">A real shop. A real shelf.</div>
          <div id="hook-h" class="h1 hid" style="margin-top:28px">But is it<br /><span class="r">real</span>?</div>
        </div>
      </div>
    </div>`,
`    tl.fromTo("#hook-row", { scale: 1 }, { scale: 1.045, duration: ${D('hook')}, ease: "none" }, 0);
    tl.fromTo("#hook-pack", { opacity: 1, y: 10, scale: .965 }, { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" }, 0);
    tl.fromTo("#hook-k", { opacity: .35, y: 8 }, { opacity: 1, y: 0, duration: .9, ease: "power3.out" }, 0);
    tl.fromTo("#hook-seal", { opacity: 0, scale: 2.6, rotate: -14 }, { opacity: 1, scale: 1, rotate: 0, duration: .5, ease: "back.out(2.2)" }, ${L('hook', 2.53)});
    tl.fromTo("#hook-h", { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .72, ease: "power3.out" }, ${L('hook', 5.88)});
    tl.fromTo("#hook-seal img", { filter: "grayscale(0)" }, { filter: "grayscale(1)", duration: .5, ease: "power2.out" }, ${L('hook', 5.88)});
    tl.fromTo("#hook-pack", { x: 0 }, { x: -8, duration: .07, repeat: 5, yoyo: true, ease: "none" }, ${L('hook', 5.9)});`)

/* 2. The number, and the shelf it came off. */
scene('stat', D('stat'), `
    #stat-row{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:130px}
    #stat-left{flex:none;width:600px}
    #stat-n{font-size:184px;font-weight:700;letter-spacing:-.045em;line-height:1;color:var(--danger);margin-top:26px;opacity:0}
    #stat-grid{display:grid;grid-template-columns:repeat(6,88px);gap:24px;flex:none}
    .st-cell{position:relative;width:88px;height:96px;opacity:0}
    .mp{position:absolute;inset:0;border-radius:13px;border:3px solid var(--ink-3);background:var(--surface)}
    .mp::before{content:"";position:absolute;left:26%;right:26%;top:-12px;height:12px;
      border-radius:4px 4px 0 0;background:var(--ink-3)}
    .st-f{opacity:0}
    .st-f.mp{border-color:var(--danger);background:var(--danger-tint)}
    .st-f.mp::before{background:var(--danger)}`,
`    <div id="stat-g" class="clip" data-start="0" data-duration="${D('stat')}" data-track-index="0">
      <div id="stat-row">
        <div id="stat-left">
          <div id="stat-chip" class="pill hid"><i style="background:var(--danger)"></i>BSTI lab results</div>
          <div id="stat-n">0%</div>
          <div id="stat-b" class="body hid" style="margin-top:20px;font-size:34px">
            of imported cosmetic samples came back fake, unapproved or substandard.
          </div>
        </div>
        <div id="stat-grid">
${N(24, i => `          <div class="st-cell" id="st-cell${i}"><div class="mp"></div><div class="mp st-f" id="st-f${i}"></div></div>`)}
        </div>
      </div>
    </div>`,
`    tl.fromTo("#stat-row", { scale: 1, x: 0 }, { scale: 1.035, x: -16, duration: ${D('stat')}, ease: "none" }, 0);
    const stC = { v: 0 };
    const stN = () => document.getElementById("stat-n");
    tl.fromTo("#stat-chip", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('stat', 7.6)});
    tl.fromTo("#stat-b", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .65, ease: "power3.out" }, ${L('stat', 8.6)});
${N(24, i => `    tl.fromTo("#st-cell${i}", { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .45, ease: "back.out(2)" }, ${L('stat', 7.85 + i * .036)});`)}
    tl.fromTo("#stat-n", { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .5, ease: "power3.out" }, ${L('stat', 8.3)});
    tl.to("#stat-n", { scale: 1.07, duration: .26, yoyo: true, repeat: 1, ease: "power2.out" }, ${L('stat', 11.86)});
    tl.fromTo(stC, { v: 0 }, { v: 50, duration: 3.7, ease: "power2.inOut",
      onUpdate: () => { const e = stN(); if (e) e.textContent = Math.round(stC.v) + "%"; } }, ${L('stat', 8.5)});
${[0,2,4,6,8,10,12,14,16,18,20,22].map((i, k) =>
`    tl.fromTo("#st-f${i}", { opacity: 0 }, { opacity: 1, duration: .3, ease: "power2.out" }, ${L('stat', 12.05 + k * .055)});`).join('\n')}`)

/* 3. The chain, and the copy that walks into it unseen. */
const FLOW = ['brand', 'importer', 'distributor', 'regulator', 'user']
scene('blindspot', D('blindspot'), `
    #bs-row{position:absolute;left:0;right:0;top:0;bottom:170px;display:flex;align-items:center;justify-content:center;gap:86px;z-index:3}
    #bs-row img{width:210px;height:auto;display:block;opacity:0}
    #bs-fake{position:absolute;left:53%;bottom:80px;width:128px;height:154px;opacity:0}
    #bs-veil{position:absolute;inset:0;background:#0E1115;opacity:0;z-index:2}
    #bs-h{position:absolute;left:0;right:0;bottom:196px;text-align:center;color:#fff;z-index:3;opacity:0}`,
`    <div id="bs-g" class="clip" data-start="0" data-duration="${D('blindspot')}" data-track-index="0" data-layout-allow-overlap>
      <div id="bs-row">
${FLOW.map(n => `        <img id="bs-${n}" src="assets/img/flow-${n}.webp" alt="${n}" />`).join('\n')}
        <div id="bs-fake">${PACK('var(--danger-tint)', 'var(--danger)')}</div>
      </div>
      <div id="bs-veil"></div>
      <div id="bs-h" class="h2">Nobody can see <span style="color:#FF8373">where</span>.</div>
    </div>`,
`${FLOW.map((n, i) =>
`    tl.fromTo("#bs-${n}", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .52, ease: "power3.out" }, ${L('blindspot', 14.3 + i * .085)});`).join('\n')}
    tl.fromTo("#bs-fake", { opacity: 0, y: -130, rotate: 20 }, { opacity: 1, y: 0, rotate: -6, duration: .72, ease: "back.out(1.6)" }, ${L('blindspot', 15.05)});
    tl.to("#bs-row", { opacity: .34, duration: .7, ease: "power2.out" }, ${L('blindspot', 15.95)});
    tl.fromTo("#bs-veil", { opacity: 0 }, { opacity: .93, duration: .7, ease: "power2.out" }, ${L('blindspot', 15.95)});
    tl.fromTo("#bs-h", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, ${L('blindspot', 16.2)});`)

/* 4. Who we are, and the two halves of what we built. */
scene('team', D('team'), `
    #tm-col{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:70px}
    #tm-k{opacity:0}
    #tm-logo{display:flex;align-items:center;gap:28px;margin-top:38px;opacity:0}
    #tm-logo img{height:138px;width:auto;display:block}
    #tm-logo .wm{font-size:126px;font-weight:700;letter-spacing:-.045em;line-height:1}
    #tm-split{display:flex;align-items:stretch;margin-top:86px}
    #tm-split > div{width:560px;padding:0 48px;text-align:left}
    #tm-split > #tm-rule{width:1px;flex:none;padding:0;background:var(--line-2);transform-origin:center top}
    #tm-a,#tm-b{opacity:0}`,
`    <div id="tm-g" class="clip" data-start="0" data-duration="${D('team')}" data-track-index="0">
      <div id="tm-col">
        <div id="tm-k" class="kicker">Team Peak Unemployment</div>
        <div id="tm-logo">
          <img src="assets/img/logo.webp" alt="" />
          <span class="wm" data-layout-ignore><span style="color:#4C4C4C">Verif</span><span style="color:#44B046">Ai</span></span>
        </div>
        <div id="tm-split">
          <div id="tm-a">
            <div class="kicker g">For buyers</div>
            <div class="h3" style="margin-top:20px">Check what<br />you are buying</div>
          </div>
          <div id="tm-rule"></div>
          <div id="tm-b">
            <div class="kicker r">For brands and DGDA</div>
            <div class="h3" style="margin-top:20px">Stop what<br />should not be sold</div>
          </div>
        </div>
      </div>
    </div>`,
`    tl.fromTo("#tm-col", { scale: 1 }, { scale: 1.03, duration: ${D('team')}, ease: "none" }, 0);
    tl.fromTo("#tm-k", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('team', 18.15)});
    tl.fromTo("#tm-logo", { opacity: 0, scale: .86 }, { opacity: 1, scale: 1, duration: .8, ease: "back.out(1.7)" }, ${L('team', 19.05)});
    tl.fromTo("#tm-rule", { scaleY: 0 }, { scaleY: 1, duration: .55, ease: "power3.inOut" }, ${L('team', 21.2)});
    tl.fromTo("#tm-a", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .62, ease: "power3.out" }, ${L('team', 21.4)});
    tl.fromTo("#tm-b", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .62, ease: "power3.out" }, ${L('team', 23.1)});`)

console.log('wrote index.html + chrome, caps, hook, stat, blindspot, team')
