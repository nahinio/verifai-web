/** Timing primitives shared by the clock and the scenes. */

export const E = {
  lin: p => p,
  out: p => 1 - Math.pow(1 - p, 3),
  out4: p => 1 - Math.pow(1 - p, 4),
  inOut: p => (p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  back: p => { const c = 2.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2) },
}

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v)

/** Progress of a tween starting at `from` running `dur` seconds, at clock t. */
export const P = (t, from, dur, e = 'out') => E[e](clamp((t - from) / dur))

export const lerp = (a, b, p) => a + (b - a) * p
