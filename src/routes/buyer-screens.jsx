import Icon from '../components/Icon'
import { Screen } from '../components/MobileShell'
import VerdictCard from '../components/VerdictCard'
import ProductShot from '../components/ProductShot'
import { Chip, Timeline } from '../components/ui'
import { useDemo } from '../state/demo'
import { VERDICT, productById, brandById, batchById, codeBySerial } from '../lib/verify'
import { taka, dateShort, timeShort } from '../lib/format'

/**
 * The buyer screens that other pages reuse: the product passport and the four
 * verdicts. They live apart from Buyer.jsx so the landing page can show the
 * real app without also downloading the photo check, the SMS simulator, the
 * harm report and the history, none of which it renders.
 */

export const BUYER_TABS = (t) => [
  { id: 'home', icon: 'home', label: t('tabHome') },
  { id: 'scan', icon: 'scan', label: t('tabScan') },
  { id: 'photo', icon: 'camera', label: t('tabPhoto') },
  { id: 'report', icon: 'mic', label: t('tabReport') },
  { id: 'history', icon: 'history', label: t('tabHistory') },
]

export function ProductInfo({ t, lang, serial, setFlow }) {
  const { state } = useDemo()
  const code = codeBySerial(serial)
  const product = productById(code.productId)
  const brand = brandById(product.brandId)
  const batch = batchById(code.batchId)

  return (
    <Screen title={lang === 'bn' ? 'পণ্যের তথ্য' : 'Product'} onBack={() => setFlow(null)}>
      <div className="panel">
        <div className="flex gap-4 px-4 py-4 rule-b">
          <ProductShot kind={product.image} size={78} label={product.name} />
          <div className="min-w-0 flex-1">
            <h2 className="text-[16px] font-semibold leading-snug">{product.name}</h2>
            <p className="text-[12.5px] text-[var(--text-3)] mt-1">{brand.name}</p>
            <p className="tnum text-[17px] font-semibold mt-2">{taka(product.price, { lang })}</p>
          </div>
        </div>
        <dl className="joined">
          <Row label={t('dgdaReg')} value={product.reg} mono />
          <Row label={t('batch')} value={batch.id} mono />
          <Row label={t('expiry')} value={batch.expiry} />
          <Row label={t('importer')} value={brand.type} />
          <Row label={t('status')} value={<Chip tone="ok" dot={false}>{t('sRegistered')}</Chip>} />
        </dl>
      </div>

      <p className={`mt-5 leading-relaxed ${lang === 'bn' ? 'font-bn text-[15.5px]' : 'text-[14px]'} text-[var(--text-2)]`} lang="bn">
        {t('registeredProduct')}
      </p>

      <button onClick={() => setFlow({ screen: 'claim', serial })} className="btn btn-primary btn-lg w-full mt-5 justify-between">
        <span className={lang === 'bn' ? 'font-bn' : ''}>{t('scratchAndClaim')}</span>
        <Icon name="arrowRight" size={17} />
      </button>
    </Screen>
  )
}

export function Row({ label, value, mono }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-2.5">
      <dt className="t-label !tracking-[0.1em]">{label}</dt>
      <dd className={`text-[13px] text-right ${mono ? 't-serial' : 'font-medium'}`}>{value}</dd>
    </div>
  )
}

export function VerdictScreen({ t, lang, result, setFlow, onReport }) {
  const v = result.verdict
  const { product, brand, batch } = result

  const common = product
    ? [
        { label: t('brand'), value: brand?.name },
        { label: t('dgdaReg'), value: product.reg, mono: true },
        { label: t('batch'), value: batch?.id, mono: true },
        { label: t('expiry'), value: batch?.expiry },
      ]
    : []

  if (v === VERDICT.VERIFIED) {
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vVerified')}
          bn={lang === 'en' ? 'Verified, first claim' : null}
          body={t('vVerifiedBody')}
          facts={[
            ...common,
            { label: t('yourClaim'), value: `${dateShort(new Date(), lang)}, ${timeShort(new Date(), lang)}, Dhanmondi, Dhaka` },
          ]}
          actions={
            <>
              <button className="btn btn-primary flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('saveToHistory')}</span>
              </button>
            </>
          }
        />
      </Screen>
    )
  }

  if (v === VERDICT.CLAIMED) {
    const f = result.firstClaim
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vClaimed')}
          body={t('vClaimedBody')}
          facts={common}
          actions={
            <>
              <button className="btn btn-danger flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('returnToShop')}</span>
              </button>
              <button className="btn flex-1" onClick={() => setFlow(null)}>
                <span className={lang === 'bn' ? 'font-bn' : ''}>{t('reportShop')}</span>
              </button>
            </>
          }
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['পণ্যটি ব্যবহার করবেন না।', 'রসিদসহ দোকানে ফেরত নিয়ে যান।', 'দোকান না মানলে এখান থেকে রিপোর্ট করুন।']
              : ['Do not use the product.', 'Take it back to the shop with your receipt.', 'If the shop refuses, report it from here.'],
          }}
        >
          <div className="px-5 py-4 rule-t">
            <p className="t-label mb-2.5">{t('firstClaimedAt')}</p>
            <Timeline
              items={[
                { label: `${f?.area}, ${f?.district}`, meta: dateShort(f?.at, lang) },
                { label: lang === 'bn' ? 'আপনার দাবি, ঢাকা' : 'Your claim, Dhaka', meta: dateShort(new Date(), lang), tone: 'bad' },
                { label: lang === 'bn' ? 'ব্র্যান্ড ও DGDA জানানো হয়েছে' : 'Brand and DGDA notified', meta: dateShort(new Date(), lang) },
              ]}
            />
          </div>
        </VerdictCard>
      </Screen>
    )
  }

  if (v === VERDICT.BANNED || v === VERDICT.RECALLED) {
    const isBan = v === VERDICT.BANNED
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={isBan ? t('vBanned') : t('vRecalled')}
          facts={
            isBan
              ? [
                  { label: lang === 'bn' ? 'কর্তৃপক্ষ' : 'Authority', value: result.ban?.authority },
                  { label: lang === 'bn' ? 'তারিখ' : 'Date', value: result.ban?.date },
                  ...(result.ban?.mercury != null ? [{ label: 'Mercury', value: `${result.ban.mercury} ppm`, tone: 'var(--danger)' }] : []),
                ]
              : [
                  { label: t('batch'), value: result.recall?.batchId, mono: true },
                  { label: lang === 'bn' ? 'কারণ' : 'Reason', value: result.recall?.reason },
                  { label: lang === 'bn' ? 'তারিখ' : 'Date', value: result.recall?.date },
                ]
          }
          actions={
            <button className="btn btn-danger w-full" onClick={() => (onReport ? onReport() : setFlow(null))}>
              <span className={lang === 'bn' ? 'font-bn' : ''}>{t('reportHarm')}</span>
            </button>
          }
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['এখনই ব্যবহার বন্ধ করুন।', 'ত্বকে সমস্যা হলে ডাক্তার দেখান।', 'এখান থেকে ক্ষতির রিপোর্ট করুন, এতে নজরদারি বাড়ে।']
              : ['Stop using it now.', 'See a doctor if your skin has reacted.', 'Report the harm from here, which is what makes the next ban possible.'],
          }}
        />
      </Screen>
    )
  }

  if (v === VERDICT.EARLY) {
    return (
      <Screen onBack={() => setFlow(null)}>
        <VerdictCard
          verdict={v}
          headline={t('vEarly')}
          body={t('vEarlyBody')}
          facts={common}
          steps={{
            title: t('whatToDo'),
            items: lang === 'bn'
              ? ['দোকানে জিজ্ঞাসা করুন পণ্যটি কোথা থেকে এসেছে।', 'রসিদ চেয়ে নিন।', 'যাচাইকৃত দোকান থেকে কিনুন।']
              : ['Ask the shop where this unit came from.', 'Ask for a receipt.', 'Buy from a verified shop instead.'],
          }}
        />
      </Screen>
    )
  }

  return (
    <Screen onBack={() => setFlow(null)}>
      <VerdictCard
        verdict={VERDICT.UNKNOWN}
        headline={t('vCannot')}
        body={t('vCannotBody')}
        facts={[
          { label: lang === 'bn' ? 'যা নিশ্চিত হয়েছে' : 'What we could confirm', value: result.code ? (lang === 'bn' ? 'সিরিয়াল আছে' : 'The serial exists') : (lang === 'bn' ? 'কিছুই না' : 'Nothing') },
          { label: lang === 'bn' ? 'যা হয়নি' : 'What we could not', value: lang === 'bn' ? 'গোপন কোড মেলেনি' : 'The secret did not match' },
        ]}
        steps={{
          title: t('whatToDo'),
          items: lang === 'bn'
            ? ['কোডটি আবার ভালো করে দেখে লিখুন।', 'ফয়েল পুরোপুরি ঘষুন।', 'ছবি তুলে যাচাই করে দেখুন।']
            : ['Read the code again and retype it.', 'Scratch the foil off completely.', 'Try the photo check instead.'],
        }}
      />
    </Screen>
  )
}
