/** Act 2, second half: the intelligence, the gap, and who gains. */
import { SC, PHONE, BROWSER, TICK, CROSS, scene } from './build.mjs'

const S = Object.fromEntries(SC.map(s => [s[0], { start: s[1], end: s[2] }]))
const L = (id, t) => +(t - S[id].start).toFixed(2)
const D = id => +(S[id].end - S[id].start).toFixed(2)

/* ------------------------------------------ 5. Every check is a data point */

scene('intel', D('intel'), `
    #in-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
    #in-slot{position:relative;width:1340px;height:882px}
    #in-slot .bw{position:absolute;left:0;top:0}
    #in-b{opacity:0}
    #in-wash{position:absolute;inset:0;background:rgba(251,251,250,.88);z-index:4;opacity:0}
    #in-h{position:absolute;left:0;right:0;top:50%;margin-top:-90px;text-align:center;opacity:0;z-index:5}`,
`    <div id="in-g" class="clip" data-start="0" data-duration="${D('intel')}" data-track-index="0" data-layout-allow-overlap>
      <div id="in-stage">
        <div id="in-slot">
          ${BROWSER('in-a', 'dgda-map', 'verifai.app/dgda/heat-map', 1340)}
          <div id="in-b">${BROWSER('in-b2', 'dgda-clones', 'verifai.app/dgda/clone-hotspots', 1340)}</div>
        </div>
      </div>
      <div id="in-wash"></div>
      <div id="in-h" class="h2">Every check is<br />a data point.</div>
    </div>`,
`    tl.fromTo("#in-a", { opacity: 0, y: 52 }, { opacity: 1, y: 0, duration: .8, ease: "power3.out" }, ${L('intel', 81.0)});
    tl.fromTo("#in-wash", { opacity: 0 }, { opacity: 1, duration: .35, ease: "power2.out" }, ${L('intel', 80.95)});
    tl.fromTo("#in-h", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('intel', 81.15)});
    tl.to("#in-h", { opacity: 0, y: -22, duration: .4, ease: "power2.in" }, ${L('intel', 83.5)});
    tl.to("#in-wash", { opacity: 0, duration: .55, ease: "power2.inOut" }, ${L('intel', 83.6)});
    tl.fromTo("#in-b", { opacity: 0 }, { opacity: 1, duration: .45, ease: "power2.out" }, ${L('intel', 85.2)});
    tl.fromTo("#in-slot", { scale: 1, transformOrigin: "46% 40%" }, { scale: 1.36, duration: 2.9, ease: "power2.inOut" }, ${L('intel', 86.3)});`)

/* ------------------------------------------------- 6. What nothing else does */

const ROWS = [
  ['A code per unit, claimed once', 0, 0, 0],
  ['Works with no code on the pack', 0, 0, 0],
  ['Bangla voice, spoken not typed', 0, 0, 0],
  ['Live evidence to the regulator', 0, 0, 0],
]
const COLS = ['QR stickers', 'Brand hotlines', 'Marketplace badges', 'VerifAi']

scene('moat', D('moat'), `
    #mt-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;
      justify-content:center;padding-bottom:40px}
    #mt-h{opacity:0;margin-bottom:46px}
    #mt-grid{position:relative;z-index:1;display:grid;grid-template-columns:600px repeat(4,256px);align-items:center}
    .mt-hd{font-size:28px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
      color:var(--ink-3);text-align:center;padding-bottom:22px;opacity:0}
    .mt-hd.us{color:var(--brand)}
    .mt-rw{font-size:28px;font-weight:500;color:var(--ink);padding:19px 30px 19px 0;opacity:0}
    .mt-cl{display:grid;place-items:center;padding:19px 0}
    .mt-cl span{width:34px;height:34px;display:block;opacity:0;color:var(--line-2)}
    .mt-cl.us span{color:var(--brand)}
    .mt-ln{grid-column:1 / -1;height:1px;background:var(--line);transform-origin:left center}
    #mt-us{position:absolute;top:-16px;bottom:-16px;right:0;width:256px;border-radius:18px;
      background:var(--brand-tint);opacity:0;z-index:0}
    #mt-tbl{position:relative}`,
`    <div id="mt-g" class="clip" data-start="0" data-duration="${D('moat')}" data-track-index="0" data-layout-allow-overlap>
      <div id="mt-wrap">
        <div id="mt-h" class="h2">Four things at once.<br />Nothing else does <span class="g">all four</span>.</div>
        <div id="mt-tbl">
          <div id="mt-us"></div>
          <div id="mt-grid">
            <div></div>
${COLS.map((c, i) => `            <div class="mt-hd${i === 3 ? ' us' : ''}" id="mt-hd${i}">${c}</div>`).join('\n')}
${ROWS.map(([label], r) => `            <div class="mt-ln" id="mt-ln${r}"></div>
            <div class="mt-rw" id="mt-rw${r}">${label}</div>
${COLS.map((_, c) => `            <div class="mt-cl${c === 3 ? ' us' : ''}"><span id="mt-c${r}-${c}">${c === 3 ? TICK : CROSS}</span></div>`).join('\n')}`).join('\n')}
          </div>
        </div>
      </div>
    </div>`,
`    tl.fromTo("#mt-h", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('moat', 89.6)});
${COLS.map((_, i) =>
`    tl.fromTo("#mt-hd${i}", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, ease: "power3.out" }, ${L('moat', 90.7 + i * .12)});`).join('\n')}
    tl.fromTo("#mt-us", { opacity: 0, scaleY: .6 }, { opacity: 1, scaleY: 1, duration: .5, ease: "power3.out" }, ${L('moat', 91.1)});
${ROWS.map((_, r) => {
  const t = 91.5 + r * 1.45
  return `    tl.fromTo("#mt-ln${r}", { scaleX: 0 }, { scaleX: 1, duration: .45, ease: "power3.inOut" }, ${L('moat', t)});
    tl.fromTo("#mt-rw${r}", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: .45, ease: "power3.out" }, ${L('moat', t + .1)});
${COLS.map((_, c) => `    tl.fromTo("#mt-c${r}-${c}", { opacity: 0, scale: ${c === 3 ? '.4' : '.7'} }, { opacity: 1, scale: 1, duration: .35, ease: "${c === 3 ? 'back.out(3)' : 'power2.out'}" }, ${L('moat', t + .35 + c * .13)});`).join('\n')}`
}).join('\n')}`)

/* ------------------------------------------------------- 7. Everyone gains */

const ROLE = [
  ['buyer', 'phone-home', 'Buyer', 'Knows in seconds, in Bangla', 101.2, true],
  ['shop', 'shop', 'Shop', 'Proves it stocks the real thing', 103.38, false],
  ['dist', 'distributor', 'Distributor', 'Sees where its stock went', 105.38, false],
  ['brand', 'brand', 'Brand', 'Finds the cloned batch, fast', 107.76, false],
  ['dgda', 'dgda-overview', 'DGDA', 'Acts on evidence it can audit', 109.76, false],
  ['ops', 'admin', 'Operator', 'Every action is logged', 111.9, false],
]

scene('stake', D('stake'), `
    #sk-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
    #sk-h{opacity:0;position:absolute;left:0;right:0;top:272px;text-align:center;z-index:5}
    #sk-end{opacity:0;position:absolute;left:0;right:0;top:50%;margin-top:-90px;text-align:center;z-index:6}
    #sk-grid{display:grid;grid-template-columns:repeat(3,544px);gap:30px 48px}
    .sk-t{opacity:0}
    .sk-sh{border-radius:14px;overflow:hidden;border:1px solid var(--line);
      box-shadow:var(--sh-lg);background:var(--surface);height:306px}
    .sk-sh.ph{background:var(--surface-3)}
    .sk-sh img{display:block;width:100%}
    .sk-sh.ph img{width:auto;height:700px;margin:-30px auto 0}
    .sk-cap{margin-top:16px}
    .sk-cap b{font-size:31px;font-weight:700;letter-spacing:-.02em;display:block}
    .sk-cap span{font-size:28px;color:var(--ink-2);display:block;margin-top:4px}`,
`    <div id="sk-g" class="clip" data-start="0" data-duration="${D('stake')}" data-track-index="0" data-layout-allow-overlap>
      <div id="sk-wrap">
        <div id="sk-grid">
${ROLE.map(([id, src, name, gain, , isPh]) => `          <div class="sk-t" id="sk-${id}">
            <div class="sk-sh${isPh ? ' ph' : ''}"><img src="assets/ui/${src}.webp" alt="" /></div>
            <div class="sk-cap"><b>${name}</b><span>${gain}</span></div>
          </div>`).join('\n')}
        </div>
      </div>
      <div id="sk-h" class="h2">One record.<br />Six people who need it.</div>
      <div id="sk-end" class="h1">Everyone<br /><span class="g">gains</span>.</div>
    </div>`,
`    tl.fromTo("#sk-h", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, ${L('stake', 99.2)});
    tl.to("#sk-h", { opacity: 0, y: -26, duration: .45, ease: "power2.in" }, ${L('stake', 101.0)});
${ROLE.map(([id, , , , t]) =>
`    tl.fromTo("#sk-${id}", { opacity: 0, y: 46, scale: .95 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: "power3.out" }, ${L('stake', t)});`).join('\n')}
    tl.fromTo("#sk-grid", { scale: 1 }, { scale: 1.02, duration: ${D('stake')}, ease: "none" }, 0);
    tl.to("#sk-grid", { opacity: .13, duration: .8, ease: "power2.inOut" }, ${L('stake', 115.4)});
    tl.fromTo("#sk-end", { opacity: 0, scale: .9 }, { opacity: 1, scale: 1, duration: .7, ease: "back.out(1.6)" }, ${L('stake', 115.88)});`)

console.log('wrote intel, moat, stake')
