import {
  BarChart3,
  FileEdit,
  Gauge,
  MessageCircle,
  Rocket,
} from 'lucide-react';
import { SCOPE_ITEMS, type ScopeItem } from '../data/landingData';

function renderScopeIcon(icon: ScopeItem['icon']) {
  switch (icon) {
    case 'edit_note':
      return <FileEdit className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case 'speed':
      return <Gauge className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case 'chat':
      return <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className="w-5 h-5 shrink-0" aria-hidden="true" />;
    case 'rocket_launch':
      return <Rocket className="w-5 h-5 shrink-0" aria-hidden="true" />;
  }
}

export function ScopeSection() {
  return (
    <section
      id="escopo"
      className="py-16 md:py-20 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            O que está Incluso (Escopo Sem Letras Miúdas)
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Sem surpresas ou cobranças escondidas no meio do projeto. Tudo o que você precisa para colocar seu canal de vendas no ar já faz parte da entrega:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SCOPE_ITEMS.map((item) => (
            <article
              key={item.id}
              className={`h-full bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm ${
                item.wide ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center gap-gutter-sm text-primary">
                {renderScopeIcon(item.icon)}
                <h3 className="font-title text-[18px] leading-[24px] font-bold text-on-surface">
                  {item.title}
                </h3>
              </div>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                {item.id === 'design' ? (
                  <>
                    Páginas leves, adaptadas para celular (onde está mais de{' '}
                    <span className="tabular-nums">85%</span> do tráfego) e carregamento instantâneo.
                  </>
                ) : (
                  item.description
                )}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
