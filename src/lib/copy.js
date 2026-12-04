// Bilingual strings. Consumer surfaces are written in Bangla first, as PRODUCT.md
// records, so the Bangla is the source and the English is the second reading.

export const STRINGS = {
  // chrome
  demoBanner: { bn: 'ডেমো · কৃত্রিম তথ্য', en: 'Demo, synthetic data' },
  switchRole: { bn: 'ভূমিকা বদল', en: 'Switch role' },
  resetDemo: { bn: 'ডেমো রিসেট', en: 'Reset demo data' },
  viewing: { bn: 'আপনি দেখছেন', en: "You're viewing" },
  demoCodes: { bn: 'ডেমো কোড', en: 'Demo codes' },
  openPortal: { bn: 'পোর্টাল খুলুন', en: 'Open portal' },
  back: { bn: 'ফিরে যান', en: 'Back' },
  close: { bn: 'বন্ধ করুন', en: 'Close' },
  cancel: { bn: 'বাতিল', en: 'Cancel' },
  done: { bn: 'সম্পন্ন', en: 'Done' },
  copied: { bn: 'কপি হয়েছে', en: 'Copied' },

  // buyer tabs
  tabHome: { bn: 'হোম', en: 'Home' },
  tabScan: { bn: 'স্ক্যান', en: 'Scan' },
  tabPhoto: { bn: 'ছবি', en: 'Photo' },
  tabReport: { bn: 'রিপোর্ট', en: 'Report' },
  tabHistory: { bn: 'ইতিহাস', en: 'History' },

  // buyer home
  checkProduct: { bn: 'পণ্য যাচাই করুন', en: 'Check a product' },
  greeting: { bn: 'আসসালামু আলাইকুম', en: 'Welcome' },
  scanQr: { bn: 'QR স্ক্যান', en: 'Scan QR' },
  takePhoto: { bn: 'ছবি তুলুন', en: 'Take a photo' },
  smsCheck: { bn: 'SMS', en: 'SMS' },
  bannedThisMonth: { bn: 'এ মাসে নিষিদ্ধ', en: 'Banned this month' },
  nearbyShops: { bn: 'কাছের যাচাইকৃত দোকান', en: 'Verified shops nearby' },
  verifiedShops: { bn: 'যাচাইকৃত দোকান', en: 'Verified shops' },

  // scan
  holdInFrame: { bn: 'QR কোডটি ফ্রেমে রাখুন', en: 'Hold the QR code in the frame' },
  useDemoCode: { bn: 'ডেমো কোড ব্যবহার করুন', en: 'Use a demo code' },
  enterSerial: { bn: 'সিরিয়াল নম্বর লিখুন', en: 'Enter the serial number' },
  serial: { bn: 'সিরিয়াল', en: 'Serial' },
  secret: { bn: 'গোপন কোড', en: 'Secret code' },
  scanning: { bn: 'পড়া হচ্ছে', en: 'Reading' },

  // product info
  registeredProduct: { bn: 'এটি নিবন্ধিত পণ্য। আসল কিনা জানতে কোডটি ঘষুন।', en: 'This product is registered. Scratch the code to find out if it is genuine.' },
  scratchAndClaim: { bn: 'ঘষে দাবি করুন', en: 'Scratch and claim' },
  scratchToReveal: { bn: 'লুকানো কোডটি ঘষে বের করুন', en: 'Scratch to reveal the hidden code' },
  claim: { bn: 'দাবি করুন', en: 'Claim' },
  brand: { bn: 'ব্র্যান্ড', en: 'Brand' },
  importer: { bn: 'আমদানিকারক', en: 'Importer' },
  dgdaReg: { bn: 'DGDA নিবন্ধন', en: 'DGDA registration' },
  batch: { bn: 'ব্যাচ', en: 'Batch' },
  expiry: { bn: 'মেয়াদ', en: 'Expiry' },
  price: { bn: 'দাম', en: 'Price' },
  status: { bn: 'অবস্থা', en: 'Status' },

  // verdicts
  vVerified: { bn: 'যাচাই সম্পন্ন, আপনিই প্রথম দাবিদার', en: 'Verified, first claim' },
  vVerifiedBody: { bn: 'এই কোড আগে কেউ দাবি করেনি। পণ্যটি আসল।', en: 'Nobody claimed this code before you. The product is genuine.' },
  vClaimed: { bn: 'এই কোড আগেই দাবি করা হয়েছে', en: 'This code was already claimed' },
  vClaimedBody: { bn: 'একটি পণ্য নকল। দোকানে ফেরত দিন।', en: 'One of the two products is a copy. Return it to the shop.' },
  vBanned: { bn: 'নিষিদ্ধ পণ্য। ব্যবহার করবেন না।', en: 'Banned product. Do not use it.' },
  vRecalled: { bn: 'এই ব্যাচ ফেরত নেওয়া হয়েছে। ব্যবহার করবেন না।', en: 'This batch has been recalled. Do not use it.' },
  vEarly: { bn: 'দোকানে পৌঁছানোর আগেই দাবি করা হয়েছে', en: 'Claimed before it reached a shop' },
  vEarlyBody: { bn: 'কোনো দোকান এই পণ্য গ্রহণ করেনি। এটি সরবরাহ শৃঙ্খলের বাইরে থেকে এসেছে।', en: 'No shop ever received this unit. It came from outside the supply chain.' },
  vCannot: { bn: 'যাচাই করা যায়নি', en: 'Cannot verify' },
  vCannotBody: { bn: 'কোড মেলেনি। নিচের ধাপগুলো দেখুন।', en: 'The code did not match. Try the steps below.' },

  saveToHistory: { bn: 'ইতিহাসে রাখুন', en: 'Save to history' },
  returnToShop: { bn: 'দোকানে ফেরত দিন', en: 'Return to the shop' },
  reportShop: { bn: 'এই দোকানের বিরুদ্ধে রিপোর্ট', en: 'Report this shop' },
  reportHarm: { bn: 'ক্ষতির রিপোর্ট করুন', en: 'Report harm' },
  doNotUse: { bn: 'ব্যবহার করবেন না', en: 'Do not use' },
  whatToDo: { bn: 'এখন কী করবেন', en: 'What to do now' },
  firstClaimedAt: { bn: 'প্রথম দাবি', en: 'First claimed' },
  yourClaim: { bn: 'আপনার দাবি', en: 'Your claim' },

  // photo check
  photoFront: { bn: 'পণ্যের সামনের দিকের ছবি তুলুন', en: 'Photograph the front of the product' },
  trySample: { bn: 'নমুনা ছবি দেখুন', en: 'Try a sample photo' },
  identifying: { bn: 'পণ্য চেনা হচ্ছে', en: 'Identifying the product' },
  readingLabel: { bn: 'লেবেল পড়া হচ্ছে', en: 'Reading the label' },
  checkingRegistry: { bn: 'নিবন্ধন খাতা দেখা হচ্ছে', en: 'Checking the registry' },
  matched: { bn: 'মিলেছে', en: 'Matched' },
  confidence: { bn: 'নিশ্চয়তা', en: 'Confidence' },
  fieldsFound: { bn: 'লেবেলে যা পাওয়া গেল', en: 'Found on the label' },
  registeredOnly: { bn: 'নিবন্ধিত পণ্য। ছবি দেখে আসল নিশ্চিত করা যায় না।', en: 'A registered product. A photo cannot confirm it is genuine.' },
  photoCannot: { bn: 'ছবি থেকে পণ্য চেনা যায়নি। আবার তুলুন।', en: 'The photo could not be read. Try again.' },

  // sms
  smsTitle: { bn: 'SMS দিয়ে যাচাই', en: 'Check by SMS' },
  smsHint: { bn: 'VFA <সিরিয়াল> <কোড> লিখে পাঠান', en: 'Send VFA <serial> <code>' },
  smsTo: { bn: 'VerifAi 16XXX', en: 'VerifAi 16XXX' },
  smsSend: { bn: 'পাঠান', en: 'Send' },

  // harm report
  tellUs: { bn: 'কী সমস্যা হয়েছে বলুন', en: 'Tell us what happened' },
  holdToRecord: { bn: 'ধরে রেখে বলুন', en: 'Hold to record' },
  orType: { bn: 'অথবা লিখুন', en: 'Or type it instead' },
  whichProduct: { bn: 'কোন পণ্য', en: 'Which product' },
  whichDistrict: { bn: 'কোন জেলা', en: 'Which district' },
  seeUnderstood: { bn: 'আমরা যা বুঝেছি দেখুন', en: 'See what we understood' },
  submitReport: { bn: 'রিপোর্ট পাঠান', en: 'Send the report' },
  reportFiled: { bn: 'আপনার রিপোর্ট নম্বর', en: 'Your report number is' },
  stopUsing: { bn: 'ব্যবহার বন্ধ করুন ও ডাক্তার দেখান।', en: 'Stop using it and see a doctor.' },
  symptoms: { bn: 'লক্ষণ', en: 'Symptoms' },
  duration: { bn: 'কত দিন ধরে', en: 'For how long' },
  boughtAt: { bn: 'কোথা থেকে কিনেছেন', en: 'Where you bought it' },

  // history
  myChecks: { bn: 'আমার যাচাই', en: 'My checks' },
  noChecks: { bn: 'এখনো কিছু যাচাই করেননি।', en: 'Nothing checked yet.' },

  // shop
  shopTabs: { bn: ['হোম', 'গ্রহণ', 'স্টক', 'সতর্কতা', 'প্রোফাইল'], en: ['Home', 'Receive', 'Stock', 'Alerts', 'Profile'] },
  verifiedSeller: { bn: 'যাচাইকৃত বিক্রেতা', en: 'Verified seller' },
  receiveStock: { bn: 'পণ্য গ্রহণ', en: 'Receive stock' },
  confirmReceipt: { bn: 'গ্রহণ নিশ্চিত করুন', en: 'Confirm receipt' },
  receiptConfirmed: { bn: 'পণ্য গ্রহণ নিশ্চিত হয়েছে', en: 'Receipt confirmed' },
  codesActive: { bn: 'টি কোড সক্রিয়', en: 'codes are now active' },
  counterMode: { bn: 'কাউন্টার মোড', en: 'Counter mode' },
  verifyForCustomer: { bn: 'গ্রাহকের পণ্য যাচাই করুন', en: "Verify a customer's product" },
  helpBuyer: { bn: 'গ্রাহককে যাচাইয়ে সাহায্য করুন', en: 'Help a buyer verify' },
  expiringSoon: { bn: 'মেয়াদ শেষ হচ্ছে', en: 'Expiring soon' },
  removeFromShelf: { bn: 'রিকল: শেলফ থেকে সরান', en: 'Recall: remove from the shelf' },
  keepBadge: { bn: 'ব্যাজ রাখতে: সব পণ্য স্ক্যান করুন', en: 'To keep the badge, scan every product in' },

  // distributor
  distTabs: { bn: ['হোম', 'গ্রহণ', 'প্রেরণ', 'স্টক', 'চালান'], en: ['Home', 'Scan in', 'Scan out', 'Stock', 'Shipments'] },
  scanIn: { bn: 'কার্টন গ্রহণ', en: 'Scan in' },
  scanOut: { bn: 'কার্টন প্রেরণ', en: 'Scan out' },
  matchedNote: { bn: 'চালান মিলেছে', en: 'Matched the dispatch note' },
  mismatchNote: { bn: 'চালানে গরমিল', en: 'Does not match the dispatch note' },
  pickShop: { bn: 'দোকান নির্বাচন করুন', en: 'Pick a shop' },
  sentTo: { bn: 'পাঠানো হয়েছে', en: 'Sent to' },
  deliveryNote: { bn: 'ডেলিভারি নোট', en: 'Delivery note' },
  cartonsIn: { bn: 'আজ গৃহীত', en: 'Cartons in today' },
  cartonsOut: { bn: 'আজ প্রেরিত', en: 'Cartons out today' },
  pending: { bn: 'অপেক্ষমাণ', en: 'Pending' },

  // status words
  sRegistered: { bn: 'নিবন্ধিত', en: 'Registered' },
  sBanned: { bn: 'নিষিদ্ধ', en: 'Banned' },
  sRecalled: { bn: 'রিকল', en: 'Recalled' },
  sActive: { bn: 'সক্রিয়', en: 'Active' },
  sInactive: { bn: 'নিষ্ক্রিয়', en: 'Inactive' },
  sClaimed: { bn: 'দাবিকৃত', en: 'Claimed' },
  sExpiring: { bn: 'মেয়াদ ঘনিয়ে', en: 'Expiring' },
  sExpired: { bn: 'মেয়াদোত্তীর্ণ', en: 'Expired' },
  sVerified: { bn: 'যাচাইকৃত', en: 'Verified' },
  sPending: { bn: 'অপেক্ষমাণ', en: 'Pending' },
  sFlagged: { bn: 'চিহ্নিত', en: 'Flagged' },
}

export function makeT(lang) {
  return function t(key, fallback) {
    const entry = STRINGS[key]
    if (!entry) return fallback ?? key
    return entry[lang] ?? entry.en ?? fallback ?? key
  }
}
