import seed from '../data/seed.json'

export const VERDICT = {
  VERIFIED: 'verified',
  CLAIMED: 'claimed',
  BANNED: 'banned',
  RECALLED: 'recalled',
  EARLY: 'early',
  UNKNOWN: 'unknown',
}

export const TONE = {
  [VERDICT.VERIFIED]: 'ok',
  [VERDICT.CLAIMED]: 'bad',
  [VERDICT.BANNED]: 'bad',
  [VERDICT.RECALLED]: 'bad',
  [VERDICT.EARLY]: 'warn',
  [VERDICT.UNKNOWN]: 'warn',
}

export function productById(id) {
  return seed.products.find((p) => p.id === id) || null
}
export function brandById(id) {
  return seed.brands.find((b) => b.id === id) || null
}
export function batchById(id) {
  return seed.batches.find((b) => b.id === id) || null
}
export function shopById(id) {
  return seed.shops.find((s) => s.id === id) || null
}
export function codeBySerial(serial) {
  return seed.codes.find((c) => c.serial === normaliseSerial(serial)) || null
}

export function normaliseSerial(s) {
  return String(s || '').trim().toUpperCase().replace(/\s+/g, '')
}
export function normaliseSecret(s) {
  return String(s || '').trim().toUpperCase().replace(/\s+/g, '')
}

export function isBanned(state, productName) {
  if (!productName) return null
  const n = productName.toLowerCase()
  return state.bans.find((b) => n.includes(b.name.toLowerCase()) || b.name.toLowerCase().includes(n)) || null
}

export function isRecalled(state, batchId) {
  return state.recalls.find((r) => r.batchId === batchId) || null
}

/**
 * The product's core logic. A serial is public and copyable; the secret under
 * the scratch panel is claimable exactly once. Ban and recall outrank claim
 * state, because a genuine unit of a recalled batch must still not be used.
 */
export function evaluate(state, serialRaw, secretRaw) {
  const serial = normaliseSerial(serialRaw)
  const secret = normaliseSecret(secretRaw)
  const code = codeBySerial(serial)

  if (!code) {
    return { verdict: VERDICT.UNKNOWN, reason: 'serial-not-found', serial }
  }

  const live = state.codes[serial] || { state: code.state, claims: [] }
  const product = productById(code.productId)
  const brand = brandById(product?.brandId)
  const batch = batchById(code.batchId)

  const base = { serial, code, live, product, brand, batch }

  if (secret && normaliseSecret(code.secret) !== secret) {
    return { ...base, verdict: VERDICT.UNKNOWN, reason: 'secret-mismatch' }
  }

  const recall = isRecalled(state, code.batchId)
  if (recall) return { ...base, verdict: VERDICT.RECALLED, recall }

  const ban = isBanned(state, product?.name)
  if (ban) return { ...base, verdict: VERDICT.BANNED, ban }

  if (live.state === 'inactive') {
    return { ...base, verdict: VERDICT.EARLY, reason: 'never-received' }
  }

  if (live.claims.length > 0) {
    return { ...base, verdict: VERDICT.CLAIMED, firstClaim: live.claims[0] }
  }

  return { ...base, verdict: VERDICT.VERIFIED }
}

/** Photo Check never produces a safety claim. The registry decides. */
export function evaluatePhoto(state, sample) {
  const ban = state.bans.find((b) => b.name.toLowerCase() === sample.name.toLowerCase())
  if (ban) {
    return { verdict: VERDICT.BANNED, ban, match: sample, confidence: sample.confidence ?? 93 }
  }
  const watch = seed.watchlist.find((w) => w.name.toLowerCase() === sample.name.toLowerCase())
  if (watch) {
    return { verdict: VERDICT.UNKNOWN, reason: 'not-registered', match: sample, confidence: sample.confidence ?? 81, watch }
  }
  const product = seed.products.find((p) => p.name.toLowerCase() === sample.name.toLowerCase())
  if (product) {
    const recall = state.recalls.find((r) => r.productId === product.id)
    if (recall) return { verdict: VERDICT.RECALLED, recall, match: sample, product, confidence: sample.confidence ?? 90 }
    return { verdict: 'registered', product, match: sample, confidence: sample.confidence ?? 91 }
  }
  return { verdict: VERDICT.UNKNOWN, reason: 'unreadable', match: sample, confidence: sample.confidence ?? 34 }
}

export function districtOf(name) {
  return seed.districts.find((d) => d.name === name) || null
}
