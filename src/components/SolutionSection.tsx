import { SOLUTION_PILLARS } from '../data/landingData';

export function SolutionSection() {
  return (
    <section id="solucao" className="py-16 md:py-20 border-b border-outline">
      <div className="max-w-6xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-3xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-extrabold tracking-[-0.015em] text-on-surface text-balance">
            A Solução: O Sistema de 2 Páginas + Anúncios
          </h2>
          <p className="font-body text-[18px] leading-[28px] text-on-surface-variant text-pretty">
            Você não compra peças soltas. Você recebe um ecossistema comercial organizado em <span className="tabular-nums">3</span> pilares que trabalham juntos para fechar vendas.
          </p>
        </div>

        {/* Desktop & Tablet Table */}
        <div className="hidden md:block w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline bg-surface-container-high">
                <th scope="col" className="px-gutter-lg py-gutter-md w-1/4">
                  <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                    Pilar da Entrega
                  </span>
                </th>
                <th scope="col" className="px-gutter-lg py-gutter-md w-3/8">
                  <span className="font-label text-[14px] leading-[18px] font-semibold text-on-surface">
                    Papel no Negócio do Cliente
                  </span>
                </th>
                <th scope="col" className="px-gutter-lg py-gutter-md w-3/8">
                  <span className="font-label text-[14px] leading-[18px] font-semibold text-primary">
                    Benefício Direto
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {SOLUTION_PILLARS.map((item) => (
                <tr key={item.id}>
                  <td className="px-gutter-lg py-gutter-lg align-top">
                    <span className="font-title text-[18px] leading-[24px] font-bold text-on-surface">
                      {item.pillar}
                    </span>
                  </td>
                  <td className="px-gutter-lg py-gutter-lg align-top">
                    <span className="font-body text-[16px] leading-[24px] text-on-surface-variant">
                      {item.role}
                    </span>
                  </td>
                  <td className="px-gutter-lg py-gutter-lg align-top">
                    <span className="font-body text-[16px] leading-[24px] text-on-surface">
                      {item.benefit}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Pillar Cards */}
        <div className="grid grid-cols-1 gap-gutter-md md:hidden">
          {SOLUTION_PILLARS.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container border border-outline rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <h3 className="font-title text-[20px] leading-[28px] font-bold text-on-surface">
                {item.pillar}
              </h3>
              <p className="font-body text-[16px] leading-[24px] text-on-surface-variant">
                {item.role}
              </p>
              <p className="font-body text-[14px] leading-[20px] text-primary pt-gutter-xs border-t border-outline">
                Benefício: {item.benefit}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
