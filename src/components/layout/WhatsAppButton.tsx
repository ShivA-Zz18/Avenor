import { MessageCircle } from 'lucide-react';
import { site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/url';

const WHATSAPP_HREF = buildWhatsAppUrl(
  site.whatsappNumber,
  'Hi Avenor, I would like to discuss a project.',
);

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.name} on WhatsApp`}
      className="focus-ring fixed bottom-6 right-6 z-[90] flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366] text-[#050505] shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <MessageCircle size={22} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
