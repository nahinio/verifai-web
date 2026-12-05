/** Act 3, the goals it serves, and Act 4, the money, the map and the sign off. */
import { SC, BROWSER, scene } from './build.mjs'

const S = Object.fromEntries(SC.map(s => [s[0], { start: s[1], end: s[2] }]))
const L = (id, t) => +(t - S[id].start).toFixed(2)
const D = id => +(S[id].end - S[id].start).toFixed(2)

/* ----------------------------------------------------- the three goals */

const SDG = [
  ['sdg3', 'sdg3', '3.9', 'Fewer deaths and illnesses from hazardous chemicals',
    'Mercury creams leave the shelf before they reach a face.',
    'dgda-signals', 'verifai.app/dgda/safety-signals', 119.31, 121.35],
  ['sdg12', 'sdg12', '12.4', 'Sound management of chemicals through their life cycle',
    'Every banned batch is traced back to the importer who moved it.',
    'dgda-bans', 'verifai.app/dgda/bans', 127.63, 129.74],
  ['sdg16', 'sdg16', '16.6', 'Effective, accountable and transparent institutions',
    'Nothing is deleted. Every action a regulator takes is written down.',
    'dgda-audit', 'verifai.app/dgda/audit-log', 133.32, 136.11],
]

for (const [id, img, target, goal, line, shot, url, t0, t1] of SDG) {
  scene(id, D(id), `
    #${id}-row{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:96px}
    #${id}-left{width:600px;flex:none}
    #${id}-badge{width:190px;height:190px;display:block;opacity:0;border-radius:6px}
    #${id}-t{font-family:"Spline Sans Mono",monospace;font-size:120px;font-weight:600;
      letter-spacing:-.03em;line-height:1;margin-top:34px;color:var(--blue);opacity:0}
    #${id}-goal{opacity:0;margin-top:20px;font-size:33px;line-height:1.3;font-weight:600;letter-spacing:-.02em}
    #${id}-line{opacity:0;margin-top:24px;font-size:30px;color:var(--ink-2);line-height:1.45}
    #${id}-shot{opacity:0;flex:none}`,
`    <div id="${id}-g" class="clip" data-start="0" data-duration="${D(id)}" data-track-index="0">
      <div id="${id}-row">
        <div id="${id}-left">
          <img id="${id}-badge" src="assets/img/${img}.webp" alt="Sustainable Development Goal" />
          <div id="${id}-t">${target}</div>
          <div id="${id}-goal">${goal}</div>
          <div id="${id}-line">${line}</div>
        </div>
        <div id="${id}-shot">${BROWSER(id + '-bw', shot, url, 980)}</div>
      </div>
    </div>`,
`    tl.fromTo("#${id}-row", { scale: 1 }, { scale: 1.03, duration: ${D(id)}, ease: "none" }, 0);
    tl.fromTo("#${id}-badge", { opacity: 0, scale: .7, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: .6, ease: "back.out(2)" }, ${L(id, t0)});
    tl.fromTo("#${id}-t", { opacity: 0, x: -26 }, { opacity: 1, x: 0, duration: .5, ease: "power3.out" }, ${L(id, t0 + .35)});
    tl.fromTo("#${id}-goal", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L(id, t0 + .6)});
    tl.fromTo("#${id}-shot", { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: .7, ease: "power3.out" }, ${L(id, t0 + .85)});
    tl.fromTo("#${id}-line", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L(id, t1)});`)
}

/* ------------------------------------------------------- what it costs */

scene('cost', D('cost'), `
    #ct-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:50px}
    #ct-n{font-size:230px;font-weight:700;letter-spacing:-.05em;line-height:1;opacity:0}
    #ct-n .u{font-size:86px;font-weight:600;letter-spacing:-.02em;color:var(--ink-2);margin-left:22px}
    #ct-b{opacity:0;margin-top:26px;font-size:36px;color:var(--ink-2)}
    #ct-k{opacity:0;margin-bottom:30px}`,
`    <div id="ct-g" class="clip" data-start="0" data-duration="${D('cost')}" data-track-index="0">
      <div id="ct-wrap">
        <div id="ct-k" class="kicker">Cost to protect one unit</div>
        <div id="ct-n" class="g bn">&#2542;&#2539;<span class="u">paisa a label</span></div>
        <div id="ct-b">Less than one taka per unit.</div>
      </div>
    </div>`,
`    tl.fromTo("#ct-k", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .4, ease: "power3.out" }, ${L('cost', 140.5)});
    tl.fromTo("#ct-n", { opacity: 0, scale: .84 }, { opacity: 1, scale: 1, duration: .6, ease: "back.out(1.8)" }, ${L('cost', 140.8)});
    tl.fromTo("#ct-b", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('cost', 141.6)});
    tl.fromTo("#ct-wrap", { scale: 1 }, { scale: 1.03, duration: ${D('cost')}, ease: "none" }, 0);`)

/* -------------------------------------------------------- who pays */

const PAY = [
  ['Brands and importers', 'Pay per code minted', 'var(--ink)', '#fff', 145.0],
  ['Buyers', 'Free, always', 'var(--brand-tint)', 'var(--brand-strong)', 146.0],
  ['Shops and distributors', 'Free', 'var(--brand-tint)', 'var(--brand-strong)', 146.6],
  ['DGDA and BSTI', 'Free', 'var(--brand-tint)', 'var(--brand-strong)', 147.2],
]
scene('price', D('price'), `
    #pr-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:40px}
    #pr-h{opacity:0;margin-bottom:46px}
    .pr-r{display:flex;align-items:center;justify-content:space-between;width:1060px;
      border-radius:16px;padding:24px 36px;margin-top:16px;opacity:0}
    .pr-r b{font-size:32px;font-weight:600;letter-spacing:-.02em}
    .pr-r span{font-size:28px;font-weight:600}`,
`    <div id="pr-g" class="clip" data-start="0" data-duration="${D('price')}" data-track-index="0">
      <div id="pr-wrap">
        <div id="pr-h" class="h2">The side that <span class="r">loses</span> to clones<br />is the side that pays.</div>
${PAY.map(([who, what, bg, fg], i) => `        <div class="pr-r" id="pr-r${i}" style="background:${bg};color:${fg}">
          <b>${who}</b><span>${what}</span>
        </div>`).join('\n')}
      </div>
    </div>`,
`    tl.fromTo("#pr-h", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('price', 144.45)});
${PAY.map(([, , , , t], i) =>
`    tl.fromTo("#pr-r${i}", { opacity: 0, x: ${i ? 40 : -40} }, { opacity: 1, x: 0, duration: .45, ease: "power3.out" }, ${L('price', t)});`).join('\n')}`)

/* ----------------------------------------------------- where it starts */

scene('beachhead', D('beachhead'), `
    #bh-wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:110px}
    #bh-map{height:700px;width:auto;display:block;opacity:0;position:relative;z-index:2}
    #bh-band{position:absolute;left:50%;top:50%;width:1500px;height:auto;display:block;
      margin:-180px 0 0 -750px;opacity:.5;z-index:1;
      -webkit-mask-image:radial-gradient(closest-side,#000 40%,transparent 100%);
      mask-image:radial-gradient(closest-side,#000 40%,transparent 100%)}
    #bh-copy{width:560px;flex:none}
    #bh-h{opacity:0}
    #bh-b{opacity:0;margin-top:22px;font-size:30px;color:var(--ink-2)}
    #bh-dot{position:absolute;left:47%;top:45%;z-index:3;width:30px;height:30px;border-radius:999px;
      background:var(--brand);opacity:0;box-shadow:0 0 0 10px rgba(21,128,61,.18)}`,
`    <div id="bh-g" class="clip" data-start="0" data-duration="${D('beachhead')}" data-track-index="0" data-layout-allow-overlap>
      <div id="bh-wrap">
        <div style="position:relative">
          <img id="bh-band" src="assets/img/bd-map.webp" alt="" />
          <img id="bh-map" src="assets/img/bd-divisions.webp" alt="Bangladesh" />
          <div id="bh-dot"></div>
        </div>
        <div id="bh-copy">
          <div id="bh-h" class="h2">Start where the<br />clones are.</div>
          <div id="bh-b">Dhaka first, then the eight divisions.</div>
        </div>
      </div>
    </div>`,
`    tl.fromTo("#bh-map", { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .6, ease: "power3.out" }, ${L('beachhead', 148.95)});
    tl.fromTo("#bh-h", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .55, ease: "power3.out" }, ${L('beachhead', 149.2)});
    tl.fromTo("#bh-dot", { opacity: 0, scale: .2 }, { opacity: 1, scale: 1, duration: .5, ease: "back.out(2.6)" }, ${L('beachhead', 149.6)});
    tl.fromTo("#bh-b", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('beachhead', 149.75)});
    tl.fromTo("#bh-wrap", { scale: 1 }, { scale: 1.035, duration: ${D('beachhead')}, ease: "none" }, 0);`)

/* ----------------------------------------------------------- and beyond */

scene('scale', D('scale'), `
    #sc-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
    #sc-world{width:1060px;height:auto;display:block;opacity:0}
    #sc-h{position:absolute;left:0;right:0;top:50%;margin-top:-120px;text-align:center;opacity:0;z-index:3}
    #sc-b{position:absolute;left:0;right:0;bottom:250px;text-align:center;opacity:0;z-index:3;
      font-size:30px;color:var(--ink-2)}`,
`    <div id="sc-g" class="clip" data-start="0" data-duration="${D('scale')}" data-track-index="0" data-layout-allow-overlap>
      <div id="sc-wrap"><img id="sc-world" src="assets/img/world-dots.webp" alt="" /></div>
      <div id="sc-h" class="h1">Any country with a<br />registry and a <span class="g">clone problem</span>.</div>
      <div id="sc-b">The same three checks, in any market.</div>
    </div>`,
`    tl.fromTo("#sc-world", { opacity: 0, scale: .9 }, { opacity: .35, scale: 1, duration: 1.1, ease: "power3.out" }, ${L('scale', 152.3)});
    tl.fromTo("#sc-world", { rotate: 0 }, { rotate: 3, duration: ${D('scale')}, ease: "none" }, 0);
    tl.fromTo("#sc-h", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .7, ease: "power3.out" }, ${L('scale', 152.9)});
    tl.fromTo("#sc-b", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('scale', 155.1)});`)

/* -------------------------------------------------------------- sign off */

scene('sign', D('sign'), `
    #sg-wrap{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
    #sg-logo{display:flex;align-items:center;gap:30px;opacity:0}
    #sg-logo img{height:148px;width:auto;display:block}
    #sg-logo .wm{font-size:136px;font-weight:700;letter-spacing:-.045em;line-height:1}
    #sg-l{opacity:0;margin-top:46px;font-size:44px;font-weight:600;letter-spacing:-.025em;text-align:center;line-height:1.3}
    #sg-t{opacity:0;margin-top:34px}
    #sg-rule{width:0;height:2px;background:var(--line-2);margin-top:40px}`,
`    <div id="sg-g" class="clip" data-start="0" data-duration="${D('sign')}" data-track-index="0">
      <div id="sg-wrap">
        <div id="sg-logo">
          <img src="assets/img/logo.webp" alt="" />
          <span class="wm" data-layout-ignore><span style="color:#4C4C4C">Verif</span><span style="color:#44B046">Ai</span></span>
        </div>
        <div id="sg-l">Verify any cosmetic in seconds.</div>
        <div id="sg-rule"></div>
        <div id="sg-t" class="kicker">Team Peak Unemployment</div>
      </div>
    </div>`,
`    tl.fromTo("#sg-logo", { opacity: 0, scale: .88 }, { opacity: 1, scale: 1, duration: .85, ease: "back.out(1.6)" }, ${L('sign', 158.2)});
    tl.fromTo("#sg-l", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .65, ease: "power3.out" }, ${L('sign', 159.3)});
    tl.fromTo("#sg-rule", { width: 0 }, { width: 420, duration: .8, ease: "power3.inOut" }, ${L('sign', 160.3)});
    tl.fromTo("#sg-t", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('sign', 160.9)});
    tl.fromTo("#sg-wrap", { scale: 1 }, { scale: 1.025, duration: ${D('sign')}, ease: "none" }, 0);`)

console.log('wrote sdg3, sdg12, sdg16, cost, price, beachhead, scale, sign')
