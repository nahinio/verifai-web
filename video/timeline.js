/**
 * VerifAi pitch video: the cue sheet.
 *
 * Every time below was measured off assets/audio.mp3 with ffmpeg silence
 * detection, not copied from the written script. The script's own timestamps
 * drift from the recording by up to four seconds, and the recording is
 * 163.87s where the script says 168s, so the recording wins.
 *
 *   ffmpeg -i assets/audio.mp3 -af silencedetect=noise=-30dB:d=0.35 -f null -
 *
 * `beats` are the sentence boundaries inside a scene, used to stagger what
 * appears so the picture lands on the word.
 */

export const DURATION = 163.87

/** The three voice changes the brief asks to mark, at their measured times. */
export const SPEAKER_CHANGES = [26.2, 119.16, 140.35]

export const SCENES = [
  {
    id: 'hook',
    act: 1,
    start: 0,
    end: 7.4,
    beats: [0, 2.53, 5.88],
    caption: 'But is it real?',
    line: 'You buy a cream from a real shop. Brand logo, BSTI seal. But is it real?',
  },
  {
    id: 'stat',
    act: 1,
    start: 7.4,
    end: 14.2,
    beats: [7.55, 12.14],
    caption: 'Half the samples failed',
    line: 'A recent BSTI check found half the imported cosmetic samples fake, unapproved or substandard.',
  },
  {
    id: 'blindspot',
    act: 1,
    start: 14.2,
    end: 18.0,
    beats: [14.35],
    caption: 'Nobody can see where',
    line: 'Fakes slip into the supply chain, and nobody can see where.',
  },
  {
    id: 'team',
    act: 1,
    start: 18.0,
    end: 26.2,
    beats: [18.07, 20.16, 22.81],
    caption: 'Team Peak Unemployment',
    line: "We're Team Peak Unemployment. VerifAi helps people check what they buy, and helps brands and regulators stop what shouldn't be sold.",
  },

  {
    id: 'chain',
    act: 2,
    start: 26.2,
    end: 48.2,
    beats: [26.39, 30.35, 36.12, 37.86, 40.96, 42.7, 46.38, 47.27],
    caption: 'One code, one claim',
    line: 'Every pack gets a unique QR and a hidden scratch code. The distributor scans it in, the shop scans it on arrival, and the buyer scratches to claim. First claim wins. A photocopied label is caught on its next scan, Already claimed in Sylhet, and DGDA sees the exact district and shop.',
  },
  {
    id: 'vision',
    act: 2,
    start: 48.2,
    end: 61.4,
    beats: [48.39, 53.0, 59.95],
    caption: 'No code? Just show it',
    line: 'No code? Just show it. Our multimodal vision AI recognises the product from a photo, reads Bangla and English labels, and matches it to the DGDA registry and BSTI ban list in seconds.',
  },
  {
    id: 'voice',
    act: 2,
    start: 61.4,
    end: 72.1,
    beats: [61.5, 65.0, 69.1, 70.58],
    caption: 'Or just talk to it',
    line: 'Or just talk to it. Our Bangla voice AI agent listens, asks the right follow-up questions, and turns your complaint into a structured harm report. No typing needed.',
  },
  {
    id: 'rag',
    act: 2,
    start: 72.1,
    end: 80.9,
    beats: [72.18, 76.0],
    caption: 'Answers with a source',
    line: 'Ask anything, like Is this cream banned?, and our RAG engine answers from official BSTI and DGDA notices, with the source. Never a guess.',
  },
  {
    id: 'intel',
    act: 2,
    start: 80.9,
    end: 89.4,
    beats: [81.08, 85.2],
    caption: 'Clone hotspots, ranked',
    line: 'Behind the scenes, anomaly detection maps clone hotspots, and AI risk scoring tells DGDA which shops to inspect first.',
  },
  {
    id: 'moat',
    act: 2,
    start: 89.4,
    end: 99.0,
    beats: [89.49, 92.51],
    caption: 'Nothing else does this',
    line: 'No hologram or SMS code can do this: track every pack, catch every copy, and answer in Bangla, by scan, photo or voice.',
  },
  {
    id: 'stakeholders',
    act: 2,
    start: 99.0,
    end: 119.16,
    beats: [99.11, 101.2, 103.38, 105.38, 107.76, 109.76, 115.88],
    caption: 'Everyone gains',
    line: "Brands see where clones appear. Importers prove a legal channel. Distributors prove they're clean. Shops earn a Verified badge. Marketplaces flag fakes. Buyers get free answers. And DGDA gets its first live map of fakes and harm.",
  },

  {
    id: 'sdg3',
    act: 3,
    start: 119.16,
    end: 127.45,
    beats: [119.31, 121.35],
    caption: 'SDG 3.9',
    line: 'VerifAi is built for three UN targets. SDG 3.9: fewer people harmed by fake and toxic cosmetics, with every copied code caught by its second sale.',
  },
  {
    id: 'sdg12',
    act: 3,
    start: 127.45,
    end: 133.2,
    beats: [127.63, 129.74],
    caption: 'SDG 12.4',
    line: 'SDG 12.4: mercury products pulled from shelves within an hour of a ban.',
  },
  {
    id: 'sdg16',
    act: 3,
    start: 133.2,
    end: 140.35,
    beats: [133.32, 136.11],
    caption: 'SDG 16.6',
    line: 'And SDG 16.6: every ban, recall and alert on a record no one can alter.',
  },

  {
    id: 'cost',
    act: 4,
    start: 140.35,
    end: 144.3,
    beats: [140.48],
    caption: '85 paisa a label',
    line: 'Each label costs us 85 paisa to print and verify.',
  },
  {
    id: 'price',
    act: 4,
    start: 144.3,
    end: 148.8,
    beats: [144.4, 146.91],
    caption: 'Brands pay, everyone else free',
    line: 'Brands pay one taka eighty per label; everyone else uses it free.',
  },
  {
    id: 'beachhead',
    act: 4,
    start: 148.8,
    end: 152.15,
    beats: [148.91],
    caption: 'Start in Dhaka',
    line: 'We start with skincare importers and their shops in Dhaka.',
  },
  {
    id: 'scale',
    act: 4,
    start: 152.15,
    end: 158.0,
    beats: [152.25, 156.24, 158.0],
    caption: 'Built for the world',
    line: 'Then nationwide, across South Asia, and on to Africa. Starting in Bangladesh. Built for the world.',
  },
  {
    id: 'sign',
    act: 4,
    start: 158.0,
    end: 163.87,
    beats: [158.12, 159.67, 161.11],
    caption: '',
    line: 'VerifAi. Product trust, verified in seconds.',
  },
]
