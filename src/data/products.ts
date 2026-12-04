const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface Product {
  id: string;
  sku: string;
  index: string;
  name: string;
  subtitle: string;
  category: 'OBJECTS' | 'APPAREL' | 'ACOUSTICS' | 'CONSUMABLES';
  price: number;
  edition: string;
  usefulnessScore: string;
  image: string;
  surface: 'dark' | 'light';
  shortPitch: string;
  editorialDescription: string;
  specs: { label: string; value: string }[];
  warning: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'pure-nothing',
    sku: 'USL-001',
    index: '01',
    name: 'PURE NOTHING™',
    subtitle: 'Hermetically Sealed Emptiness',
    category: 'OBJECTS',
    price: 1250,
    edition: 'LIMITED TO 500 CUBES',
    usefulnessScore: '0.00%',
    image: assetUrl('images/pure-nothing.jpg'),
    surface: 'dark',
    shortPitch:
      'Museum-grade optical borosilicate housing 1,000 cubic centimeters of certified, artisanal nothing.',
    editorialDescription:
      'Harvested at zero elevation during a Tuesday afternoon in Zurich, PURE NOTHING™ undergoes a 14-stage filtration process to remove ambition, utility, and measurable matter. Every cube is laser-signed and guaranteed to occupy space without justifying its existence.',
    specs: [
      { label: 'CONTENTS', value: '0.00 g (Guaranteed Vacuum)' },
      { label: 'ENCLOSURE', value: 'Schott Optical Borosilicate' },
      { label: 'UTILITY INDEX', value: '0.00 / 100' },
      { label: 'MAINTENANCE', value: 'Ignore indefinitely' },
    ],
    warning: 'Do not open. Opening voids the nothingness and introduces ordinary air.',
  },
  {
    id: 'monolith-brick',
    sku: 'USL-002',
    index: '02',
    name: 'THE MONOLITH BRICK',
    subtitle: 'Grade-5 Aerospace Paperweight',
    category: 'OBJECTS',
    price: 890,
    edition: 'NUMBERED SERIES',
    usefulnessScore: '0.00%',
    image: assetUrl('images/monolith-brick.jpg'),
    surface: 'light',
    shortPitch:
      'CNC-milled from a solid billet of Grade-5 titanium. Too heavy to carry, too expensive to build with.',
    editorialDescription:
      'Constructed with tolerances usually reserved for orbital reentry heat shields, THE MONOLITH BRICK performs one task poorly: sitting on a desk you never print paper for. Its acid-anodized micro-groove collects microscopic dust with Swiss precision.',
    specs: [
      { label: 'MATERIAL', value: 'Ti-6Al-4V Aerospace Titanium' },
      { label: 'WEIGHT', value: '4.82 kg of Pure Regret' },
      { label: 'LOAD CAPACITY', value: '1 Sheet of A4 Paper' },
      { label: 'ORIGIN', value: 'Milled in Basel' },
    ],
    warning: 'Not rated for masonry. Dropping may fracture Italian marble floors.',
  },
  {
    id: 'blind-vision',
    sku: 'USL-003',
    index: '03',
    name: 'BLIND VISION 01',
    subtitle: 'Opaque Anti-Distraction Eyewear',
    category: 'APPAREL',
    price: 640,
    edition: 'ARCHIVE DROP',
    usefulnessScore: '0.00%',
    image: assetUrl('images/blind-vision.jpg'),
    surface: 'light',
    shortPitch:
      'Sculpted carbon-fiber frames featuring 100% opaque solid panels where lenses would normally go.',
    editorialDescription:
      'Engineered for visionaries who have seen enough. BLIND VISION 01 blocks 100% of UVA, UVB, blue light, red light, green light, and any awareness of your surroundings. Walk into quarterly reviews with unshakable confidence and zero depth perception.',
    specs: [
      { label: 'TRANSMITTANCE', value: '0.000% VLT' },
      { label: 'FRAME', value: 'Forged Matte Carbon Fiber' },
      { label: 'OPTICS', value: 'None. Completely Solid.' },
      { label: 'SAFETY', value: 'Do not operate anything' },
    ],
    warning: 'Incompatible with stairs, driving, eye contact, and walking.',
  },
  {
    id: 'solo-sock',
    sku: 'USL-004',
    index: '04',
    name: 'SOLO LEFT SOCK',
    subtitle: 'Intentionally Incomplete Cashmere',
    category: 'APPAREL',
    price: 320,
    edition: 'LEFT FOOT ONLY',
    usefulnessScore: '0.00%',
    image: assetUrl('images/solo-sock.jpg'),
    surface: 'light',
    shortPitch:
      'One singular Inner Mongolian cashmere sock, anatomically tailored exclusively for the left foot.',
    editorialDescription:
      'Why pay for symmetry when chaos is inevitable? Our design laboratory eliminated the laundry-loss variable by shipping only one sock from the start. Delivered inside an archival acrylic vitrine so your right foot understands its subordinate status.',
    specs: [
      { label: 'QUANTITY', value: '1 (One) Left Sock' },
      { label: 'YARN', value: '100% 12-Ply Cashmere' },
      { label: 'RIGHT SOCK', value: 'Discontinued' },
      { label: 'CLOSURE', value: 'Museum Acrylic Vitrine' },
    ],
    warning: 'Attempting to wear on the right foot violates warranty terms.',
  },
  {
    id: 'mute-speaker',
    sku: 'USL-005',
    index: '05',
    name: 'MUTE ONE™',
    subtitle: '0 dB Acoustic Reference Sculpture',
    category: 'ACOUSTICS',
    price: 2400,
    edition: 'AUDIOPHILE EDITION',
    usefulnessScore: '0.00%',
    image: assetUrl('images/mute-speaker.jpg'),
    surface: 'dark',
    shortPitch:
      'A 14-watt Class-A amplifier connected to zero drivers. Turns on cleanly. Produces absolute silence.',
    editorialDescription:
      'True audiophiles understand that every transducer introduces distortion. MUTE ONE™ removes the speaker cone entirely, preserving the artist’s original silence with zero harmonic coloration. Features a precision-calibrated acid lime indicator dot that confirms it is doing nothing.',
    specs: [
      { label: 'OUTPUT', value: '0.0 dB SPL (±0.0 dB)' },
      { label: 'CONNECTIVITY', value: 'Bluetooth (Pairs & Ignores)' },
      { label: 'CHASSIS', value: 'CNC Brushed 6061 Aluminum' },
      { label: 'FREQUENCY', value: '0 Hz – 0 Hz' },
    ],
    warning: 'Do not adjust volume knob. It is purely ceremonial.',
  },
  {
    id: 'pre-melted-ice',
    sku: 'USL-006',
    index: '06',
    name: 'H₂O ARCHIVE',
    subtitle: 'Artisanal Pre-Melted Ice',
    category: 'CONSUMABLES',
    price: 480,
    edition: 'BATCH #009 — ROOM TEMP',
    usefulnessScore: '0.00%',
    image: assetUrl('images/pre-melted-ice.jpg'),
    surface: 'light',
    shortPitch:
      'Hand-frozen Alpine cubes, gently thawed over 48 hours into pure liquid convenience.',
    editorialDescription:
      'Skip the archaic wait of traditional ice. Each crystal carafe of H₂O ARCHIVE contains 250ml of former ice cubes, meticulously thawed at 21°C to preserve their wet, non-solid texture. Best served lukewarm in situations that call for mild confusion.',
    specs: [
      { label: 'STATE', value: '100% Thawed Liquid' },
      { label: 'VOLUME', value: '250 ml' },
      { label: 'SERVING TEMP', value: 'Ambient Disappointment' },
      { label: 'RE-FREEZABLE', value: 'Technically Yes (Not Advised)' },
    ],
    warning: 'Contains water. May wet surfaces if spilled.',
  },
  {
    id: 'void-cube',
    sku: 'USL-007',
    index: '07',
    name: 'THE VOID CUBE™',
    subtitle: 'Permanently Sealed Vacuum Monolith',
    category: 'OBJECTS',
    price: 1800,
    edition: 'WELDED SERIES — 300 UNITS',
    usefulnessScore: '0.00%',
    image: assetUrl('images/void-cube.jpg'),
    surface: 'dark',
    shortPitch:
      'A precision-machined cube containing absolutely nothing, sealed forever.',
    editorialDescription:
      'CNC-milled from solid anodized titanium and electron-beam welded inside a vacuum chamber outside Geneva, THE VOID CUBE™ preserves a pristine pocket of absolute nothingness you will never be permitted to inspect. Opening it requires an industrial plasma cutter and voids all existential warranty.',
    specs: [
      { label: 'INTERNAL VOLUME', value: '512 cm³ Sealed Void' },
      { label: 'SHELL', value: 'Anodized Grade-5 Titanium' },
      { label: 'ACCESSIBILITY', value: 'Zero (Welded Shut Forever)' },
      { label: 'ORIGIN', value: 'Sealed in Geneva' },
    ],
    warning: 'Non-serviceable. Any attempt to verify the emptiness destroys it.',
  },
  {
    id: 'one-glove',
    sku: 'USL-008',
    index: '08',
    name: 'THE ONE GLOVE',
    subtitle: 'Unpaired Lambskin & Cashmere',
    category: 'APPAREL',
    price: 420,
    edition: 'LEFT HAND EXCLUSIVE',
    usefulnessScore: '0.00%',
    image: assetUrl('images/one-glove.jpg'),
    surface: 'light',
    shortPitch:
      'One premium glove. Its partner was never manufactured.',
    editorialDescription:
      'Crafted in Basel from full-grain Alpine lambskin and lined with 8-ply ribbed cashmere, THE ONE GLOVE celebrates winter asymmetry. Our atelier destroyed the right-hand pattern before production began, ensuring one hand experiences Swiss luxury while the other builds character.',
    specs: [
      { label: 'QUANTITY', value: '1 (One) Left-Hand Glove' },
      { label: 'EXTERIOR', value: 'Full-Grain Matte Lambskin' },
      { label: 'RIGHT PARTNER', value: 'Never Manufactured' },
      { label: 'COMPLETENESS', value: '50% Sufficient' },
    ],
    warning: 'Does not protect both hands. Symmetrical warmth not supported.',
  },
  {
    id: 'timeless-00',
    sku: 'USL-009',
    index: '09',
    name: 'TIMELESS 00',
    subtitle: 'Non-Chronometric Desk Sculpture',
    category: 'OBJECTS',
    price: 2100,
    edition: 'ZERO-CALIBRATION EDITION',
    usefulnessScore: '0.00%',
    image: assetUrl('images/timeless-00.jpg'),
    surface: 'dark',
    shortPitch:
      'An extraordinarily engineered clock that refuses to tell time.',
    editorialDescription:
      'Powered by a silent 28-jewel mechanical movement whose sole responsibility is not advancing anything visible, TIMELESS 00 frees executives from deadlines, punctuality, and reality. Its recessed obsidian dial remains serenely blank at every hour of the day.',
    specs: [
      { label: 'ACCURACY', value: 'Indeterminate (±24 hrs)' },
      { label: 'INDICATORS', value: '0 Hands, 0 Numerals' },
      { label: 'CASE', value: 'Bead-Blasted Dark Titanium' },
      { label: 'ALARM', value: 'Disabled at Birth' },
    ],
    warning: 'Do not rely on for flights, meetings, or anniversaries.',
  },
  {
    id: 'silence-box',
    sku: 'USL-010',
    index: '10',
    name: 'SILENCE BOX™',
    subtitle: 'Anechoic Reference Enclosure',
    category: 'ACOUSTICS',
    price: 3200,
    edition: 'MASTERING STUDIO ARCHIVE',
    usefulnessScore: '0.00%',
    image: assetUrl('images/silence-box.jpg'),
    surface: 'dark',
    shortPitch:
      'An acoustic masterpiece engineered to produce absolutely no sound.',
    editorialDescription:
      'Where conventional monitors vibrate air, SILENCE BOX™ actively refuses audio through a sealed dual-wall aluminum chamber filled with acoustic-grade mineral wool. Connect any flagship amplifier or lossless stream; the warm brass status pin illuminates to confirm uninterrupted quiet.',
    specs: [
      { label: 'MAX OUTPUT', value: '0.00 dB SPL (Guaranteed)' },
      { label: 'INPUTS', value: 'Balanced XLR (Terminated)' },
      { label: 'DAMPING', value: '18 kg Acoustic Mass' },
      { label: 'DISTORTION', value: '0.0000% THD' },
    ],
    warning: 'Does not cancel external noise. Only refuses its own playback.',
  },
  {
    id: 'air-reserve',
    sku: 'USL-011',
    index: '11',
    name: 'AIR RESERVE',
    subtitle: 'Vintage Uncompressed Atmosphere',
    category: 'CONSUMABLES',
    price: 680,
    edition: 'VINTAGE 2026 — 500 ML',
    usefulnessScore: '0.00%',
    image: assetUrl('images/air-reserve.jpg'),
    surface: 'light',
    shortPitch:
      "A collector's bottle containing professionally packaged air.",
    editorialDescription:
      'Bottled by hand at 1.00 atmosphere inside a remarkably ordinary corridor in Zurich, AIR RESERVE captures 78% nitrogen, 21% oxygen, and 100% pretension. Sealed beneath a machined brass stopper so you can display breathable atmosphere on your sideboard.',
    specs: [
      { label: 'COMPOSITION', value: '78% N₂ / 21% O₂ / 1% Ego' },
      { label: 'VESSEL', value: 'Lead-Free Optical Crystal' },
      { label: 'PRESSURE', value: '1.00 atm (Unpressurized)' },
      { label: 'SHELF LIFE', value: 'Eternal Until Uncorked' },
    ],
    warning: 'Opening immediately blends contents with ambient air already in your room.',
  },
  {
    id: 'final-pixel',
    sku: 'USL-012',
    index: '12',
    name: 'THE FINAL PIXEL',
    subtitle: 'Single-Diode Display Architecture',
    category: 'OBJECTS',
    price: 1450,
    edition: '1×1 RESOLUTION EDITION',
    usefulnessScore: '0.00%',
    image: assetUrl('images/final-pixel.jpg'),
    surface: 'light',
    shortPitch:
      'A monumental presentation of one completely unnecessary pixel.',
    editorialDescription:
      'In an era bloated with 8K displays, THE FINAL PIXEL distills visual computing down to 1×1 resolution. One custom-binned micro-LED sits recessed inside an architectural ivory and aluminum monolith, rendering a single static dot that communicates nothing whatsoever.',
    specs: [
      { label: 'RESOLUTION', value: '1 × 1 px (Non-Retina)' },
      { label: 'COLOR DEPTH', value: '1 Shade of Muted Brass' },
      { label: 'REFRESH RATE', value: '0 Hz (Permanently Static)' },
      { label: 'HOUSING', value: 'Brushed 6061 Aluminum' },
    ],
    warning: 'Cannot display text, video, time, or error messages.',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'OBSOLESCENCE BY DESIGN',
    tag: 'PRINCIPLE // ZERO UTILITY',
    body: 'Conventional brands obsess over solving problems. We engineer objects liberated from function altogether—freeing the human spirit from productivity, efficiency, and common sense.',
  },
  {
    number: '02',
    title: 'SWISS PRECISION, ZERO PURPOSE',
    tag: 'PRINCIPLE // OVER-ENGINEERING',
    body: 'If something is going to do absolutely nothing, it deserves aerospace tolerances, museum borosilicate, and an absurdly high price tag. Mediocre uselessness is a tragedy.',
  },
  {
    number: '03',
    title: 'EMOTIONAL INFLATION',
    tag: 'PRINCIPLE // PURE DESIRE',
    body: 'Value is a collective hallucination. When we place an empty glass cube on a carbon plinth and price it at $1,250, your brain begins negotiating why you suddenly deserve it.',
  },
];
