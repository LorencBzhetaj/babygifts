import Head from 'next/head';
import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './Footer';
import { SITE_NAME, SITE_URL, absolute } from '../lib/site';
import styles from './Landing.module.css';

const json = (data) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default function PageShell({ path, title, description, image, crumbs, schema = [], children }) {
  const url = absolute(path);
  const trail = [{ name: 'Kryefaqja', path: '/' }, ...crumbs];
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absolute(c.path) })),
  };
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image ? absolute(image) : `${SITE_URL}/images/og-image.jpg`} />
        <meta property="og:locale" content="sq_AL" />
        <meta name="twitter:card" content="summary_large_image" />
        {[breadcrumb, ...schema].map((s, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={json(s)} />
        ))}
      </Head>
      <Navbar solid />
      <main className={styles.page}>
        <nav className={styles.crumbs} aria-label="Shtegu i faqes">
          {trail.map((c, i) => (
            <span key={c.path}>
              {i < trail.length - 1 ? <><Link href={c.path}>{c.name}</Link> / </> : <span aria-current="page">{c.name}</span>}
            </span>
          ))}
        </nav>
        {children}
      </main>
      <Footer />
    </>
  );
}
