import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import BrandMark from '@/components/ui/BrandMark';
import { navLinks, site } from '@/config/site';
import { buildWhatsAppUrl } from '@/utils/url';

const WHATSAPP_HREF = buildWhatsAppUrl(
  site.whatsappNumber,
  'Hi Avenor, I would like to discuss a project.',
);

export default function Footer() {
  return (
    <footer className="bg-graphite">
      <div className="hairline-fade" />
      <div className="container-x flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <BrandMark size="sm" lazy />

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="focus-ring rounded-sm text-[12px] text-body transition-colors duration-500 ease-quiet hover:text-text"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="focus-ring rounded-sm text-body transition-colors duration-500 ease-quiet hover:text-[#25D366]"
          >
            <MessageCircle size={17} strokeWidth={1.5} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="focus-ring rounded-sm text-body transition-colors duration-500 ease-quiet hover:text-text"
          >
            <Mail size={17} strokeWidth={1.5} />
          </a>
          <a
            href={site.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="focus-ring rounded-sm text-body transition-colors duration-500 ease-quiet hover:text-text"
          >
            <Github size={17} strokeWidth={1.5} />
          </a>
          <a
            href={site.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="focus-ring rounded-sm text-body transition-colors duration-500 ease-quiet hover:text-text"
          >
            <Linkedin size={17} strokeWidth={1.5} />
          </a>
          <span className="font-mono text-[10px] uppercase tracking-meta text-muted">
            © 2026 {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
