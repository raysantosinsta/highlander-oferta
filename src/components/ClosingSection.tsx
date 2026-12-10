import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from '../data/landingData';

export function ClosingSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanCompany = company.trim();

    if (cleanName.length < 2 || cleanCompany.length < 2) {
      setError(
        'Preencha seu nome e o segmento ou nome da empresa para gerar a proposta.',
      );
      setSubmittedMessage(null);
      return;
    }

    setError(null);
    setCopied(false);
    const message = `Olá! Sou ${cleanName} (${cleanCompany}) e quero aplicar a estrutura de 2 Páginas + Anúncios na minha empresa.`;
    setSubmittedMessage(message);
  }

  async function handleCopyMessage() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const whatsappHref = submittedMessage
    ? buildWhatsAppUrl(submittedMessage)
    : undefined;

  const directWhatsAppHref = buildWhatsAppUrl(
    'Olá! Quero saber mais sobre o Pacote Acelerador B2B (2 Páginas + Anúncios).',
  );

  return (
    <section id="fechamento" className="py-16 md:py-24 bg-surface-container-low">
      <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-md md:p-12 flex flex-col gap-gutter-lg text-center items-center">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance max-w-2xl">
            Pronto para estruturar o canal de vendas da sua empresa?
          </h2>

          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty max-w-2xl">
            Agende uma análise gratuita de <span className="tabular-nums">15</span> minutos. Vamos desenhar como aplicar essa estrutura de <span className="tabular-nums">2</span> páginas e anúncios no seu negócio.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full max-w-xl flex flex-col gap-gutter-md pt-gutter-sm text-left"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="lead-name"
                  className="font-label text-[14px] leading-[18px] font-semibold text-on-surface"
                >
                  Seu nome
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Carlos Mendes"
                  className="w-full bg-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[44px]"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="lead-company"
                  className="font-label text-[14px] leading-[18px] font-semibold text-on-surface"
                >
                  Empresa / Segmento
                </label>
                <input
                  id="lead-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex: Clínica / Serviços"
                  className="w-full bg-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm text-[16px] leading-[24px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[44px]"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="font-body text-[14px] leading-[20px] text-error bg-error-container/50 border border-error/30 rounded-md px-gutter-md py-gutter-sm"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-secondary text-on-primary font-label text-[16px] leading-[20px] font-bold px-gutter-md md:px-gutter-lg py-gutter-md rounded-md transition-colors duration-150 min-h-[48px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Solicitar proposta no WhatsApp</span>
            </button>
          </form>

          <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
            Atendimento direto pelo WhatsApp{' '}
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label font-semibold text-primary hover:underline underline-offset-4 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </p>

          {submittedMessage && (
            <div
              aria-live="polite"
              className="w-full max-w-xl bg-primary-container border border-primary/40 rounded-lg p-gutter-md text-left flex flex-col gap-gutter-sm"
            >
              <span className="font-label text-[13px] leading-[18px] font-semibold text-primary">
                Solicitação pronta para envio
              </span>
              <p className="font-body text-[14px] leading-[20px] text-on-primary-container">
                “{submittedMessage}”
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs bg-primary hover:bg-secondary text-on-primary font-label text-[13px] leading-[18px] font-bold px-gutter-md py-gutter-sm rounded-md transition-colors duration-150 whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Abrir conversa no WhatsApp</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-gutter-xs bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant font-label text-[13px] leading-[18px] font-semibold px-gutter-md py-gutter-sm rounded-md transition-colors duration-150 whitespace-nowrap min-h-[40px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span>Mensagem copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copiar mensagem</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
