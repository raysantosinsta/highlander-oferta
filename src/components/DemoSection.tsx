import { useState } from 'react';
import { Check, CheckCircle2, MessageCircle, X, XCircle } from 'lucide-react';
import { AFTER_ITEMS, BEFORE_ITEMS } from '../data/landingData';

type DemoTab = 'oferta' | 'geral';

const CLINIC_SPECIALTIES = [
  {
    id: 'implantes',
    label: 'Implantes',
    detail: 'Planejamento digital 3D e reabilitação oral com carga imediata.',
  },
  {
    id: 'lentes',
    label: 'Lentes e Estética',
    detail: 'Facetas em porcelana ultrafinas com desenho digital do sorriso.',
  },
  {
    id: 'ortodontia',
    label: 'Ortodontia',
    detail: 'Alinhadores transparentes com acompanhamento mensal programado.',
  },
  {
    id: 'sobre',
    label: 'Sobre a Clínica',
    detail: 'Estrutura própria em Campinas com 4 salas e tomografia digital.',
  },
];

export function DemoSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('oferta');
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState<string>('implantes');
  const [simulatedReply, setSimulatedReply] = useState<string | null>(null);

  const selectedSpecialty = CLINIC_SPECIALTIES.find(
    (s) => s.id === selectedSpecialtyId,
  );

  function handleTabChange(tab: DemoTab) {
    setActiveTab(tab);
    setSimulatedReply(null);
  }

  return (
    <section id="demonstracao" className="py-16 md:py-20 border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            Veja na prática: Antes vs. Depois no celular do seu cliente
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Alterne entre os dois modelos abaixo para visualizar como a Página Geral e a Página da Oferta funcionam juntas na tela do empresário e do comprador.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Antes vs Depois */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <article className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-title text-[18px] leading-[24px] font-bold text-error">
                  Antes — Sem Estrutura
                </span>
                <XCircle className="w-5 h-5 text-error shrink-0" aria-hidden="true" />
              </div>
              <ul className="flex flex-col gap-gutter-sm text-on-surface-variant">
                {BEFORE_ITEMS.map((text) => (
                  <li key={text} className="flex items-start gap-gutter-sm">
                    <X
                      className="w-4 h-4 text-error shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-[16px] leading-[24px]">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-surface-container border border-primary/50 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-title text-[18px] leading-[24px] font-bold text-primary">
                  Depois — Com o Pacote Acelerador
                </span>
                <CheckCircle2
                  className="w-5 h-5 text-primary shrink-0"
                  aria-hidden="true"
                />
              </div>
              <ul className="flex flex-col gap-gutter-sm text-on-surface">
                {AFTER_ITEMS.map((text) => (
                  <li key={text} className="flex items-start gap-gutter-sm">
                    <Check
                      className="w-4 h-4 text-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span className="font-body text-[16px] leading-[24px]">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Interactive Mobile Mockup Demo */}
          <div className="lg:col-span-6 bg-surface-container border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-md">
              <span className="font-label text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                Exemplo no Celular (Clínica Modelo)
              </span>
              <div
                className="inline-flex bg-surface rounded-md p-gutter-xs border border-outline gap-1"
                role="tablist"
                aria-label="Alternar prévia das páginas"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-oferta"
                  aria-selected={activeTab === 'oferta'}
                  onClick={() => handleTabChange('oferta')}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-[12px] leading-[16px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    activeTab === 'oferta'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Página da Oferta
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-geral"
                  aria-selected={activeTab === 'geral'}
                  onClick={() => handleTabChange('geral')}
                  className={`px-gutter-md py-gutter-xs rounded-sm font-label text-[12px] leading-[16px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    activeTab === 'geral'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Página Geral
                </button>
              </div>
            </div>

            {/* Phone Screen Preview */}
            <div className="max-w-sm w-full mx-auto bg-surface border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-outline pb-gutter-sm">
                <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface whitespace-nowrap">
                  OdontoPrime · Campinas
                </span>
                <span className="font-label text-[12px] leading-[16px] font-semibold text-primary whitespace-nowrap">
                  {activeTab === 'oferta'
                    ? 'Sem menu · Foco total'
                    : 'Autoridade · Institucional'}
                </span>
              </div>

              {activeTab === 'oferta' ? (
                <div
                  role="tabpanel"
                  aria-labelledby="tab-oferta"
                  className="flex flex-col gap-gutter-md"
                >
                  <h4 className="font-title text-[20px] leading-[28px] font-bold text-on-surface text-balance">
                    Implante Dentário com Planejamento Digital em{' '}
                    <span className="tabular-nums">48h</span>
                  </h4>
                  <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                    Avaliação completa com tomografia no local e condições facilitadas. Sem dor e com garantia vitalícia.
                  </p>
                  <div className="bg-surface-container border border-outline rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                    <span className="font-label text-[12px] leading-[16px] font-semibold text-primary">
                      Atendimento imediato
                    </span>
                    <span className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                      Mais de <span className="tabular-nums">1.400</span> sorrisos reabilitados na região
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSimulatedReply(
                        '“Olá! Vi o anúncio de Implante Dentário da OdontoPrime e quero agendar minha avaliação.”',
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-secondary text-on-primary rounded-md px-gutter-md py-gutter-sm font-label text-[14px] leading-[18px] font-bold transition-colors duration-150 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Agendar avaliação no WhatsApp</span>
                  </button>
                </div>
              ) : (
                <div
                  role="tabpanel"
                  aria-labelledby="tab-geral"
                  className="flex flex-col gap-gutter-md"
                >
                  <h4 className="font-title text-[20px] leading-[28px] font-bold text-on-surface text-balance">
                    Sede Digital: Nossa História, Equipe e Especialidades
                  </h4>
                  <p className="font-body text-[14px] leading-[20px] text-on-surface-variant">
                    Há <span className="tabular-nums">12</span> anos cuidando da saúde bucal com estrutura própria, corpo clínico especializado e tecnologia{' '}
                    <span className="tabular-nums">3D</span>.
                  </p>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    {CLINIC_SPECIALTIES.map((specialty) => {
                      const isActive = selectedSpecialtyId === specialty.id;
                      return (
                        <button
                          key={specialty.id}
                          type="button"
                          onClick={() => {
                            setSelectedSpecialtyId(specialty.id);
                            setSimulatedReply(null);
                          }}
                          className={`text-left rounded-md p-gutter-sm border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            isActive
                              ? 'bg-surface-container-high border-primary/50 text-primary'
                              : 'bg-surface-container border-outline text-on-surface hover:border-outline-variant'
                          }`}
                        >
                          <span className="font-label text-[12px] leading-[16px] font-semibold block truncate">
                            {specialty.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {selectedSpecialty && (
                    <p className="font-body text-[13px] leading-[18px] text-on-surface-variant bg-surface-container border border-outline rounded-md px-gutter-md py-gutter-sm">
                      {selectedSpecialty.detail}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setSimulatedReply(
                        `“Olá! Visitei a página institucional da OdontoPrime e gostaria de informações sobre ${selectedSpecialty?.label ?? 'atendimento'}.”`,
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-gutter-sm bg-surface-container-high hover:bg-surface-container border border-outline-variant text-on-surface rounded-md px-gutter-md py-gutter-sm font-label text-[14px] leading-[18px] font-bold transition-colors duration-150 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Falar com a recepção</span>
                  </button>
                </div>
              )}

              {simulatedReply && (
                <div
                  aria-live="polite"
                  className="bg-primary-container border border-primary/40 rounded-md p-gutter-md flex flex-col gap-1"
                >
                  <span className="font-label text-[12px] leading-[16px] font-semibold text-primary">
                    Simulação de disparo para o WhatsApp da clínica
                  </span>
                  <span className="font-body text-[13px] leading-[18px] text-on-primary-container">
                    {simulatedReply}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
