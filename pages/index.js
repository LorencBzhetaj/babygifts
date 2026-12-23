import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Products from '../components/Products';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { getProducts } from '../lib/getProducts';
import { SITE_URL, absolute, productHref } from '../lib/site';

export default function Home({ products }) {
  const siteUrl = SITE_URL;
  const siteName = 'Baby Gifts Albania';
  const description =
    'Dhurata për bebe të personalizuara me emër: shporta dhe kuti të punuara me dorë për vajza dhe djem. Dorëzim në Tiranë brenda 48 orëve. Porosit në WhatsApp.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#business`,
        name: siteName,
        alternateName: 'Dhurata për Bebin',
        description,
        url: siteUrl,
        telephone: '+355 69 288 1903',
        image: `${siteUrl}/images/logo.png`,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/logo.png`,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Tiranë',
          addressCountry: 'AL',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '41.3275',
          longitude: '19.8187',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
        sameAs: [
          'https://www.instagram.com/dhurata_per_bebin',
          'https://wa.me/355692881903',
        ],
        priceRange: '4500 - 5000 ALL',
        currenciesAccepted: 'ALL',
        paymentAccepted: 'Cash, Bank Transfer',
        hasMap: 'https://maps.google.com/?q=Tiranë,Albania',
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        description,
        inLanguage: 'sq',
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#products`,
        name: 'Koleksioni i Dhuratave për Bebë',
        description: 'Shporta dhe kutia dhuratë artizanale për bebë të sapolindur',
        itemListElement: products.slice(0, 6).map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.description,
            url: absolute(productHref(p)),
            image: absolute(p.mainImage || p.images?.[0] || '/images/og-image.jpg'),
            offers: {
              '@type': 'Offer',
              price: p.price,
              priceCurrency: 'ALL',
              availability: 'https://schema.org/InStock',
              seller: { '@id': `${siteUrl}/#business` },
            },
            category: 'Baby Gifts, Dhurata Bebë, Kids Body, Socks, Teddy Bears, Brushes',
          },
        })),
      },
    ],
  };

  return (
    <>
      <Head>
        {/* ── Primary Meta ── */}
        <title>Dhurata për Bebe në Tiranë | Shporta me Emër – Baby Gifts</title>
        <meta name="description" content={description} />
        <meta name="author" content="Baby Gifts Albania" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="Albanian" />
        <link rel="canonical" href={absolute('/')} />

        {/* ── Open Graph / Facebook ── */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={absolute('/')} />
        <meta property="og:site_name" content={siteName} />
        <meta property="og:title" content="Baby Gifts Albania | Dhurata Luksoze për Bebë – Tiranë" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${siteUrl}/images/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="sq_AL" />

        {/* ── Twitter Card ── */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Baby Gifts Albania | Dhurata Luksoze për Bebë" />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${siteUrl}/images/og-image.jpg`} />

        {/* ── Mobile / PWA ── */}
        <meta name="theme-color" content="#9e5a6a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Baby Gifts AL" />

        {/* ── Geo ── */}
        <meta name="geo.region" content="AL-11" />
        <meta name="geo.placename" content="Tiranë" />
        <meta name="geo.position" content="41.3275;19.8187" />
        <meta name="ICBM" content="41.3275, 19.8187" />

        {/* ── JSON-LD Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Products products={products} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

// getServerSideProps — thirr MongoDB direkt, jo lib/products.js (fs)
export async function getServerSideProps() {
  try {
    return { props: { products: await getProducts() } };
  } catch (err) {
    console.error('Gabim në ngarkimin e produkteve:', err);
    return { props: { products: [] } };
  }
}