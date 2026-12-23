import Image from 'next/image';
import Link from 'next/link';
import PageShell from '../../components/PageShell';
import ProductCards from '../../components/ProductCards';
import styles from '../../components/Landing.module.css';
import { categoriesForProduct } from '../../lib/categories';
import { getProducts } from '../../lib/getProducts';
import { productHref, productImage, slugify, whatsappOrder } from '../../lib/site';

const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n).replace(/\s+\S*$/, '')}…`);

export default function ProductPage({ product, others }) {
  const path = productHref(product);
  const cats = categoriesForProduct(product);
  const images = [...new Set([product.mainImage, ...(product.images || [])].filter(Boolean))];
  return (
    <PageShell
      path={path}
      title={clip(`${product.name} | Dhuratë për Bebe në Tiranë`, 60)}
      description={clip(`${product.name}: ${product.description} Porosit në WhatsApp.`, 158)}
      image={images[0]}
      crumbs={[...(cats[0] ? [{ name: cats[0].title, path: `/${cats[0].slug}` }] : []), { name: product.name, path }]}
    >
      <div className={styles.product}>
        <div className={styles.gallery}>
          {images.map((src, i) => (
            <Image key={src} src={productImage(src)} alt={`${product.name}, foto ${i + 1}`} width={900} height={900} sizes="(max-width: 820px) 92vw, 520px" priority={i === 0} />
          ))}
        </div>
        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          {product.includes?.length > 0 && <>
            <h2>Çfarë përmban</h2>
            <ul className={styles.list}>{product.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          </>}
          <h2>Porosia dhe dorëzimi</h2>
          <p>Na shkruaj emrin e bebit dhe datën kur të duhet dhurata. Në Tiranë dorëzojmë brenda 48 orëve, të paketuar dhe gati për t’u dhuruar.</p>
          <div className={styles.cta}>
            <a className={styles.primary} href={whatsappOrder(`Dua të porosit: ${product.name}`)} target="_blank" rel="noopener noreferrer">Porosit në WhatsApp</a>
            {cats[0] && <Link className={styles.secondary} href={`/${cats[0].slug}`}>{cats[0].nav}</Link>}
          </div>
        </div>
      </div>
      {others.length > 0 && <><h2>Dhurata të tjera</h2><ProductCards products={others} /></>}
    </PageShell>
  );
}

export async function getServerSideProps({ params, res }) {
  const products = await getProducts();
  const product = products.find((p) => slugify(p.name) === params.slug);
  if (!product) return { notFound: true };
  // A photo that is the cover of another set would confuse the buyer, so it is left out here.
  const covers = new Set(products.filter((p) => p.id !== product.id).map((p) => p.mainImage));
  product.images = (product.images || []).filter((src) => src === product.mainImage || !covers.has(src));
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
  return { props: { product, others: products.filter((p) => p.id !== product.id).slice(0, 4) } };
}
