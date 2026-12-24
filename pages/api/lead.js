import { parse } from 'cookie';
import connectDB from '../../lib/mongodb';
import { verifySessionToken } from '../../lib/auth';
import { Lead } from '../../lib/leads';
import { SITES } from '../../lib/leadTypes';

export const config = { api: { bodyParser: { sizeLimit: '2kb' } } };

const BOTS = /bot|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit/i;
const MAX_PER_HOUR = 300; // per site, stops a script from filling the database

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { site, type, path, label } = req.body || {};
  if (!Object.hasOwn(SITES, String(site)) || !SITES[site].types.includes(type)) return res.status(400).end();

  const agent = req.headers['user-agent'] || '';
  const isAdmin = verifySessionToken(parse(req.headers.cookie || '').admin_session);
  if (!agent || BOTS.test(agent) || isAdmin) return res.status(204).end();

  try {
    await connectDB();
    const recent = await Lead.countDocuments({ site, at: { $gte: new Date(Date.now() - 3600000) } });
    if (recent < MAX_PER_HOUR) {
      await Lead.create({
        site,
        type,
        path: typeof path === 'string' && path.startsWith('/') ? path.slice(0, 200) : '/',
        label: typeof label === 'string' ? label.slice(0, 120) : '',
        device: /mobi|android|iphone|ipad/i.test(agent) ? 'Celular' : 'Kompjuter',
      });
    }
    return res.status(204).end();
  } catch (err) {
    console.error('Lead not saved:', err.message);
    return res.status(503).end();
  }
}
