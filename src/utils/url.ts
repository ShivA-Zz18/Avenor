export function getSafeExternalUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const digits = phoneDigits.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message.slice(0, 1500))}`;
}

export function buildMailtoUrl(address: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject.slice(0, 200));
  if (body) params.set('body', body.slice(0, 1500));
  const query = params.toString();
  return query ? `mailto:${address}?${query}` : `mailto:${address}`;
}
