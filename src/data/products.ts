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
    image: '/images/pure-nothing.jpg',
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
    image: '/images/monolith-brick.jpg',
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
    image: '/images/blind-vision.jpg',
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
    image: '/images/solo-sock.jpg',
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
    image: '/images/mute-speaker.jpg',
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
    image: '/images/pre-melted-ice.jpg',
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
