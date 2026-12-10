import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/landingData';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de falar sobre o Pacote Acelerador B2B.',
  );

  return (
    <footer className="border-t border-outline py-gutter-xl bg-surface">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
          Acelerador B2B · Ecossistema 2 Páginas + Anúncios
        </span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[14px] leading-[20px] text-on-surface-variant hover:text-primary transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          WhatsApp: {WHATSAPP_DISPLAY}
        </a>
      </div>
    </footer>
  );
}
