# Placeholder imagery

Written for: whoever replaces the drawn placeholders with real photography.

Every product image in this build is **drawn, not photographed**. They are SVG
line illustrations produced by [`src/components/ProductShot.jsx`](../src/components/ProductShot.jsx),
in the same hand as the rest of the interface: a 1.5px stroke, hatched tone, a
flat dyed field, and a white label panel where a real pack carries its
registration number. Nothing here is a stock photo, a grey box or a gradient
standing in for one.

That was deliberate. A drawn placeholder is honest about being a placeholder,
survives the dark and light grounds the interface uses, costs nothing to load,
and does not quietly imply a product photograph exists when it does not.

## How to swap one in

`ProductShot` takes a `kind` that maps to a container silhouette. To replace a
drawing with a photograph, add an `src` branch to that component and pass a
file path from `seed.json`, where every product already carries an `image` key.

```jsx
// src/components/ProductShot.jsx
export default function ProductShot({ kind, src, size = 120, label, ...rest }) {
  if (src) {
    return (
      <img
        src={src}
        alt={label || ''}
        width={size}
        height={size}
        loading="lazy"
        style={{ objectFit: 'contain', display: 'block' }}
      />
    )
  }
  // ...existing drawn fallback
}
```

Then put the files in `public/products/` and point `seed.json` at them:

```json
{ "id": "P01", "name": "Hanbit Rice Water Toner 150ml", "image": "/products/p01-toner.png" }
```

Keep the drawn fallback. It is what renders while an image loads, when a file
is missing, and for any product nobody has photographed yet.

## Shared specification

Everything below assumes the same frame, so swapped images stay consistent:

| Property | Value |
| --- | --- |
| Format | PNG with a transparent background, or WebP |
| Size | 800 x 800, square, product centred |
| Margin | 8% clear on every side |
| Background | Transparent. Never a white box, which shows as a hard square on the cotton ground |
| Lighting | One soft key from the upper left, a weak fill on the right, no hard specular hotspot |
| Shadow | A faint contact shadow directly under the product only. No drop shadow, no reflection |
| Angle | Straight-on, label facing the camera, vertical axis true |
| Colour | Neutral white balance. Do not warm it to match the interface, the interface handles that |
| Weight | Under 120 KB each after compression |

A single consistent note to append to every generation prompt:

> Centred product shot on a fully transparent background, straight-on front
> view, soft directional key light from the upper left, faint contact shadow
> beneath only, neutral white balance, no text overlays, no props, no hands, no
> background scenery, 800 x 800 square.

## The images to produce

### Registered products (8)

These are fictional brands. Nothing here should resemble a real company's
packaging, and the invented names on the labels should stay as they are.

| Key | Product | Prompt | The idea |
| --- | --- | --- | --- |
| `toner` | Hanbit Rice Water Toner 150ml | A tall slim frosted-glass toner bottle with a matte white screw cap, minimal Korean skincare styling, a plain white label with small clean sans-serif type reading "Hanbit" | Premium Korean import. It should look like the ৳1,450 price is believable, because this is the product worth counterfeiting |
| `cream-jar` | Hanbit Snail Repair Cream 50g | A squat round glass cosmetic jar with a heavy white lid, pearlescent cream visible through the glass, a narrow white label band | The jar format reads as a higher-value night product, and it is the one in the clone-alert story |
| `sunscreen` | Kumo Sakura UV Milk SPF50 60ml | A slim white plastic sunscreen tube with a flip cap and a pale pink band, Japanese minimal styling, small SPF50 mark | Japanese import. Its band colour is the only pink in the product set, which helps it read in a crowded stock list |
| `moisturiser` | Aurora Ceramide Moisturiser 50ml | A wide shallow white ceramic-look jar with a brushed silver lid, clinical European dermatology styling, plain type | The EU import. It should look clinical rather than pretty, because its buyer is choosing on ingredients |
| `facewash` | Nirmol Turmeric Face Wash 100ml | A soft-squeeze plastic tube with a warm turmeric-yellow band and a white flip cap, local Bangladeshi natural-products styling | Local D2C at ৳420. It should look affordable and warm, not imported and cool |
| `gel` | Nirmol Aloe Night Gel 50g | A small frosted jar with a pale green screw lid, translucent gel visible, simple local-brand label | This is the recalled batch. It must look entirely ordinary, because that is the point of a recall: nothing visible is wrong |
| `cream-tube` | Shuvra Glow Cream 30g | A small aluminium-look squeeze tube with a white cap and a simple printed label, budget local cosmetics styling | Registered but uncoded at ৳260. It should look like the bottom of the legitimate market |
| `soap` | Bonolota Neem Soap 100g | A rectangular bar of herbal soap in a plain paper wrapper with a neem-leaf mark, matte, local herbal styling | The cheapest legitimate item at ৳120, and a reminder the registry is not only about premium goods |

### Banned products (8)

**Read this before producing them.** These are real products named in public
BSTI notices. Do not reproduce their actual packaging, trade dress, or
logotypes, and do not generate anything that could pass for the genuine article.

Produce each as a **generic whitening-cream container of the right format**,
with the product name set in plain type and nothing else. The interface already
strikes a red cross through these and labels them Banned, so the image carries
the format, not the identity.

| Key | Product | Prompt | The idea |
| --- | --- | --- | --- |
| `banned-1` | Chandni Whitening Cream | A small round plastic cosmetic jar with a gold-tone screw lid, generic unbranded whitening-cream format, plain label with no logo | 120.39 ppm mercury, the worst reading on the list |
| `banned-2` | New Face Beauty Cream | A small white plastic jar with a pink lid, generic whitening-cream format, plain label | 44.72 ppm |
| `banned-3` | Noor Whitening Cream | A small cylindrical jar with a pearl-white lid, generic format, plain label | 82.76 ppm, and the sample used in demo story B |
| `banned-4` | Dew Beauty Cream | A small squat jar with a pale blue lid, generic format, plain label | 123.37 ppm, the highest on the list |
| `banned-5` | Gauri Beauty Cream | A small jar with a red lid, generic whitening-cream format, plain label | 56.93 ppm |
| `banned-6` | Navia Beauty Cream | A small jar with a lavender lid, generic format, plain label | 59.82 ppm |
| `banned-7` | Golden Pearl Beauty Cream | A small flat compact-style tub with a gold lid, generic format, plain label | Banned July 2022, mercury not published |
| `banned-8` | Faiza Cream | A small round tub with a cream-coloured lid, generic format, plain label | Banned July 2022, mercury not published |

### Watchlist (1)

| Key | Product | Prompt | The idea |
| --- | --- | --- | --- |
| `glowmax` | Glowmax Pearl Night Cream | A small pearlescent white jar with a silver lid and a plain invented label reading "Glowmax", generic night-cream format | Fictional, and the hinge of demo story C. It starts the demo unbanned and legitimate-looking, and DGDA bans it live. It must look harmless at first sight |

## Images the build does not use, and why

Three things a jury might expect are deliberately absent:

- **Photographs of people.** No buyer, shopkeeper or inspector appears
  anywhere. A product that collects anonymous harm reports should not open with
  stock photographs of strangers' faces, and a face in an interface about
  counterfeit cosmetics invites exactly the wrong reading.
- **A photographic hero image.** The landing page leads with the live weave,
  which is the mechanism itself. A photograph there would be decoration in
  front of the thing worth looking at.
- **A real map tile layer.** The district map is drawn from the district
  figures rather than a tile service, so it works offline, carries no
  attribution burden, and never implies a precision the synthetic data does not
  have.

If you add photography later, those three absences are the ones to reconsider
first, and in that order.
