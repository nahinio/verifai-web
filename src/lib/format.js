const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']

export function bnNum(value) {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[+d])
}

// Bangladeshi grouping: 1,20,000 rather than 120,000.
export function groupBD(n) {
  const s = String(Math.abs(Math.trunc(n)))
  if (s.length <= 3) return (n < 0 ? '-' : '') + s
  const last3 = s.slice(-3)
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',')
  return (n < 0 ? '-' : '') + rest + ',' + last3
}

export function taka(n, { lang = 'en', compact = false } = {}) {
  if (compact && n >= 10000000) return `৳${(n / 10000000).toFixed(2).replace(/\.00$/, '')} cr`
  if (compact && n >= 100000) return `৳${(n / 100000).toFixed(2).replace(/\.00$/, '')} lakh`
  const s = groupBD(n)
  return `৳${lang === 'bn' ? bnNum(s) : s}`
}

export function num(n, lang = 'en') {
  const s = groupBD(n)
  return lang === 'bn' ? bnNum(s) : s
}

export function pct(n, lang = 'en') {
  const s = `${n}%`
  return lang === 'bn' ? bnNum(s) : s
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_BN = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্ট', 'অক্টো', 'নভে', 'ডিসে']

export function dateShort(iso, lang = 'en') {
  const d = iso instanceof Date ? iso : new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso)
  return lang === 'bn' ? `${bnNum(d.getDate())} ${MONTHS_BN[d.getMonth()]}` : `${d.getDate()} ${MONTHS[d.getMonth()]}`
}

export function timeShort(iso, lang = 'en') {
  const d = iso instanceof Date ? iso : new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  let h = d.getHours()
  const m = String(d.getMinutes()).padStart(2, '0')
  const ap = h >= 12 ? 'pm' : 'am'
  h = h % 12 || 12
  const s = `${h}:${m} ${ap}`
  return lang === 'bn' ? bnNum(s) : s
}

export function dateTime(iso, lang = 'en') {
  return `${dateShort(iso, lang)}, ${timeShort(iso, lang)}`
}

export function relative(iso, lang = 'en') {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return lang === 'bn' ? 'এখন' : 'now'
  if (mins < 60) return lang === 'bn' ? `${bnNum(mins)} মিনিট আগে` : `${mins} min ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return lang === 'bn' ? `${bnNum(hrs)} ঘণ্টা আগে` : `${hrs} hr ago`
  const days = Math.floor(hrs / 24)
  return lang === 'bn' ? `${bnNum(days)} দিন আগে` : `${days} d ago`
}

// Expiry windows drive the stock chips in the shop app.
export function expiryTone(expiry) {
  const m = /([A-Za-z]{3})\s+(\d{4})/.exec(expiry || '')
  if (!m) return 'ok'
  const idx = MONTHS.indexOf(m[1])
  if (idx < 0) return 'ok'
  const d = new Date(+m[2], idx + 1, 0)
  const days = (d - new Date('2026-12-04T00:00:00')) / 86400000
  if (days < 0) return 'expired'
  if (days < 90) return 'soon'
  return 'ok'
}
