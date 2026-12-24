// Sends one anonymous event to our own counter and, when loaded, to Google Analytics.
const REPEAT_MS = 10000;
const last = {};

function typeOf(href) {
  if (/^tel:/i.test(href)) return 'phone';
  if (/^mailto:/i.test(href)) return 'email';
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return 'whatsapp';
  if (/^https?:\/\/(www\.)?instagram\.com\//i.test(href)) return 'instagram';
  return null;
}

export function trackContactClick(event) {
  const link = event.target.closest?.('a[href]');
  const type = link && typeOf(link.href);
  if (!type) return;

  // A double click counts once.
  const key = type + window.location.pathname + link.href;
  if (last[key] && Date.now() - last[key] < REPEAT_MS) return;
  last[key] = Date.now();

  // Product or category named in the prepared WhatsApp message.
  let label = '';
  if (type === 'whatsapp') {
    const text = new URL(link.href).searchParams.get('text') || '';
    label = (text.split('\n')[0].match(/(?:porosit|pyes për):\s*(.+)$/i)?.[1] || '').replace(/\s-\s[\d.,\s]+Lekë$/i, '');
  }

  const body = JSON.stringify({ site: 'dhurata', type, path: window.location.pathname, label });
  if (!navigator.sendBeacon?.('/api/lead', new Blob([body], { type: 'application/json' }))) {
    fetch('/api/lead', { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
  }
  window.gtag?.('event', 'generate_lead', { method: type });
}
