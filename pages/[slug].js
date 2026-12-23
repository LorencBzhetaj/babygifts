import Link from 'next/link';
import PageShell from '../components/PageShell';
import ProductCards from '../components/ProductCards';
import styles from '../components/Landing.module.css';
import { categories, findCategory } from '../lib/categories';
import { getProducts } from '../lib/getProducts';
import { absolute, productHref, whatsappOrder } from '../lib/site';

export default function CategoryPage({ slug, products }) {
  const c = findCategory(slug);
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.title,
    itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: absolute(productHref(p)) })),
  };
  return (
    <PageShell path={`/${slug}`} title={c.seoTitle} description={c.description} image={products[0]?.mainImage} crumbs={[{ name: c.title, path: `/${slug}` }]} schema={products.length ? [itemList] : []}>
      <h1>{c.title}</h1>
      {c.intro.map((t) => <p key={t}>{t}</p>)}
      <div className={styles.cta}>
        <a className={styles.primary} href={whatsappOrder(`Përshëndetje! Dua të pyes për: ${c.title}`)} target="_blank" rel="noopener noreferrer">Pyet në WhatsApp</a>
      </div>
      {products.length > 0 && <><h2>Zgjidh setin</h2><ProductCards products={products} /></>}
      {c.sections.map((s) => (
        <section key={s.h} style={{ padding: 0 }}>
          <h2>{s.h}</h2>
          {s.p && <p>{s.p}</p>}
          {s.items && <ul className={styles.list}>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>}
        </section>
      ))}
      <div className={styles.faq}>
        <h2>Pyetje të shpeshta</h2>
        {c.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
      </div>
      <h2>Shiko edhe</h2>
      <ul className={styles.links}>
        {categories.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/${x.slug}`}>{x.nav}</Link></li>)}
      </ul>
    </PageShell>
  );
}

export async function getServerSideProps({ params, res }) {
  const c = findCategory(params.slug);
  if (!c) return { notFound: true };
  let products = [];
  try {
    products = (await getProducts()).filter(c.filter);
    if (c.first) products.sort((a, b) => Number(c.first(b)) - Number(c.first(a)));
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  } catch (err) {
    console.error('Produktet nuk u ngarkuan:', err);
  }
  return { props: { slug: c.slug, products } };
}
