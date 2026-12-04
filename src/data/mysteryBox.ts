import { PRODUCTS, Product } from './products';

export type CurrencyCode = 'USD' | 'INR';

export interface MysteryCartItem {
  product: Product;
  quantity: number;
}

export interface RevealedMysteryBox {
  boxNumber: number;
  boxId: string;
  product: Product;
}

export interface MysteryCertificateData {
  certificateId: string;
  dossierId: string;
  issueDate: string;
  items: MysteryCartItem[];
  revealedBoxes: RevealedMysteryBox[];
  totalProducts: number;
  usdTotal: number;
  inrTotal: number;
}

export interface CompletedCheckoutRecord {
  receiptCode: string;
  issueDate: string;
  usdTotal: number;
  inrTotal: number;
  totalProducts: number;
  normalItems: MysteryCartItem[];
  revealedBoxes: RevealedMysteryBox[];
  certificateData: MysteryCertificateData | null;
}

/**
 * Generates an inline SVG museum vault illustration for the Mystery Nothing Box
 * so no external asset files need to be added or existing product images reused.
 */
const MYSTERY_VAULT_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <defs>
    <radialGradient id="g" cx="50%" cy="42%" r="58%">
      <stop offset="0%" stop-color="#2B302C"/>
      <stop offset="55%" stop-color="#171A18"/>
      <stop offset="100%" stop-color="#0E100F"/>
    </radialGradient>
    <linearGradient id="brass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E1CFA9"/>
      <stop offset="50%" stop-color="#B69A67"/>
      <stop offset="100%" stop-color="#7B653E"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <g stroke="#F3F0E8" stroke-opacity="0.06" stroke-width="1">
    <line x1="150" y1="0" x2="150" y2="600"/>
    <line x1="300" y1="0" x2="300" y2="600"/>
    <line x1="450" y1="0" x2="450" y2="600"/>
    <line x1="0" y1="150" x2="600" y2="150"/>
    <line x1="0" y1="300" x2="600" y2="300"/>
    <line x1="0" y1="450" x2="600" y2="450"/>
  </g>
  <circle cx="300" cy="290" r="175" fill="none" stroke="#B69A67" stroke-opacity="0.25" stroke-dasharray="4 8"/>
  <rect x="175" y="165" width="250" height="250" fill="#141715" stroke="url(#brass)" stroke-width="3"/>
  <rect x="195" y="185" width="210" height="210" fill="none" stroke="#F3F0E8" stroke-opacity="0.16" stroke-width="1"/>
  <line x1="175" y1="290" x2="425" y2="290" stroke="url(#brass)" stroke-width="1.5" stroke-opacity="0.6"/>
  <line x1="300" y1="165" x2="300" y2="415" stroke="url(#brass)" stroke-width="1.5" stroke-opacity="0.6"/>
  <circle cx="300" cy="290" r="44" fill="#171A18" stroke="url(#brass)" stroke-width="2.5"/>
  <text x="300" y="303" text-anchor="middle" fill="#B69A67" font-family="Georgia, serif" font-style="italic" font-size="42">?</text>
  <text x="300" y="472" text-anchor="middle" fill="#C6D0BE" font-family="monospace" font-size="13" letter-spacing="4">CLASSIFIED // 1 OF 12</text>
</svg>
`);

export const MYSTERY_BOX_PRICE_INR = 199;

export const MYSTERY_BOX_PRODUCT: Product = {
  id: 'mystery-nothing-box',
  sku: 'USL-MBX',
  index: 'MX',
  name: 'THE MYSTERY NOTHING BOX',
  subtitle: 'Classified Blind Archive Vault',
  category: 'OBJECTS',
  price: MYSTERY_BOX_PRICE_INR,
  edition: 'SEALED BLIND EDITION',
  usefulnessScore: '0.00%',
  image: `data:image/svg+xml;utf8,${MYSTERY_VAULT_SVG}`,
  surface: 'dark',
  shortPitch:
    'A hermetically sealed obsidian vault containing one randomly allocated artifact from our 12-exhibit collection. Revealed strictly after checkout.',
  editorialDescription:
    'Why agonize over which useless masterpiece to overpay for when algorithmic indifference can decide for you? Each THE MYSTERY NOTHING BOX conceals exactly one full-grade exhibit drawn independently from our permanent Zürich collection—remaining strictly classified until the vault seal is broken upon checkout.',
  specs: [
    { label: 'ALLOCATION', value: '1 Random Exhibit (12-Item Pool)' },
    { label: 'REVEAL TIMING', value: 'Strictly Post-Checkout' },
    { label: 'UTILITY INDEX', value: '0.00% Guaranteed' },
    { label: 'PRICE', value: '₹199 Flat Blind Tariff' },
  ],
  warning:
    'Contents remain uninspectable prior to acquisition. Duplicate reveals across multiple vaults are considered collector serendipity.',
};

export function isMysteryBox(product: Pick<Product, 'id'>): boolean {
  return product.id === MYSTERY_BOX_PRODUCT.id;
}

export function getProductCurrency(product: Pick<Product, 'id'>): CurrencyCode {
  return isMysteryBox(product) ? 'INR' : 'USD';
}

export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode
): string {
  return currency === 'INR'
    ? `₹${amount.toLocaleString('en-IN')}`
    : `$${amount.toLocaleString('en-US')}`;
}

export function formatProductPrice(
  product: Pick<Product, 'id' | 'price'>
): string {
  return formatCurrencyAmount(product.price, getProductCurrency(product));
}

export function formatMixedTotals(usdTotal: number, inrTotal: number): string {
  const parts: string[] = [];
  if (usdTotal > 0) parts.push(formatCurrencyAmount(usdTotal, 'USD'));
  if (inrTotal > 0) parts.push(formatCurrencyAmount(inrTotal, 'INR'));
  return parts.length > 0 ? parts.join(' + ') : '$0';
}

/**
 * Draws `count` independent random products from the existing 12-product pool.
 * Never returns an empty result; duplicates across boxes are allowed.
 */
export function drawMysteryProducts(
  count: number,
  pool: Product[] = PRODUCTS
): RevealedMysteryBox[] {
  if (count <= 0 || pool.length === 0) return [];
  const results: RevealedMysteryBox[] = [];
  for (let i = 0; i < count; i += 1) {
    const idx = Math.floor(Math.random() * pool.length);
    const chosen = pool[idx] ?? pool[0];
    const token = Math.random().toString(36).slice(2, 6).toUpperCase();
    results.push({
      boxNumber: i + 1,
      boxId: `MBX-${String(i + 1).padStart(2, '0')}-${token}`,
      product: chosen,
    });
  }
  return results;
}

const LAST_CHECKOUT_STORAGE_KEY = 'useless_company_last_checkout_v1';
const CHECKOUT_OPEN_STORAGE_KEY = 'useless_company_checkout_open_v1';

export function loadLastCheckout(): CompletedCheckoutRecord | null {
  try {
    const raw = window.localStorage.getItem(LAST_CHECKOUT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CompletedCheckoutRecord;
    if (!parsed || typeof parsed.receiptCode !== 'string') return null;
    if (!Array.isArray(parsed.normalItems) || !Array.isArray(parsed.revealedBoxes)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveLastCheckout(record: CompletedCheckoutRecord): void {
  try {
    window.localStorage.setItem(
      LAST_CHECKOUT_STORAGE_KEY,
      JSON.stringify(record)
    );
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function loadCheckoutOpenState(): boolean {
  try {
    return window.localStorage.getItem(CHECKOUT_OPEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveCheckoutOpenState(isOpen: boolean): void {
  try {
    window.localStorage.setItem(
      CHECKOUT_OPEN_STORAGE_KEY,
      isOpen ? 'true' : 'false'
    );
  } catch {
    // Ignore storage errors gracefully
  }
}
