import { PROCESS_STEPS } from '../data/landingData';

export function ProcessSection() {
  return (
    <section
      id="processo"
      className="py-16 md:py-20 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            Como Funciona (Em <span className="tabular-nums">3</span> Etapas Simples)
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Você não precisa parar a operação da sua empresa para o projeto sair do papel. Nós conduzimos tudo em <span className="tabular-nums">8</span> dias:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.id}
              className={`h-full bg-surface-container rounded-lg p-gutter-lg flex flex-col gap-gutter-md border ${
                step.highlighted ? 'border-primary/40' : 'border-outline'
              }`}
            >
              <span className="font-label text-[13px] leading-[18px] font-semibold text-primary tabular-nums">
                {step.timeframe}
              </span>
              <h3 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant text-pretty">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
