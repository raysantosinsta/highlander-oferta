import { EyeOff, Smartphone, XSquare } from 'lucide-react';
import { BOTTLENECK_CARDS, type BottleneckCard } from '../data/landingData';

function renderBottleneckIcon(icon: BottleneckCard['icon']) {
  switch (icon) {
    case 'smartphone':
      return <Smartphone className="w-5 h-5" aria-hidden="true" />;
    case 'tab_close':
      return <XSquare className="w-5 h-5" aria-hidden="true" />;
    case 'visibility_off':
      return <EyeOff className="w-5 h-5" aria-hidden="true" />;
  }
}

export function BottleneckSection() {
  return (
    <section
      id="gargalo"
      className="py-16 md:py-20 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            Por que impulsionar posts ou ter apenas um site comum não traz retorno?
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Enquanto um web designer entrega só um site bonito que não vende e um gestor manda anúncios para um perfil desorganizado, sua verba escorre por três gargalos:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {BOTTLENECK_CARDS.map((card) => (
            <article
              key={card.id}
              className="h-full bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
            >
              <header className="flex items-start gap-gutter-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-error-container text-error shrink-0">
                  {renderBottleneckIcon(card.icon)}
                </span>
                <h3 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                  {card.title}
                </h3>
              </header>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
