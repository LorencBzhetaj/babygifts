import { categories } from '../lib/categories';
import { getProducts } from '../lib/getProducts';
import { absolute, productHref } from '../lib/site';

export default function Sitemap() {
  return null;
}

export async function getServerSideProps({ res }) {
  let products = [];
  try {
    products = await getProducts();
  } catch (err) {
    console.error('Sitemap pa produkte:', err);
  }
  const urls = [
    { loc: absolute('/') },
    ...categories.map((c) => ({ loc: absolute(`/${c.slug}`) })),
    ...products.map((p) => ({ loc: absolute(productHref(p)), lastmod: p.updatedAt?.slice(0, 10) })),
  ];
  const body = urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.write(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`);
  res.end();
  return { props: {} };
}
