import Head from 'next/head';
import Link from 'next/link';
import { parse } from 'cookie';
import connectDB from '../../lib/mongodb';
import { verifySessionToken } from '../../lib/auth';
import { Lead } from '../../lib/leads';
import { SITES, TYPE_LABELS } from '../../lib/leadTypes';
import styles from './leads.module.css';

const PERIODS = [7, 30, 90];
const TZ = 'Europe/Tirane';
const DAY = 86400000;
const dayKey = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(date);
const shortDay = (key) => key.slice(8, 10) + '.' + key.slice(5, 7);

export async function getServerSideProps({ req, res, query }) {
  const token = parse(req.headers.cookie || '').admin_session;
  if (!token || !verifySessionToken(token)) {
    return { redirect: { destination: '/admin/login', permanent: false } };
  }
  res.setHeader('Cache-Control', 'private, no-store');

  const site = Object.hasOwn(SITES, String(query.site)) ? query.site : 'dhurata';
  const days = PERIODS.includes(Number(query.days)) ? Number(query.days) : 30;

  // Whole calendar days in Tirana, today included.
  const now = Date.now();
  const noon = new Date(dayKey(new Date(now)) + 'T12:00:00Z').getTime();
  const keys = Array.from({ length: days * 2 }, (_, i) => new Date(noon - (days * 2 - 1 - i) * DAY).toISOString().slice(0, 10));
  const current = new Set(keys.slice(days));
  const previous = new Set(keys.slice(0, days));

  await connectDB();
  const [rows, first] = await Promise.all([
    Lead.find({ site, at: { $gte: new Date(now - (days * 2 + 1) * DAY) } }).sort({ at: -1 }).lean(),
    Lead.findOne({ site }).sort({ at: 1 }).lean(),
  ]);

  const perDay = Object.fromEntries(keys.slice(days).map((k) => [k, 0]));
  const perType = Object.fromEntries(SITES[site].types.map((t) => [t, 0]));
  const pages = {};
  let total = 0;
  let before = 0;
  const latest = [];
  for (const row of rows) {
    const key = dayKey(row.at);
    if (current.has(key)) {
      perType[row.type] = (perType[row.type] || 0) + 1;
      if (latest.length < 50) {
        latest.push({
          id: String(row._id),
          when: new Intl.DateTimeFormat('sq-AL', { timeZone: TZ, day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(row.at),
          type: row.type,
          path: row.path,
          label: row.label || '',
          device: row.device || '',
        });
      }
      // A form that was not delivered is shown apart, never counted as a contact.
      if (row.type === 'form_failed') continue;
      total += 1;
      perDay[key] += 1;
      pages[row.path] = (pages[row.path] || 0) + 1;
    } else if (previous.has(key) && row.type !== 'form_failed') before += 1;
  }

  return {
    props: {
      site, days, total, perType, latest,
      // Only compare once there is a full earlier period to compare with.
      before: first && dayKey(first.at) <= keys[0] ? before : null,
      since: first ? shortDay(dayKey(first.at)) + '.' + dayKey(first.at).slice(0, 4) : null,
      series: Object.entries(perDay),
      pages: Object.entries(pages).sort((a, b) => b[1] - a[1]).slice(0, 10),
    },
  };
}

export default function Leads({ site, days, total, before, since, perType, series, pages, latest }) {
  const max = Math.max(1, ...series.map(([, n]) => n));
  const link = (s, d) => `/admin/leads?site=${s}&days=${d}`;
  const { form_failed: failed, ...counted } = perType;

  return (
    <>
      <Head>
        <title>Kontaktet – Panel privat</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className={styles.page}>
        <Link href="/admin" className={styles.back}>← Paneli</Link>
        <h1>Kontaktet</h1>

        <div className={styles.filters}>
          <nav aria-label="Siti">
            {Object.entries(SITES).map(([key, s]) => (
              <Link key={key} href={link(key, days)} aria-current={key === site ? 'page' : undefined}>{s.name}</Link>
            ))}
          </nav>
          <nav aria-label="Periudha">
            {PERIODS.map((d) => (
              <Link key={d} href={link(site, d)} aria-current={d === days ? 'page' : undefined}>{d} ditë</Link>
            ))}
          </nav>
        </div>

        <section className={styles.tiles} aria-label="Totalet">
          <div className={styles.hero}>
            <span>Gjithsej</span>
            <strong>{total}</strong>
            {before !== null && <small>{before} në {days} ditët e mëparshme</small>}
          </div>
          {Object.entries(counted).map(([type, n]) => (
            <div key={type}><span>{TYPE_LABELS[type]}</span><strong>{n}</strong></div>
          ))}
        </section>

        {failed > 0 && (
          <p className={styles.warning} role="status">
            <b>⚠ {failed} {failed === 1 ? 'person plotësoi' : 'persona plotësuan'} formularin, por kërkesa nuk u dërgua.</b> Formularit i duhet konfigurimi i email-it.
          </p>
        )}

        <section>
          <h2>Kontakte sipas ditës</h2>
          {total === 0 ? (
            <p className={styles.empty}>Ende asnjë kontakt në këtë periudhë.</p>
          ) : (
            <>
              <div className={styles.chart}>
                <span className={styles.max}>{max}</span>
                <div className={styles.bars}>
                  {series.map(([key, n]) => (
                    <div key={key} className={styles.slot} tabIndex={0} aria-label={`${shortDay(key)}: ${n}`}>
                      <i style={{ height: `${(n / max) * 100}%` }} />
                      <em>{shortDay(key)} · {n}</em>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.axis}><span>{shortDay(series[0][0])}</span><span>{shortDay(series[series.length - 1][0])}</span></div>
            </>
          )}
        </section>

        {pages.length > 0 && (
          <section>
            <h2>Faqet që sjellin kontakte</h2>
            <table>
              <thead><tr><th>Faqja</th><th className={styles.num}>Kontakte</th></tr></thead>
              <tbody>{pages.map(([path, n]) => <tr key={path}><td>{path === '/' ? 'Kryefaqja' : path}</td><td className={styles.num}>{n}</td></tr>)}</tbody>
            </table>
          </section>
        )}

        {latest.length > 0 && (
          <section>
            <h2>Të fundit</h2>
            <div className={styles.scroll}>
              <table>
                <thead><tr><th>Koha</th><th>Lloji</th><th>Faqja</th><th>Pajisja</th></tr></thead>
                <tbody>
                  {latest.map((l) => (
                    <tr key={l.id}>
                      <td>{l.when}</td><td>{TYPE_LABELS[l.type]}</td>
                      <td>{l.path === '/' ? 'Kryefaqja' : l.path}{l.label && <small>{l.label}</small>}</td>
                      <td>{l.device}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <p className={styles.note}>
          {since ? `Numërimi nisi më ${since}. ` : 'Numërimi sapo nisi. '}
          Numërohen klikimet, jo bisedat: një klikim te telefoni nuk do të thotë gjithmonë se thirrja u bë. Nuk ruhen emra, numra ose adresa IP.
        </p>
      </main>
    </>
  );
}
