import Image from 'next/image';
import Link from 'next/link';
import { productHref, productImage } from '../lib/site';
import styles from './Landing.module.css';

export default function ProductCards({ products }) {
  return (
    <div className={styles.cards}>
      {products.map((p) => (
        <Link key={p.id} href={productHref(p)} className={styles.card}>
          <span className={styles.cardImg}>
            <Image src={productImage(p.mainImage || p.images?.[0])} alt={`${p.name}, dhuratë për bebe`} width={600} height={600} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 340px" />
          </span>
          <span className={styles.cardName}>{p.name}</span>
          <span className={styles.cardMore}>Shiko çfarë përmban →</span>
        </Link>
      ))}
    </div>
  );
}
