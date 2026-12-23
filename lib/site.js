export const SITE_URL = 'https://www.dhurataperbebe.com';
export const SITE_NAME = 'Baby Gifts Albania';
export const PHONE_DISPLAY = '+355 69 288 1903';
export const WHATSAPP = 'https://wa.me/355692881903';

export const whatsappOrder = (text) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

export function slugify(name) {
  return String(name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' dhe ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const productHref = (product) => `/produkte/${slugify(product.name)}`;
export const categoryHref = (slug) => `/${slug}`;

export function productImage(src) {
  const original = src || '/images/hero-bg.jpg';
  const match = original.match(/^\/images\/product([1-6])\.jpg$/);
  return match ? `/images/catalog/product${match[1]}.webp` : original;
}

export const absolute = (path) => new URL(path, SITE_URL).href;
