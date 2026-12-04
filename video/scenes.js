/**
 * One builder per scene. Each returns an update(local, t) that the clock in
 * index.html calls every frame. Nothing here creates or destroys DOM after
 * setup, so seeking to any time renders exactly the same picture: that is what
 * makes the composition safe to render frame by frame.
 *
 * `local` is seconds since the scene started, `t` is the absolute audio clock.
 * Beat times in timeline.js are absolute, so beat work uses `t`.
 */

import { P, lerp } from './engine.js'

const A = '../public'
const SRC = '../assets/source'

const h = (tag, cls, html) => {
  const n = document.createElement(tag)
  if (cls) n.className = cls
  if (html != null) n.innerHTML = html
  return n
}
const set = (n, o) => { for (const k in o) n.style[k] = o[k] }
/** Rise and settle: the house move for anything entering the frame. */
const rise = (n, p, dy = 40) => set(n, {
  opacity: p,
  transform: `translate3d(0,${(1 - p) * dy}px,0)`,
})

const PACK = (fill, stroke) => `
  <svg viewBox="0 0 100 120" width="100%" height="100%">
    <rect x="30" y="4" width="40" height="14" rx="4" fill="${stroke}" opacity=".9"/>
    <rect x="18" y="18" width="64" height="98" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
    <rect x="30" y="44" width="40" height="5" rx="2.5" fill="${stroke}" opacity=".45"/>
    <rect x="30" y="58" width="28" height="5" rx="2.5" fill="${stroke}" opacity=".3"/>
  </svg>`

const TICK = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"
  stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 5.5"/></svg>`
const CROSS = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"
  stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg>`

/* ====================================================================== */

const B = {

/* ---------------------------------------------------------------- ACT 1 */

hook(el) {
  el.innerHTML = `
    <div class="center">
      <div class="pad" style="display:flex;align-items:center;justify-content:center;gap:110px">
        <div id="hk-pack" style="width:300px;height:360px;position:relative">
          ${PACK('var(--surface)', 'var(--ink)')}
          <div id="hk-seal" style="position:absolute;right:-74px;bottom:14px;width:184px;height:184px">
            <img src="${SRC}/bsti-logo.png" style="width:100%;height:100%;object-fit:contain" alt="">
          </div>
        </div>
        <div style="text-align:left;max-width:760px">
          <div id="hk-k" class="kicker">A real shop. A real shelf.</div>
          <div id="hk-h" class="h1" style="margin-top:26px">But is it<br><span class="r">real</span>?</div>
        </div>
      </div>
    </div>`
  const pack = el.querySelector('#hk-pack')
  const seal = el.querySelector('#hk-seal')
  const k = el.querySelector('#hk-k')
  const hd = el.querySelector('#hk-h')
  return (lo, t) => {
    const a = P(t, 0.15, .9, 'out')
    set(pack, { opacity: a, transform: `translate3d(0,${(1 - a) * 46}px,0) scale(${lerp(.93, 1, a)})` })
    rise(k, P(t, .7, .7), 22)
    // The seal stamps down hard, then rings.
    const s = P(t, 2.53, .5, 'back')
    set(seal, { opacity: P(t, 2.53, .3), transform: `scale(${lerp(1.9, 1, s)}) rotate(${lerp(-16, -7, s)}deg)` })
    // Doubt arrives with the question.
    const d = P(t, 5.88, .75)
    rise(hd, d, 34)
    const shake = d > 0 ? Math.sin(t * 26) * 3 * (1 - P(t, 6.3, .9)) : 0
    set(seal, { filter: `grayscale(${d}) drop-shadow(0 0 ${d * 16}px rgba(201,56,43,.5))` })
    set(pack, { transform: `translate3d(${shake}px,${(1 - a) * 46}px,0) scale(${lerp(.93, 1, a)})` })
  }
},

stat(el) {
  let cells = ''
  for (let i = 0; i < 24; i++) cells += `<div class="st-c" style="width:88px;height:106px"></div>`
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:120px">
      <div style="flex:none;text-align:left">
        <div id="st-chip" class="pill"><i style="background:var(--danger)"></i>BSTI check</div>
        <div id="st-n" class="h1" style="font-size:190px;margin-top:30px;color:var(--danger)">0%</div>
        <div id="st-b" class="body" style="max-width:560px;margin-top:18px;font-size:34px">
          of imported cosmetic samples came back fake, unapproved or substandard.</div>
      </div>
      <div id="st-g" style="display:grid;grid-template-columns:repeat(6,88px);gap:22px">${cells}</div>
    </div>`
  const cs = [...el.querySelectorAll('.st-c')]
  cs.forEach(c => { c.innerHTML = PACK('var(--surface)', 'var(--ink-3)') })
  const n = el.querySelector('#st-n')
  const chip = el.querySelector('#st-chip')
  const body = el.querySelector('#st-b')
  return (lo, t) => {
    rise(chip, P(t, 7.6, .55), 20)
    rise(body, P(t, 8.5, .7), 26)
    cs.forEach((c, i) => {
      const p = P(t, 7.9 + i * 0.035, .45, 'back')
      set(c, { opacity: p, transform: `scale(${lerp(.4, 1, p)})` })
      // Half the grid turns on the second beat, in reading order.
      if (i % 2 === 0) {
        const f = P(t, 12.14 + (i / 2) * 0.052, .3)
        c.innerHTML = f > .5 ? PACK('var(--danger-tint)', 'var(--danger)') : PACK('var(--surface)', 'var(--ink-3)')
      }
    })
    const cnt = P(t, 12.14, 1.5, 'out')
    n.textContent = Math.round(cnt * 50) + '%'
    set(n, { opacity: String(P(t, 11.9, .4)) })
  }
},

blindspot(el) {
  const nodes = ['brand-cut', 'importer-cut', 'distributor-cut', 'regulator-cut', 'user-cut']
  el.innerHTML = `
    <div class="center">
      <div id="bs-row" style="display:flex;align-items:flex-end;gap:92px;position:relative">
        ${nodes.map(nm => `<img class="bs-n" src="${A}/flow/${nm}.webp" style="width:186px;height:auto;display:block">`).join('')}
        <div id="bs-fake" style="position:absolute;left:46%;bottom:-18px;width:112px;height:134px">
          ${PACK('var(--danger-tint)', 'var(--danger)')}
        </div>
      </div>
      <div id="bs-veil" style="position:absolute;inset:0;background:rgba(20,23,28,.72);opacity:0"></div>
      <div id="bs-h" class="h2" style="position:relative;z-index:2;margin-top:92px;color:#fff">
        Nobody can see <span style="color:var(--danger-bright,#FF8373)">where</span>.</div>
    </div>`
  const ns = [...el.querySelectorAll('.bs-n')]
  const fake = el.querySelector('#bs-fake')
  const veil = el.querySelector('#bs-veil')
  const hd = el.querySelector('#bs-h')
  return (lo, t) => {
    ns.forEach((n, i) => {
      const p = P(t, 14.3 + i * .08, .5)
      set(n, { opacity: p, transform: `translate3d(0,${(1 - p) * 26}px,0)` })
    })
    const f = P(t, 15.1, .7, 'back')
    set(fake, { opacity: f, transform: `translate3d(0,${lerp(-120, 0, f)}px,0) rotate(${lerp(18, -6, f)}deg)` })
    const v = P(t, 16.0, .7)
    set(veil, { opacity: v * .88 })
    rise(hd, P(t, 16.25, .6), 26)
  }
},

team(el) {
  el.innerHTML = `
    <div class="center">
      <div id="tm-k" class="kicker">Team Peak Unemployment</div>
      <div id="tm-logo" style="display:flex;align-items:center;gap:26px;margin-top:40px">
        <img src="${A}/logo.webp" style="height:132px;width:auto;display:block" alt="">
        <div style="font-size:124px;font-weight:700;letter-spacing:-.04em;line-height:1">
          <span style="color:#4C4C4C">Verif</span><span style="color:#44B046">Ai</span></div>
      </div>
      <div style="display:flex;gap:34px;margin-top:76px">
        <div id="tm-a" class="card" style="padding:40px 48px;max-width:540px;text-align:left">
          <div class="pill" style="font-size:20px;padding:8px 18px"><i style="background:var(--brand)"></i>Buyers</div>
          <div class="h3" style="margin-top:22px">Check what<br>you buy</div>
        </div>
        <div id="tm-b" class="card" style="padding:40px 48px;max-width:540px;text-align:left">
          <div class="pill" style="font-size:20px;padding:8px 18px"><i style="background:var(--danger)"></i>Brands and DGDA</div>
          <div class="h3" style="margin-top:22px">Stop what shouldn't<br>be sold</div>
        </div>
      </div>
    </div>`
  const k = el.querySelector('#tm-k'), lg = el.querySelector('#tm-logo')
  const a = el.querySelector('#tm-a'), b = el.querySelector('#tm-b')
  return (lo, t) => {
    rise(k, P(t, 18.15, .6), 20)
    const l = P(t, 19.1, .8, 'back')
    set(lg, { opacity: P(t, 19.1, .45), transform: `scale(${lerp(.86, 1, l)})` })
    rise(a, P(t, 21.4, .7), 40)
    rise(b, P(t, 23.1, .7), 40)
  }
},

/* ---------------------------------------------------------------- ACT 2 */

chain(el) {
  const steps = [
    { img: `${A}/how/1.webp`, t: 'Brand codes the pack', s: 'QR plus hidden scratch code' },
    { img: `${A}/how/2.webp`, t: 'Distributor scans in', s: 'Carton logged on dispatch' },
    { img: `${A}/how/2.webp`, t: 'Shop scans on arrival', s: 'Codes go live at retail' },
    { img: `${A}/how/3.webp`, t: 'Buyer scratches to claim', s: 'First claim wins' },
  ]
  el.innerHTML = `
    <div class="pad" style="display:flex;flex-direction:column;justify-content:center">
      <div id="ch-rail" style="display:flex;gap:34px;align-items:stretch">
        ${steps.map((s, i) => `
          <div class="ch-s card" style="flex:1;padding:30px 30px 34px;text-align:left;position:relative">
            <div class="mono" style="font-size:20px;color:var(--ink-3)">0${i + 1}</div>
            <img src="${s.img}" style="height:150px;width:auto;display:block;margin:12px 0 18px">
            <div style="font-size:28px;font-weight:600;letter-spacing:-.02em">${s.t}</div>
            <div style="font-size:21px;color:var(--ink-3);margin-top:8px">${s.s}</div>
            <div class="ch-bar" style="position:absolute;left:30px;right:30px;bottom:16px;height:4px;
              border-radius:4px;background:var(--brand);transform:scaleX(0);transform-origin:left"></div>
          </div>`).join('')}
      </div>
      <div style="display:flex;gap:34px;margin-top:40px;align-items:stretch">
        <div id="ch-clone" class="card" style="flex:1;padding:34px 38px;text-align:left;
          background:var(--danger-tint);border-color:#F2C1BC">
          <div style="display:flex;align-items:center;gap:18px">
            <span style="width:56px;height:56px;border-radius:999px;background:var(--danger);
              color:#fff;display:grid;place-items:center;padding:14px">${CROSS}</span>
            <div>
              <div style="font-size:32px;font-weight:700;color:var(--danger-strong)">Already claimed in Sylhet</div>
              <div class="mono" style="font-size:21px;color:var(--danger);margin-top:6px">VFA-HB2611A-000042</div>
            </div>
          </div>
        </div>
        <div id="ch-dgda" class="card" style="flex:1;padding:34px 38px;text-align:left;display:flex;align-items:center;gap:20px">
          <img src="${A}/impact/dgda-logo.webp" style="width:62px;height:62px;border-radius:999px;display:block">
          <div>
            <div style="font-size:28px;font-weight:600">DGDA sees the exact district and shop</div>
            <div style="font-size:21px;color:var(--ink-3);margin-top:6px">Sylhet, Zindabazar, within seconds</div>
          </div>
        </div>
      </div>
    </div>`
  const ss = [...el.querySelectorAll('.ch-s')]
  const bars = [...el.querySelectorAll('.ch-bar')]
  const clone = el.querySelector('#ch-clone'), dgda = el.querySelector('#ch-dgda')
  const ON = [26.5, 30.35, 36.12, 37.9]   // when each step is spoken
  return (lo, t) => {
    ss.forEach((s, i) => {
      const p = P(t, ON[i], .6)
      set(s, { opacity: lerp(.26, 1, p), transform: `translate3d(0,${(1 - p) * 26}px,0)` })
      const nxt = ON[i + 1] != null ? ON[i + 1] : 41.2
      set(bars[i], { transform: `scaleX(${P(t, ON[i], Math.max(.4, nxt - ON[i]), 'lin')})` })
    })
    // "First claim wins" settles, then the copy is caught.
    rise(clone, P(t, 42.7, .6), 34)
    set(clone, { transform: `translate3d(0,${(1 - P(t, 42.7, .6)) * 34}px,0) scale(${lerp(1.03, 1, P(t, 42.7, .5, 'back'))})` })
    rise(dgda, P(t, 46.4, .6), 34)
  }
},

vision(el) {
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:110px">
      <div id="vi-ph" style="flex:none;width:400px;height:640px;border-radius:52px;padding:12px;
        background:linear-gradient(155deg,#2C323B,#171A20);box-shadow:var(--sh-xl)">
        <div style="width:100%;height:100%;border-radius:42px;overflow:hidden;background:#11141A;position:relative">
          <div id="vi-shot" style="position:absolute;inset:0;display:grid;place-items:center">
            <div style="width:190px;height:230px">${PACK('rgba(255,255,255,.96)', '#14171C')}</div>
          </div>
          <div id="vi-frame" style="position:absolute;left:58px;right:58px;top:170px;height:280px"></div>
          <div id="vi-scan" style="position:absolute;left:58px;right:58px;top:170px;height:3px;
            background:#5BD15F;box-shadow:0 0 18px 3px #5BD15F"></div>
        </div>
      </div>
      <div style="text-align:left;flex:1">
        <div id="vi-k" class="kicker">Multimodal vision AI</div>
        <div id="vi-h" class="h2" style="margin-top:22px">No code?<br>Just show it.</div>
        <div id="vi-ocr" style="margin-top:46px;display:flex;flex-direction:column;gap:16px;max-width:720px">
          <div class="vi-l card mono" style="padding:18px 26px;font-size:24px">Hanbit Rice Water Toner</div>
          <div class="vi-l card bn" style="padding:18px 26px;font-size:26px;font-weight:600">হ্যানবিট রাইস ওয়াটার টোনার</div>
          <div class="vi-l card mono" style="padding:18px 26px;font-size:24px">DGDA/COS/2025/01234</div>
        </div>
        <div id="vi-ch" style="display:flex;gap:18px;margin-top:38px">
          <div class="vi-c pill" style="background:var(--brand-tint);border-color:#CBE5D0;color:var(--brand)">
            <i style="background:var(--brand)"></i>DGDA registry matched</div>
          <div class="vi-c pill" style="background:var(--brand-tint);border-color:#CBE5D0;color:var(--brand)">
            <i style="background:var(--brand)"></i>BSTI ban list clear</div>
        </div>
      </div>
    </div>`
  const corners = el.querySelector('#vi-frame')
  corners.innerHTML = [['0;0;2px 0 0 2px', 'left:0;top:0'], ['', 'right:0;top:0'], ['', 'left:0;bottom:0'], ['', 'right:0;bottom:0']]
    .map((_, i) => `<span style="position:absolute;width:48px;height:48px;border:4px solid #5BD15F;
      ${i < 2 ? 'top:0;border-bottom:none' : 'bottom:0;border-top:none'};
      ${i % 2 ? 'right:0;border-left:none' : 'left:0;border-right:none'}"></span>`).join('')
  const ph = el.querySelector('#vi-ph'), scan = el.querySelector('#vi-scan')
  const k = el.querySelector('#vi-k'), hd = el.querySelector('#vi-h')
  const ls = [...el.querySelectorAll('.vi-l')], cs = [...el.querySelectorAll('.vi-c')]
  return (lo, t) => {
    const p = P(t, 48.4, .8, 'out')
    set(ph, { opacity: p, transform: `translate3d(0,${(1 - p) * 40}px,0) scale(${lerp(.94, 1, p)})` })
    set(scan, { transform: `translate3d(0,${(Math.sin((t - 48.4) * 1.9) * .5 + .5) * 276}px,0)` })
    rise(k, P(t, 48.7, .5), 18); rise(hd, P(t, 49.1, .7), 28)
    ls.forEach((l, i) => rise(l, P(t, 53.0 + i * .55, .55), 22))
    cs.forEach((c, i) => rise(c, P(t, 59.95 + i * .25, .5), 18))
  }
},

voice(el) {
  let bars = ''
  for (let i = 0; i < 44; i++) bars += `<span class="vo-b" style="width:8px;border-radius:4px;background:var(--brand)"></span>`
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:100px">
      <div style="flex:1;text-align:left">
        <div id="vo-k" class="kicker">Bangla voice agent</div>
        <div id="vo-h" class="h2" style="margin-top:22px">Or just<br>talk to it.</div>
        <div id="vo-w" style="display:flex;align-items:center;gap:7px;height:140px;margin-top:46px">${bars}</div>
      </div>
      <div style="flex:none;width:720px;display:flex;flex-direction:column;gap:20px">
        <div id="vo-q" class="card bn" style="padding:26px 34px;font-size:30px;font-weight:600;
          text-align:left;border-radius:22px 22px 22px 6px;max-width:560px">
          ক্রিম মেখে মুখ জ্বালা করছে।</div>
        <div id="vo-a" class="card bn" style="padding:26px 34px;font-size:30px;font-weight:600;color:#fff;
          background:var(--brand);border-color:var(--brand);text-align:left;
          border-radius:22px 22px 6px 22px;max-width:560px;align-self:flex-end">
          কতদিন ব্যবহার করেছেন?</div>
        <div id="vo-r" class="card" style="padding:32px 36px;text-align:left;margin-top:14px">
          <div class="kicker" style="font-size:19px">Structured harm report</div>
          <div style="margin-top:20px;display:flex;flex-direction:column;gap:14px;font-size:24px">
            <div class="vo-f" style="display:flex;justify-content:space-between">
              <span style="color:var(--ink-3)">Product</span><b>Noor Whitening Cream</b></div>
            <div class="vo-f" style="display:flex;justify-content:space-between">
              <span style="color:var(--ink-3)">Symptom</span><b>Burning, redness</b></div>
            <div class="vo-f" style="display:flex;justify-content:space-between">
              <span style="color:var(--ink-3)">Duration</span><b>11 days</b></div>
            <div class="vo-f" style="display:flex;justify-content:space-between">
              <span style="color:var(--ink-3)">Routed to</span><b style="color:var(--brand)">DGDA, Dhaka</b></div>
          </div>
        </div>
      </div>
    </div>`
  const bs = [...el.querySelectorAll('.vo-b')]
  const k = el.querySelector('#vo-k'), hd = el.querySelector('#vo-h')
  const q = el.querySelector('#vo-q'), a = el.querySelector('#vo-a'), r = el.querySelector('#vo-r')
  const fs = [...el.querySelectorAll('.vo-f')]
  return (lo, t) => {
    rise(k, P(t, 61.6, .5), 18); rise(hd, P(t, 61.9, .7), 28)
    const live = P(t, 62.2, .6)
    bs.forEach((b, i) => {
      const amp = Math.abs(Math.sin(t * 5.2 + i * .62)) * Math.abs(Math.cos(t * 2.1 + i * .31))
      set(b, { height: `${(10 + amp * 112) * live}px`, opacity: live * .9 })
    })
    rise(q, P(t, 63.4, .55), 24)
    rise(a, P(t, 65.4, .55), 24)
    rise(r, P(t, 69.1, .6), 30)
    fs.forEach((f, i) => rise(f, P(t, 69.5 + i * .22, .4), 14))
  }
},

rag(el) {
  el.innerHTML = `
    <div class="center">
      <div id="rg-q" class="pill" style="font-size:34px;padding:22px 44px">
        <i style="background:var(--blue)"></i>Is this cream banned?</div>
      <div id="rg-a" class="card" style="margin-top:46px;padding:54px 64px;max-width:1180px;text-align:left">
        <div style="display:flex;align-items:center;gap:20px">
          <span style="width:62px;height:62px;border-radius:999px;background:var(--danger);
            color:#fff;display:grid;place-items:center;padding:15px;flex:none">${CROSS}</span>
          <div class="h3">Yes. Banned by BSTI on 14 March 2026.</div>
        </div>
        <div id="rg-src" style="margin-top:38px;padding-top:30px;border-top:1px solid var(--line);
          display:flex;align-items:center;gap:18px">
          <img src="${SRC}/bsti-logo.png" style="width:54px;height:54px;object-fit:contain">
          <div>
            <div class="kicker" style="font-size:18px">Source</div>
            <div class="mono" style="font-size:24px;margin-top:6px">BSTI Notice 2026/03/114, mercury 4.2 ppm</div>
          </div>
        </div>
      </div>
      <div id="rg-n" class="body" style="margin-top:36px;font-size:28px">Answered from the official notice. Never a guess.</div>
    </div>`
  const q = el.querySelector('#rg-q'), a = el.querySelector('#rg-a')
  const s = el.querySelector('#rg-src'), n = el.querySelector('#rg-n')
  return (lo, t) => {
    rise(q, P(t, 72.3, .55), 22)
    rise(a, P(t, 74.4, .7), 36)
    rise(s, P(t, 76.6, .6), 22)
    rise(n, P(t, 78.4, .6), 20)
  }
},

intel(el) {
  const rows = [['Sylhet', 92, 'var(--danger)'], ['Rajshahi', 78, 'var(--danger)'], ['Dhaka North', 54, 'var(--warn)'], ['Khulna', 31, 'var(--brand)']]
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:90px">
      <div id="in-map" style="flex:none;width:560px;position:relative">
        <img src="${A}/bd-divisions.webp" style="width:100%;height:auto;display:block;opacity:.9">
        ${[[31, 32], [78, 29], [48, 47], [30, 70]].map((c, i) =>
          `<span class="in-p" style="position:absolute;left:${c[0]}%;top:${c[1]}%;width:34px;height:34px;
            margin:-17px 0 0 -17px;border-radius:999px;background:${i < 2 ? 'var(--danger)' : i === 2 ? 'var(--warn)' : 'var(--brand)'};
            box-shadow:0 0 0 0 rgba(201,56,43,.4)"></span>`).join('')}
      </div>
      <div style="flex:1;text-align:left">
        <div id="in-k" class="kicker">Anomaly detection and risk scoring</div>
        <div id="in-h" class="h2" style="margin-top:22px">Which shops to<br>inspect first.</div>
        <div id="in-rows" style="margin-top:48px;display:flex;flex-direction:column;gap:18px;max-width:760px">
          ${rows.map(r => `
            <div class="in-r card" style="padding:22px 30px;display:flex;align-items:center;gap:26px">
              <b style="font-size:27px;flex:none;width:230px;text-align:left">${r[0]}</b>
              <span style="flex:1;height:14px;border-radius:999px;background:var(--surface-3);overflow:hidden">
                <span class="in-f" style="display:block;height:100%;width:${r[1]}%;background:${r[2]};
                  transform:scaleX(0);transform-origin:left"></span></span>
              <b class="mono" style="font-size:25px;color:${r[2]};width:80px;text-align:right">${r[1]}</b>
            </div>`).join('')}
        </div>
      </div>
    </div>`
  const map = el.querySelector('#in-map'), k = el.querySelector('#in-k'), hd = el.querySelector('#in-h')
  const ps = [...el.querySelectorAll('.in-p')], rs = [...el.querySelectorAll('.in-r')], fs = [...el.querySelectorAll('.in-f')]
  return (lo, t) => {
    rise(map, P(t, 81.1, .7), 30)
    rise(k, P(t, 81.4, .5), 18); rise(hd, P(t, 81.7, .7), 28)
    ps.forEach((p, i) => {
      const a = P(t, 82.0 + i * .18, .5, 'back')
      const pulse = .5 + .5 * Math.sin((t - 82) * 3.4 - i)
      set(p, { opacity: a, transform: `scale(${lerp(0, 1, a)})`, boxShadow: `0 0 0 ${pulse * 20}px rgba(201,56,43,${.22 * (1 - pulse)})` })
    })
    rs.forEach((r, i) => rise(r, P(t, 85.2 + i * .3, .5), 22))
    fs.forEach((f, i) => set(f, { transform: `scaleX(${P(t, 85.4 + i * .3, .85)})` }))
  }
},

moat(el) {
  const caps = ['Track every pack', 'Catch every copy', 'Answer in Bangla', 'Scan, photo or voice']
  const cols = [['Hologram', 0], ['SMS code', 1], ['VerifAi', 4]]
  el.innerHTML = `
    <div class="center">
      <div id="mo-h" class="h2" style="margin-bottom:62px">Nothing else does all four.</div>
      <div style="display:grid;grid-template-columns:420px repeat(3,230px);gap:0 26px;align-items:center">
        <div></div>
        ${cols.map((c, i) => `<div class="mo-hd kicker" style="font-size:22px;text-align:center;
          ${i === 2 ? 'color:var(--brand)' : ''}">${c[0]}</div>`).join('')}
        ${caps.map((cap, r) => `
          <div class="mo-c" style="text-align:left;font-size:29px;font-weight:600;padding:22px 0;
            border-top:1px solid var(--line)">${cap}</div>
          ${cols.map((c, i) => `<div class="mo-m" data-ok="${r < c[1] ? 1 : 0}" style="display:grid;place-items:center;
            padding:22px 0;border-top:1px solid var(--line)">
            <span style="width:46px;height:46px;display:grid;place-items:center;
              color:${r < c[1] ? 'var(--brand)' : 'var(--line-2)'}">${r < c[1] ? TICK : CROSS}</span></div>`).join('')}
        `).join('')}
      </div>
    </div>`
  const hd = el.querySelector('#mo-h')
  const hds = [...el.querySelectorAll('.mo-hd')]
  const cs = [...el.querySelectorAll('.mo-c')], ms = [...el.querySelectorAll('.mo-m')]
  return (lo, t) => {
    rise(hd, P(t, 89.6, .7), 28)
    hds.forEach((x, i) => rise(x, P(t, 90.2 + i * .14, .45), 16))
    cs.forEach((c, i) => rise(c, P(t, 90.9 + i * .42, .5), 18))
    ms.forEach((m, i) => {
      const row = Math.floor(i / 3)
      const p = P(t, 91.1 + row * .42 + (i % 3) * .1, .45, 'back')
      set(m.firstElementChild, { opacity: p, transform: `scale(${lerp(.3, 1, p)})` })
    })
  }
},

stakeholders(el) {
  const who = [
    ['Brands', 'See where clones appear', 'var(--brand)'],
    ['Importers', 'Prove a legal channel', 'var(--blue)'],
    ['Distributors', "Prove they're clean", 'var(--brand)'],
    ['Shops', 'Earn a Verified badge', 'var(--brand)'],
    ['Marketplaces', 'Flag fakes before listing', 'var(--warn)'],
    ['Buyers', 'Free answers, every time', 'var(--brand)'],
  ]
  el.innerHTML = `
    <div class="pad" style="display:flex;flex-direction:column;justify-content:center">
      <div id="sh-h" class="h2" style="text-align:left;margin-bottom:52px">One registry, six winners,<br>and a regulator that can finally see.</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:26px">
        ${who.map(w => `
          <div class="sh-c card" style="padding:32px 36px;text-align:left">
            <div style="display:flex;align-items:center;gap:14px">
              <span style="width:14px;height:14px;border-radius:4px;background:${w[2]};display:block"></span>
              <b style="font-size:32px;letter-spacing:-.02em">${w[0]}</b></div>
            <div style="font-size:23px;color:var(--ink-2);margin-top:12px">${w[1]}</div>
          </div>`).join('')}
      </div>
      <div id="sh-dgda" class="card" style="margin-top:26px;padding:38px 44px;display:flex;align-items:center;gap:28px;
        background:var(--ink);border-color:var(--ink)">
        <img src="${A}/impact/dgda-logo.webp" style="width:76px;height:76px;border-radius:999px;display:block;flex:none">
        <div style="text-align:left">
          <b style="font-size:36px;color:#fff;letter-spacing:-.02em">DGDA</b>
          <div style="font-size:25px;color:rgba(255,255,255,.72);margin-top:8px">
            Its first live map of fakes and harm</div>
        </div>
        <img src="${A}/bd-map.webp" style="margin-left:auto;height:92px;width:auto;opacity:.5;
          filter:invert(1) grayscale(1) contrast(1.4)">
      </div>
    </div>`
  const hd = el.querySelector('#sh-h')
  const cs = [...el.querySelectorAll('.sh-c')], dg = el.querySelector('#sh-dgda')
  const ON = [99.2, 101.2, 103.38, 105.38, 107.76, 109.76]
  return (lo, t) => {
    rise(hd, P(t, 99.15, .7), 26)
    cs.forEach((c, i) => {
      const p = P(t, ON[i], .55, 'out')
      set(c, { opacity: p, transform: `translate3d(0,${(1 - p) * 28}px,0) scale(${lerp(.97, 1, p)})` })
    })
    rise(dg, P(t, 115.9, .7), 32)
  }
},

/* ---------------------------------------------------------------- ACT 3 */

sdg(el, sc, img, title, target, body, metric, tint, color) {
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:100px">
      <div id="sd-i" style="flex:none;width:400px;height:400px;border-radius:40px;overflow:hidden;
        box-shadow:var(--sh-xl)">
        <img src="${img}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
      <div style="flex:1;text-align:left">
        <div id="sd-k" class="pill" style="font-size:24px;background:${tint};border-color:${color};color:${color}">
          <i style="background:${color}"></i>UN target ${target}</div>
        <div id="sd-h" class="h2" style="margin-top:28px;max-width:900px">${title}</div>
        <div id="sd-b" class="body" style="margin-top:28px;max-width:820px;font-size:32px">${body}</div>
        <div id="sd-m" class="card" style="margin-top:44px;padding:28px 36px;display:inline-flex;
          align-items:center;gap:20px">
          <span style="width:44px;height:44px;display:grid;place-items:center;color:${color};flex:none">${TICK}</span>
          <b style="font-size:29px;letter-spacing:-.02em">${metric}</b></div>
      </div>
    </div>`
  const i = el.querySelector('#sd-i'), k = el.querySelector('#sd-k')
  const hd = el.querySelector('#sd-h'), b = el.querySelector('#sd-b'), m = el.querySelector('#sd-m')
  const s = sc.start
  return (lo, t) => {
    const p = P(t, s + .15, .75)
    set(i, { opacity: p, transform: `translate3d(${(1 - p) * -34}px,0,0) scale(${lerp(.93, 1, p)})` })
    rise(k, P(t, s + .35, .5), 18)
    rise(hd, P(t, s + .6, .7), 26)
    rise(b, P(t, s + 1.1, .7), 22)
    rise(m, P(t, sc.beats[1] || s + 2.2, .6), 24)
  }
},

/* ---------------------------------------------------------------- ACT 4 */

cost(el) {
  el.innerHTML = `
    <div class="center">
      <div id="co-k" class="kicker">Unit economics</div>
      <div id="co-n" class="h1" style="font-size:230px;margin-top:26px">৳0.<span class="g">85</span></div>
      <div id="co-b" class="body" style="margin-top:12px;font-size:36px">Our cost to print and verify one label.</div>
    </div>`
  const k = el.querySelector('#co-k'), n = el.querySelector('#co-n'), b = el.querySelector('#co-b')
  return (lo, t) => {
    rise(k, P(t, 140.5, .5), 18)
    const p = P(t, 140.75, .8, 'back')
    set(n, { opacity: P(t, 140.75, .4), transform: `scale(${lerp(.82, 1, p)})` })
    rise(b, P(t, 141.5, .6), 22)
  }
},

price(el) {
  el.innerHTML = `
    <div class="center">
      <div style="display:flex;gap:40px;align-items:stretch">
        <div id="pr-a" class="card" style="padding:58px 74px;text-align:left">
          <div class="kicker">Brands pay</div>
          <div class="h1" style="font-size:150px;margin-top:18px">৳1.<span class="g">80</span></div>
          <div class="body" style="margin-top:10px;font-size:28px">per label</div>
        </div>
        <div id="pr-b" class="card" style="padding:58px 74px;text-align:left;background:var(--brand);border-color:var(--brand)">
          <div class="kicker" style="color:rgba(255,255,255,.7)">Everyone else</div>
          <div class="h1" style="font-size:150px;margin-top:18px;color:#fff">Free</div>
          <div class="body" style="margin-top:10px;font-size:28px;color:rgba(255,255,255,.82)">forever</div>
        </div>
      </div>
      <div id="pr-m" class="body" style="margin-top:48px;font-size:30px">
        A <b style="color:var(--ink)">95 paisa</b> margin on every pack that moves.</div>
    </div>`
  const a = el.querySelector('#pr-a'), b = el.querySelector('#pr-b'), m = el.querySelector('#pr-m')
  return (lo, t) => {
    rise(a, P(t, 144.45, .6), 32)
    rise(b, P(t, 146.0, .6), 32)
    rise(m, P(t, 147.0, .6), 20)
  }
},

beachhead(el) {
  el.innerHTML = `
    <div class="pad" style="display:flex;align-items:center;gap:110px">
      <div id="bh-m" style="flex:none;width:470px;position:relative">
        <img src="${A}/bd-divisions.webp" style="width:100%;height:auto;display:block">
        <span id="bh-p" style="position:absolute;left:48%;top:47%;width:40px;height:40px;margin:-20px 0 0 -20px;
          border-radius:999px;background:var(--brand);border:5px solid #fff;box-shadow:var(--sh-lg)"></span>
        <span id="bh-r" style="position:absolute;left:48%;top:47%;width:40px;height:40px;margin:-20px 0 0 -20px;
          border-radius:999px;border:3px solid var(--brand)"></span>
      </div>
      <div style="flex:1;text-align:left">
        <div id="bh-k" class="kicker">Beachhead</div>
        <div id="bh-h" class="h2" style="margin-top:22px">Skincare importers<br>and their shops,<br>in <span class="g">Dhaka</span>.</div>
      </div>
    </div>`
  const m = el.querySelector('#bh-m'), p = el.querySelector('#bh-p'), r = el.querySelector('#bh-r')
  const k = el.querySelector('#bh-k'), hd = el.querySelector('#bh-h')
  return (lo, t) => {
    rise(m, P(t, 148.95, .7), 30)
    const a = P(t, 149.5, .6, 'back')
    set(p, { opacity: a, transform: `scale(${lerp(0, 1, a)})` })
    const ring = ((t - 149.5) % 1.5) / 1.5
    set(r, { opacity: a * (1 - ring) * .8, transform: `scale(${1 + ring * 3.6})` })
    rise(k, P(t, 149.1, .5), 18); rise(hd, P(t, 149.4, .7), 28)
  }
},

scale(el) {
  el.innerHTML = `
    <div class="center">
      <div id="sc-w" style="width:1180px;position:relative">
        <img src="${A}/world-dots.webp" style="width:100%;height:auto;display:block;opacity:.75">
        <span id="sc-o" style="position:absolute;left:69%;top:52%;width:26px;height:26px;margin:-13px 0 0 -13px;
          border-radius:999px;background:var(--brand);box-shadow:0 0 0 6px rgba(21,128,61,.2)"></span>
        <span class="sc-rg" style="position:absolute;left:69%;top:52%;width:26px;height:26px;margin:-13px 0 0 -13px;
          border-radius:999px;border:2.5px solid var(--brand)"></span>
        <span class="sc-rg" style="position:absolute;left:69%;top:52%;width:26px;height:26px;margin:-13px 0 0 -13px;
          border-radius:999px;border:2.5px solid var(--brand)"></span>
      </div>
      <div style="display:flex;gap:20px;margin-top:54px">
        <div class="sc-s pill" style="font-size:26px"><i style="background:var(--brand)"></i>Bangladesh</div>
        <div class="sc-s pill" style="font-size:26px"><i style="background:var(--blue)"></i>South Asia</div>
        <div class="sc-s pill" style="font-size:26px"><i style="background:var(--warn)"></i>Africa</div>
      </div>
      <div id="sc-h" class="h2" style="margin-top:52px">Starting in Bangladesh.<br>Built for the <span class="g">world</span>.</div>
    </div>`
  const w = el.querySelector('#sc-w'), o = el.querySelector('#sc-o')
  const rgs = [...el.querySelectorAll('.sc-rg')], ss = [...el.querySelectorAll('.sc-s')]
  const hd = el.querySelector('#sc-h')
  return (lo, t) => {
    rise(w, P(t, 152.3, .8), 30)
    const a = P(t, 152.6, .5, 'back')
    set(o, { opacity: a, transform: `scale(${lerp(0, 1, a)})` })
    rgs.forEach((r, i) => {
      const ring = (((t - 152.6) + i * .9) % 1.8) / 1.8
      set(r, { opacity: a * (1 - ring) * .7, transform: `scale(${1 + ring * 13}) ` })
    })
    ss.forEach((s, i) => rise(s, P(t, 152.9 + i * .55, .5), 20))
    rise(hd, P(t, 156.3, .7), 26)
  }
},

sign(el) {
  el.innerHTML = `
    <div class="center">
      <div id="sg-l" style="display:flex;align-items:center;gap:30px">
        <img src="${A}/logo.webp" style="height:156px;width:auto;display:block" alt="">
        <div style="font-size:146px;font-weight:700;letter-spacing:-.04em;line-height:1">
          <span style="color:#4C4C4C">Verif</span><span style="color:#44B046">Ai</span></div>
      </div>
      <div id="sg-t" class="h3" style="margin-top:46px;color:var(--ink-2);font-weight:500">
        Product trust, verified in seconds.</div>
      <div id="sg-r" style="margin-top:56px;height:3px;width:0;background:var(--brand);border-radius:3px"></div>
    </div>`
  const l = el.querySelector('#sg-l'), tx = el.querySelector('#sg-t'), r = el.querySelector('#sg-r')
  return (lo, t) => {
    const p = P(t, 158.2, .9, 'back')
    set(l, { opacity: P(t, 158.2, .5), transform: `scale(${lerp(.88, 1, p)})` })
    rise(tx, P(t, 159.8, .8), 24)
    set(r, { width: `${P(t, 161.2, 1.6, 'inOut') * 420}px` })
  }
},

}

/* ====================================================================== */

const SDG = {
  sdg3: [`${A}/impact/sdg-3.webp`, 'Fewer people harmed by fake and toxic cosmetics.', '3.9',
    'Every copied code is caught by its second sale, before a third person puts it on their skin.',
    'Copies caught by 2nd sale, 100%', '#EAF5E7', '#4C9F38'],
  sdg12: [`${A}/impact/sdg-12.webp`, 'Mercury products off the shelf within the hour.', '12.4',
    'A ban reaches every shop, every scanner and every buyer the moment DGDA publishes it.',
    'Ban to shelf, under 60 minutes', '#FDF3E3', '#BF8B2E'],
  sdg16: [`${A}/impact/sdg-16.webp`, 'A record no one can alter.', '16.6',
    'Every ban, recall and alert is written once and kept, so the trail survives the people who made it.',
    'Ban, recall and alert, all logged', '#EAF0FA', '#00689D'],
}

export function build(sc, el) {
  if (SDG[sc.id]) return B.sdg(el, sc, ...SDG[sc.id])
  const fn = B[sc.id]
  if (!fn) { el.innerHTML = `<div class="center"><div class="h2">${sc.caption || sc.id}</div></div>`; return null }
  return fn(el, sc)
}
