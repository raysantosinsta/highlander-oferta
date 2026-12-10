import { useState } from 'react';
import {
  ArrowDown,
  BadgeCheck,
  Globe,
  Megaphone,
  MessageCircle,
} from 'lucide-react';
import { MONEY_PATH_STEPS, type MoneyPathStep } from '../data/landingData';

function renderStepIcon(icon: MoneyPathStep['icon']) {
  switch (icon) {
    case 'campaign':
      return <Megaphone className="w-5 h-5" aria-hidden="true" />;
    case 'web':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'chat':
      return <MessageCircle className="w-5 h-5" aria-hidden="true" />;
  }
}

export function HeroSection() {
  const [selectedStepId, setSelectedStepId] = useState<string>('whatsapp');

  return (
    <section id="hero" className="py-12 md:py-20 border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Proposition Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-gutter-sm self-start text-[13px] leading-[18px] font-label font-semibold text-primary">
            <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pacote Acelerador</span>
            <span aria-hidden="true" className="text-outline-variant">
              ·
            </span>
            <span className="text-on-surface-variant">2 Páginas + Anúncios</span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-extrabold tracking-[-0.02em] text-on-surface text-balance">
            Transforme cliques em clientes todos os dias com uma estrutura completa de vendas online
          </h1>

          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty max-w-prose">
            Criamos a página institucional da sua empresa, a página de alta conversão para o seu serviço principal e configuramos os anúncios para atrair compradores prontos para fechar no WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#fechamento"
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-secondary text-on-primary font-label text-[16px] leading-[20px] font-bold px-gutter-lg py-gutter-md rounded-md transition-colors duration-150 whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Quero essa estrutura na minha empresa</span>
            </a>

            <a
              href="#demonstracao"
              className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant font-label text-[16px] leading-[20px] font-bold px-gutter-lg py-gutter-md rounded-md transition-colors duration-150 whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Ver modelo pronto</span>
            </a>
          </div>
        </div>

        {/* Right Interactive Funnel Diagram: O Caminho do Dinheiro */}
        <div className="lg:col-span-5">
          <div className="bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-outline pb-gutter-sm">
              <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                O Caminho do Dinheiro
              </span>
              <span className="font-label text-[13px] leading-[18px] font-semibold text-primary tabular-nums">
                Fluxo Contínuo
              </span>
            </div>

            {MONEY_PATH_STEPS.map((step, index) => {
              const isSelected = selectedStepId === step.id;
              const isFinal = step.highlighted;

              return (
                <div key={step.id} className="flex flex-col gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => setSelectedStepId(step.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left rounded-lg p-gutter-md flex items-start gap-gutter-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isFinal
                        ? 'bg-primary-container border border-primary/40 hover:border-primary'
                        : isSelected
                          ? 'bg-surface-container-high border border-primary/50'
                          : 'bg-surface-container-high border border-outline hover:border-outline-variant'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-md shrink-0 ${
                        isFinal
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-primary border border-outline-variant'
                      }`}
                    >
                      {renderStepIcon(step.icon)}
                    </span>
                    <div className="flex flex-col gap-gutter-xs min-w-0">
                      <span
                        className={`font-title text-[18px] leading-[24px] font-bold ${
                          isFinal ? 'text-on-primary-container' : 'text-on-surface'
                        }`}
                      >
                        {step.title}
                      </span>
                      <span
                        className={`font-body text-[14px] leading-[20px] ${
                          isFinal
                            ? 'text-on-primary-container/90'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {step.description}
                      </span>
                      {isSelected && (
                        <span
                          className={`font-body text-[13px] leading-[18px] pt-1 ${
                            isFinal ? 'text-on-primary-container' : 'text-primary'
                          }`}
                        >
                          {step.detail}
                        </span>
                      )}
                    </div>
                  </button>

                  {index < MONEY_PATH_STEPS.length - 1 && (
                    <div className="flex justify-center">
                      <ArrowDown
                        className="w-5 h-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
