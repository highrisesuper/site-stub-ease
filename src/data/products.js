// All copy, specs, SKUs, pricing, and figures below are sourced directly
// from stubease.com (homepage, how-it-works, products, safety, about,
// contact); SKU pricing (MSRP) and stock live in src/data/inventory.js, from
// CSUE Master Pricing 2026 and the 2026 Price List. Nothing invented.

export const submittals = [
  {
    title: 'Stub-EASE® Pocket Former Submittal',
    description:
      'Submittal for the original Stub-EASE® pocket former for slab-on-grade and large pours: trade sizes 1/2" to 1-1/2", dimensions for all sizes, dimensioned drawings, bill of materials, resin, colorant and foam data, and certification block.',
    url: '/documents/CSUE_StubEASE_Submittal_RevE.pdf',
  },
  {
    title: 'Stub-EASE II™ Installation Guide',
    description: 'Installation sequence, pour procedure, power-trowel compatibility, and extraction instructions.',
    url: '/documents/CSUE_StubEASE_Install_Guide_RevD.pdf',
  },
  {
    title: 'Stand-EASE™ Submittal',
    description:
      'Submittal package for the stamped galvanized steel support stand. Includes product photos, materials, and height specifications (SE8 and SE12).',
    url: '/documents/CSUE_StandEASE_Submittal_RevD.pdf',
  },
  {
    title: 'Bend-EASE™ Submittal',
    description:
      'Submittal package for the transition elbow. Includes product photos, UL File E503889 certification and NEC 300.15(F) / 300.17(F) reference language, and material notes.',
    url: '/documents/CSUE_BendEASE_Submittal_RevD.pdf',
  },
  {
    title: 'Bend-EASE™ Raceway Compatibility',
    description:
      'Single-page field handout covering metallic (EMT/RMC) and PVC raceway compatibility. Printable for submittals.',
    url: '/documents/CSUE_BendEASE_Raceway_Compatibility_RevC.pdf',
  },
  {
    title: 'Safety Positioning Sheet',
    description: 'Safety case for Stub-EASE II™ on active working walking surfaces. Formatted for safety managers and GCs.',
    url: '/documents/CSUE_StubEASE_Safety_Positioning_RevD.pdf',
  },
]

export const products = [
  {
    slug: 'stub-ease-ii-system',
    status: 'core',
    statusLabel: 'Core System',
    name: 'Stub-EASE II™',
    tagline: 'The complete conduit protection system.',
    image: '/images/products/system-assembled-kit-photo.png',
    gallery: [
      '/images/products/system-assembled-kit-photo.png',
      '/images/products/system-assembled-complete-trim.jpg',
      '/images/products/cap-collar-section-cut-trim.jpg',
    ],
    description:
      'The complete conduit protection system — Stand-EASE™ galvanized support, Bend-EASE™ elbow, and Stub-EASE II™ cap, assembled and ready for install. Every kit ships from the manufacturer with the cap already threaded onto the elbow. Every trade size, every height. Bend-EASE™ elbow UL certified for the United States and Canada (C-UL-US) under UL File E503889.',
    specs: [
      { label: 'Trade sizes', value: '3/4" and 1"' },
      { label: 'Heights', value: '8" and 12" above slab' },
      { label: 'Pack sizes', value: 'Packs of 10 or 25' },
      { label: 'Code reference', value: 'NEC 300.15(F) / 300.17(F)' },
    ],
    pricingNote:
      'Kit price is calculated live from current MSRP based on the trade size, height, and pack size you select — sold by the box (10 or 25 kits per box). Distributor and purchase-order pricing is available for project quantities; contact Stub-EASE® directly for volume pricing.',
    filters: { tradeSize: ['3/4', '1'], height: ['8', '12'], pack: ['10', '25'] },
    cta: 'Add to Cart',
    ctaLink: '/products',
    purchasable: true,
  },
  {
    slug: 'seii-cap',
    status: 'component',
    statusLabel: 'Included in Kit Only',
    name: 'Stub-EASE II™ Convex Cap',
    tagline: 'A Convex Cap with a depressed guide strip and four spring-back antennas.',
    image: '/images/products/seii-cap-photo.png',
    gallery: [
      '/images/products/seii-cap-photo.png',
      '/images/products/cap-cad-section-copper-trim.jpg',
      '/images/products/cap-cad-section-silver-trim.jpg',
    ],
    description:
      'A Convex Cap with a depressed guide strip to position the extraction spade bit and four antennas that project off the top surface. Flexes flat under a power-trowel blade, self-rights in two seconds. Spade bit seats in the guide strip, impact driver reverses, cap threads counterclockwise out of the PVC elbow. Ships pre-assembled in every Stub-EASE II™ kit — not currently sold as a standalone item.',
    specs: [
      { label: 'SKUs', value: 'CAP-34 (3/4") · CAP-1 (1")' },
      { label: 'Material', value: 'Aixing TPR, Shore A 45 — flexible, non-sparking, non-conductive' },
      { label: 'Color', value: 'Pantone 021C orange — for high visibility on the job site' },
      { label: 'Features', value: 'Four spring-back antennas · depressed guide strip aligns spade bit for extraction' },
      { label: 'Threading', value: 'Threads into Bend-EASE™ elbow receiver' },
    ],
    cta: 'Contact for Pricing',
    ctaLink: 'mailto:info@stubease.com?subject=Stub-EASE%20II%E2%84%A2%20Cap%20Inquiry',
    purchasable: false,
  },
  {
    slug: 'bend-ease',
    status: 'component',
    statusLabel: 'Included in Kit Only',
    name: 'Bend-EASE™ Elbow',
    tagline: 'Transitions horizontal conduit run to vertical Stub-Up.',
    image: '/images/products/bend-ease-flat-main.png',
    gallery: ['/images/products/bend-ease-flat-main.png'],
    description:
      'Bend-EASE™ short-radius PVC elbow, tied to the Stand-EASE™ at the collar flange. Transitions the horizontal conduit run to a vertical Stub-Up, with the Convex Cap factory-installed. UL certified for the United States and Canada (C-UL-US) under UL File E503889 (UL 651 / UL 514B; CSA C22.2 No. 18.3 / No. 85). Ships pre-assembled in every Stub-EASE II™ kit — not currently stocked as a standalone loose-stock item.',
    specs: [
      { label: 'SKUs', value: 'BEPVC-34 (3/4") · BEPVC-100 (1")' },
      { label: 'Material', value: 'Schedule 40 PVC, short-radius' },
      { label: 'Certification', value: 'C-UL-US Certified — UL File E503889 (UL 651 / UL 514B; CSA C22.2 No. 18.3 / No. 85)' },
      { label: 'Code reference', value: 'Compatible with metallic (EMT/RMC) and PVC raceways. Meets NEC 300.15(F) / 300.17(F)' },
    ],
    cta: 'Contact for Pricing',
    ctaLink: 'mailto:info@stubease.com?subject=Bend-EASE%E2%84%A2%20Elbow%20Inquiry',
    purchasable: false,
  },
  {
    slug: 'stand-ease',
    status: 'component',
    statusLabel: 'Included in Kit Only',
    name: 'Stand-EASE™ Support',
    tagline: 'Holds the cap at exact finished-slab height through the pour cycle.',
    image: '/images/products/stand-ease-upright-new.png',
    gallery: [
      '/images/products/stand-ease-upright-new.png',
      '/images/products/stand-ease-base-new.png',
      '/images/products/stand-ease-foot-new.png',
      '/images/products/stand-ease-channel.png',
    ],
    description:
      'DC51D+Z80 hot-dip galvanized steel, 0.062" thick. Holds the Bend-EASE™ elbow in its first (top) detent, fastens to the deck in three locations, and holds the Stub-EASE II™ cap at finished-slab height. Cut from the top down for elevations between the 8" and 12" kits. Ships pre-assembled in every Stub-EASE II™ kit — not currently sold as a standalone item.',
    specs: [
      { label: 'SKUs', value: 'SES-34 (3/4") · SES-1 (1")' },
      { label: 'Heights', value: 'SE8 (8" / 203mm) · SE12 (12" / 305mm)' },
      { label: 'Material', value: 'DC51D+Z80 hot-dip galvanized steel, 0.062" thick' },
      { label: 'Engagement', value: 'Detent holes (elbow in the first, top detent) · tied at the collar flange · built-in back leg for stability' },
      { label: 'Finish', value: 'Galvanized, size-stamped feet (3/4" and 1")' },
    ],
    cta: 'Contact for Pricing',
    ctaLink: 'mailto:info@stubease.com?subject=Stand-EASE%E2%84%A2%20Support%20Inquiry',
    purchasable: false,
  },
  {
    slug: 'sog-ease',
    status: 'coming-soon',
    statusLabel: 'In Development',
    name: 'SOG-EASE™',
    tagline: 'Coming soon — set to elevation for slab-on-grade.',
    image: '/images/products/sog-ease-hero.jpg',
    gallery: ['/images/products/sog-ease-hero.jpg', '/images/products/sog-ease-in-grade.jpg'],
    description:
      'A set-to-elevation fitting for slab-on-grade work. The SOG-EASE™ fitting seats in an 18" galvanized steel stake that you drive into the subgrade with an impact driver. Shoot grade on the tab, drive until you are on elevation, and the Stub-EASE II™ convex cap finishes flush with the top of the slab. Built for data centers, warehouses and every large slab-on-grade pour where hundreds of conduit locations have to land at the right height. SOG-EASE™ is not a replacement for the original Stub-EASE® — it adds the ability to set the elevation.',
    specs: [
      { label: 'Application', value: 'Set-to-elevation, slab-on-grade' },
      { label: 'Trade sizes', value: '1/2" · 3/4" · 1" · 1-1/4" · 1-1/2" · 2"' },
      { label: 'Stake', value: '18" galvanized steel, one stake for every trade size' },
      { label: 'Drive', value: '1/4" square drive socket over the stake, for an impact driver' },
      { label: 'Grade check', value: 'Tab flush with finished slab, for your grade rod' },
      { label: 'Elevation marks', value: '1" to 7" below finished slab, every 1/2"' },
      { label: 'Conduit', value: 'Schedule 40 PVC socket' },
      { label: 'Cap', value: 'Stub-EASE II™ Convex Cap' },
    ],
    cta: 'Get Notified',
    ctaLink: '/contact',
    purchasable: false,
  },
  {
    slug: 'stub-down',
    status: 'coming-soon',
    statusLabel: 'Coming Soon',
    name: 'Stub-DOWN™',
    tagline: 'A ceiling-mount solution for overhead conduit stub-down.',
    image: '/images/products/stubdown-001-trim.jpg',
    gallery: [
      '/images/products/stubdown-001-trim.jpg',
      '/images/products/stubdown-002-trim.jpg',
    ],
    description:
      'A ceiling-mount solution for overhead conduit stub-down locations. Protects conduit endpoints dropping from above — same proven cap, inverted application.',
    specs: [
      { label: 'Application', value: 'For overhead / ceiling conduit stub-down runs' },
      { label: 'Compatibility', value: 'Compatible with existing Stub-EASE II™ cap SKUs' },
      { label: 'Code reference', value: 'The Bend-EASE™ elbow meets NEC 300.15(F) (2023 NEC) / 300.17(F) (2026 NEC).' },
      { label: 'Trade sizes', value: '3/4" and 1"' },
    ],
    cta: 'Get Notified',
    ctaLink: '/contact',
    purchasable: false,
  },
  {
    slug: 'stub-ease-original',
    status: 'special-order',
    statusLabel: 'Made to Order',
    name: 'Stub-EASE® Original',
    tagline: 'The first-generation Stub-EASE® pocket former, made to order. From $4.81 MSRP.',
    image: '/images/products/stubease-original-all-sizes.png',
    gallery: ['/images/products/stubease-original-all-sizes.png'],
    description:
      'The first-generation Stub-EASE® — the product that launched CSUE Technologies — is back in production in four trade sizes. Each pocket former is made to order and ships with its foam insert, included in the price. Prices shown are MSRP per unit. A custom quote is required for every order: contact us with your sizes and quantities and we will send your quote. Each quote includes the lead time and any setup charges for your order. Freight is quoted separately at actual cost.',
    specs: [
      { label: 'SE1-050 · 1/2"', value: '$4.81 MSRP each' },
      { label: 'SE1-075 · 3/4"', value: '$5.57 MSRP each' },
      { label: 'SE1-100 · 1"', value: '$6.33 MSRP each' },
      { label: 'SE1-150 · 1-1/2"', value: '$7.42 MSRP each' },
      { label: 'Includes', value: 'Foam insert (included in MSRP)' },
      { label: 'Availability', value: 'Made to order — custom quote required' },
      { label: 'How to order', value: 'Contact us for a custom quote' },
      { label: 'Your quote includes', value: 'Lead time and any setup charges' },
    ],
    cta: 'Email for a Quote',
    ctaLink: 'mailto:info@stubease.com?subject=Quote Request — Stub-EASE® Original',
    purchasable: false,
  },
]

export const metallicTransitionOptions = [
  {
    label: 'Option 1 — Preferred',
    title: 'Single-Piece Transition Coupling',
    body: 'SP Products PVC-to-EMT Transition Coupling — glues directly onto the end of the Bend-EASE™ elbow. Manufactured to meet or exceed UL 651 specifications — the same standard as the Bend-EASE™ elbow.',
    skus: '3/4" → Cat # 75PVC/EMT · 1" → Cat # 100PVC/EMT',
  },
  {
    label: 'Option 2 — Traditional',
    title: 'Two-Piece Method',
    body: 'Glue a standard Schedule 40 PVC Female Adapter onto the Bend-EASE™ elbow, then thread a standard EMT connector into the female threads. Standard parts, widely available.',
    skus: null,
  },
]

// Old links to the retired SEG18 + Riser-EASE™ card open SOG-EASE™.
const SLUG_ALIASES = { 'seg18-riser-ease': 'sog-ease' }
export const getProductBySlug = (slug) => products.find((p) => p.slug === (SLUG_ALIASES[slug] ?? slug))
