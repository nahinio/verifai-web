/** Act 2, first half: the code, the photo check, the voice line, the sources. */
import { SC, PHONE, BROWSER, scene } from './build.mjs'

const S = Object.fromEntries(SC.map(s => [s[0], { start: s[1], end: s[2] }]))
const L = (id, t) => +(t - S[id].start).toFixed(2)
const D = id => +(S[id].end - S[id].start).toFixed(2)
/** Phones sit above the caption chip, which owns the bottom left. */
const PH_H = 770, PH_TOP = 104

/* ------------------------------------------------- 1. One code, one claim */

const SERIAL = 'VFA-HB2611A-000101'
const chars = [...SERIAL].map((c, i) =>
  `<span class="ch" id="cn-ch${i}">${c === '-' ? '&#8209;' : c}</span>`).join('')

scene('chain', D('chain'), `
    #cn-mint{position:absolute;left:0;right:0;top:308px;text-align:center}
    #cn-serial{font-family:"Spline Sans Mono",monospace;font-size:96px;font-weight:600;
      letter-spacing:.02em;line-height:1;white-space:nowrap}
    #cn-serial .ch{display:inline-block;opacity:0}
    #cn-mint .kicker{opacity:0;margin-bottom:36px}
    #cn-mint .body{opacity:0;margin-top:38px;font-size:32px}

    #cn-stage{position:absolute;inset:0;opacity:0}
    #cn-a{position:absolute;left:452px;top:${PH_TOP}px;width:366px;height:${PH_H}px}
    #cn-b{position:absolute;left:624px;top:${PH_TOP}px;width:366px;height:${PH_H}px;opacity:0}
    #cn-a .ph,#cn-b .ph{position:absolute;left:0;top:0}
    #cn-a .ph{opacity:0}
    #cn-copy{position:absolute;left:1000px;top:258px;width:620px}
    #cn-h{opacity:0}
    #cn-l1,#cn-l2,#cn-l3{opacity:0;margin-top:22px;font-size:29px}
    .cn-tag{position:absolute;top:-34px;left:50%;margin-left:-100px;width:200px;text-align:center;
      border-radius:999px;padding:11px 0;font-size:28px;font-weight:700;color:#fff;opacity:0}`,
`    <div id="cn-g1" class="clip" data-start="0" data-duration="${L('chain', 31.0)}" data-track-index="0">
      <div id="cn-mint">
        <div class="kicker" id="cn-k">Every unit, one serial</div>
        <div id="cn-serial">${chars}</div>
        <div class="body" id="cn-b1">Minted by the brand, printed once.</div>
      </div>
    </div>
    <div id="cn-g2" class="clip" data-start="${L('chain', 30.4)}" data-duration="${(D('chain') - L('chain', 30.4)).toFixed(2)}" data-track-index="1" data-layout-allow-overlap>
      <div id="cn-stage">
        <div id="cn-a">
          ${PHONE('cn-p1', 'phone-scan', PH_H)}
          ${PHONE('cn-p2', 'phone-passport', PH_H)}
          ${PHONE('cn-p3', 'phone-scratch', PH_H)}
          ${PHONE('cn-p4', 'phone-reveal', PH_H)}
          ${PHONE('cn-p5', 'phone-verified', PH_H)}
          <div class="cn-tag" id="cn-tag-a" style="background:var(--brand)">1st claim</div>
        </div>
        <div id="cn-b">
          ${PHONE('cn-p6', 'phone-claimed', PH_H)}
          <div class="cn-tag" id="cn-tag-b" style="background:var(--danger)">2nd claim</div>
        </div>
        <div id="cn-copy">
          <div class="h2" id="cn-h">One code.<br />One claim.</div>
          <div id="cn-l1" class="body">The passport opens first: DGDA registration, batch, expiry.</div>
          <div id="cn-l2" class="body">A code hidden under the scratch panel proves the buyer holds the unit.</div>
          <div id="cn-l3" class="body" style="color:var(--danger)">The same code again is a clone.</div>
        </div>
      </div>
    </div>`,
`    tl.fromTo("#cn-k", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('chain', 26.4)});
${[...SERIAL].map((_, i) =>
`    tl.fromTo("#cn-ch${i}", { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: .3, ease: "power3.out" }, ${L('chain', 26.85 + i * .085)});`).join('\n')}
    tl.fromTo("#cn-b1", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('chain', 28.5)});
    tl.to("#cn-mint", { opacity: 0, y: -44, duration: .5, ease: "power2.in" }, ${L('chain', 30.4)});

    tl.fromTo("#cn-stage", { opacity: 0 }, { opacity: 1, duration: .5, ease: "power2.out" }, ${L('chain', 30.65)});
    tl.fromTo("#cn-h", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .6, ease: "power3.out" }, ${L('chain', 30.8)});
    tl.fromTo("#cn-p1", { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, ${L('chain', 30.7)});
${[['cn-p2', 33.1], ['cn-p3', 36.12], ['cn-p4', 37.9], ['cn-p5', 39.9]].map(([id, t]) =>
`    tl.fromTo("#${id}", { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: .45, ease: "power2.out" }, ${L('chain', t)});`).join('\n')}
    tl.fromTo("#cn-l1", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('chain', 33.2)});
    tl.fromTo("#cn-l2", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('chain', 36.3)});
    tl.fromTo("#cn-tag-a", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, ease: "back.out(2)" }, ${L('chain', 40.3)});

    tl.fromTo("#cn-a", { x: 0 }, { x: -272, duration: .75, ease: "power3.inOut" }, ${L('chain', 43.0)});
    tl.fromTo("#cn-copy", { x: 0 }, { x: 128, duration: .75, ease: "power3.inOut" }, ${L('chain', 43.0)});
    tl.fromTo("#cn-b", { opacity: 0, x: 150 }, { opacity: 1, x: 0, duration: .75, ease: "power3.out" }, ${L('chain', 43.15)});
    tl.fromTo("#cn-tag-b", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4, ease: "back.out(2)" }, ${L('chain', 43.95)});
    tl.fromTo("#cn-l3", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('chain', 44.4)});`)

/* ---------------------------------------- 2. No code on the pack? A photo */

scene('vision', D('vision'), `
    #vs-slot{position:absolute;left:300px;top:${PH_TOP}px;width:366px;height:${PH_H}px}
    #vs-slot .ph{position:absolute;left:0;top:0}
    #vs-r{opacity:0;position:absolute;left:0;top:0}
    #vs-copy{position:absolute;left:860px;top:300px;width:700px}
    #vs-copy .h2{opacity:0}
    #vs-copy .body{opacity:0;margin-top:30px;font-size:30px}
    .note.vs{font-size:32px;padding:17px 30px}
    #vs-n1{left:820px;top:306px;opacity:0}
    #vs-n2{left:820px;top:442px;opacity:0}
    #vs-n3{left:820px;top:578px;opacity:0}`,
`    <div id="vs-g" class="clip" data-start="0" data-duration="${D('vision')}" data-track-index="0" data-layout-allow-overlap>
      <div id="vs-slot">
        ${PHONE('vs-p', 'phone-photo', PH_H)}
        <div id="vs-r">${PHONE('vs-p2', 'phone-photo-banned', PH_H)}</div>
      </div>
      <div id="vs-copy">
        <div class="h2">No code on<br />the pack?</div>
        <div class="body">Point the camera. Vision reads the label, matches the product and checks it against the ban list.</div>
      </div>
      <div class="note vs" id="vs-n1"><i style="background:var(--brand)"></i>94% label match</div>
      <div class="note vs" id="vs-n2"><i style="background:var(--danger)"></i>Mercury 82.76 ppm</div>
      <div class="note vs" id="vs-n3"><i style="background:var(--warn)"></i>Banned by BSTI, Jul 2022</div>
    </div>`,
`    tl.fromTo("#vs-slot", { scale: 1 }, { scale: 1.035, duration: ${D('vision')}, ease: "none" }, 0);
    tl.fromTo("#vs-p", { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: .65, ease: "power3.out" }, ${L('vision', 48.4)});
    tl.fromTo("#vs-copy .h2", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .6, ease: "power3.out" }, ${L('vision', 48.7)});
    tl.fromTo("#vs-copy .body", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, ${L('vision', 49.9)});
    tl.fromTo("#vs-r", { opacity: 0, scale: 1.03 }, { opacity: 1, scale: 1, duration: .5, ease: "power2.out" }, ${L('vision', 53.0)});
    tl.to("#vs-copy", { opacity: 0, x: 40, duration: .45, ease: "power2.in" }, ${L('vision', 54.9)});
${[['vs-n1', 55.5], ['vs-n2', 56.6], ['vs-n3', 57.7]].map(([id, t]) =>
`    tl.fromTo("#${id}", { opacity: 0, x: -34 }, { opacity: 1, x: 0, duration: .5, ease: "back.out(1.7)" }, ${L('vision', t)});`).join('\n')}`)

/* ------------------------------------------ 3. Cannot read? Say it aloud */

const BARS = 32
scene('voice', D('voice'), `
    #vc-slot{position:absolute;left:300px;top:${PH_TOP}px;width:366px;height:${PH_H}px;opacity:0}
    #vc-copy{position:absolute;left:860px;top:236px;width:760px}
    #vc-copy .h2{opacity:0}
    #vc-wave{display:flex;align-items:center;gap:8px;height:124px;margin-top:46px}
    #vc-wave span{width:10px;border-radius:999px;background:var(--brand);display:block;height:12px;opacity:0}
    #vc-said{opacity:0;margin-top:44px;font-size:40px;line-height:1.5;
      font-family:"Hind Siliguri",Inter,sans-serif;font-weight:600}
    #vc-tr{opacity:0;margin-top:16px;font-size:29px;color:var(--ink-3)}`,
`    <div id="vc-g" class="clip" data-start="0" data-duration="${D('voice')}" data-track-index="0">
      <div id="vc-slot">${PHONE('vc-p', 'phone-report', PH_H)}</div>
      <div id="vc-copy">
        <div class="h2">Cannot read<br />the label?</div>
        <div id="vc-wave">${Array.from({ length: BARS }, (_, i) => `<span id="vc-b${i}"></span>`).join('')}</div>
        <div id="vc-said" lang="bn">&#2447;&#2439; &#2453;&#2509;&#2480;&#2495;&#2478; &#2478;&#2494;&#2454;&#2494;&#2480; &#2474;&#2480; &#2460;&#2509;&#2476;&#2494;&#2482;&#2494;&#2474;&#2507;&#2465;&#2492;&#2494; &#2489;&#2495;&#2482;&#2404;</div>
        <div id="vc-tr">Bangla voice in. A harm report out.</div>
      </div>
    </div>`,
`    tl.fromTo("#vc-slot", { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, ${L('voice', 61.6)});
    tl.fromTo("#vc-slot", { scale: 1 }, { scale: 1.03, duration: ${D('voice')}, ease: "none" }, 0);
    tl.fromTo("#vc-copy .h2", { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .6, ease: "power3.out" }, ${L('voice', 61.8)});
${Array.from({ length: BARS }, (_, i) => {
  const h = 20 + Math.round(78 * Math.abs(Math.sin(i * 1.37) * Math.cos(i * .41)))
  return `    tl.fromTo("#vc-b${i}", { opacity: 0, height: 12 }, { opacity: 1, height: ${h}, duration: .24, ease: "power2.out" }, ${L('voice', 63.4 + i * .055)})
      .to("#vc-b${i}", { height: ${20 + ((i * 11) % 34)}, duration: 1.1, ease: "sine.inOut" }, ${L('voice', 63.75 + i * .055)});`
}).join('\n')}
    tl.fromTo("#vc-said", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('voice', 65.4)});
    tl.fromTo("#vc-tr", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, ease: "power3.out" }, ${L('voice', 69.1)});
    tl.to("#vc-wave span", { opacity: .22, duration: .5, stagger: .012 }, ${L('voice', 69.1)});`)

/* ------------------------------------------- 4. Every answer, with a source */

scene('rag', D('rag'), `
    #rg-copy{position:absolute;left:150px;top:364px;width:520px}
    #rg-q{opacity:0}
    #rg-shot{position:absolute;left:720px;top:226px;opacity:0}
    #rg-ring{left:58%;top:62%;width:36%;height:13%;opacity:0}
    #rg-cite{left:150px;top:620px;opacity:0;max-width:540px;white-space:normal;line-height:1.35}`,
`    <div id="rg-g" class="clip" data-start="0" data-duration="${D('rag')}" data-track-index="0" data-layout-allow-overlap>
      <div id="rg-copy">
        <div id="rg-q" class="h2">Not a guess.<br />A <span class="g">citation</span>.</div>
      </div>
      <div id="rg-shot">
        ${BROWSER('rg-bw', 'dgda-bans', 'verifai.app/dgda/bans', 1050)}
        <div class="ring bad" id="rg-ring"></div>
      </div>
      <div class="note" id="rg-cite"><i style="background:var(--blue)"></i>BSTI test report, Jul 2022</div>
    </div>`,
`    tl.fromTo("#rg-q", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .55, ease: "power3.out" }, ${L('rag', 72.3)});
    tl.fromTo("#rg-shot", { opacity: 0, x: 56 }, { opacity: 1, x: 0, duration: .7, ease: "power3.out" }, ${L('rag', 73.0)});
    tl.fromTo("#rg-shot", { scale: 1 }, { scale: 1.03, duration: ${(D('rag') - .5).toFixed(2)}, ease: "none" }, ${L('rag', 73.0)});
    tl.fromTo("#rg-ring", { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: .45, ease: "power3.out" }, ${L('rag', 76.6)});
    tl.fromTo("#rg-cite", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .5, ease: "back.out(1.6)" }, ${L('rag', 78.1)});`)

console.log('wrote chain, vision, voice, rag')
