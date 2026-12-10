import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="py-16 md:py-20 border-b border-outline">
      <div className="max-w-4xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            Perguntas Frequentes do Empresário
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Respostas diretas sobre prazos, investimento em mídia e propriedade da sua estrutura.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className="bg-surface-container border border-outline rounded-lg"
              >
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="font-title text-[18px] leading-[24px] font-bold text-on-surface">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-150 ${
                      isOpen
                        ? 'rotate-180 text-primary'
                        : 'text-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-gutter-lg pb-gutter-lg pt-0 border-t border-outline"
                  >
                    <p className="font-body text-[16px] leading-[24px] text-on-surface-variant pt-gutter-md text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
