import Container from "./Container";

const bonuses = [
  "Material de precificação: lógica de precificação por valor + tabela de referência de preços de serviços.",
  "Material de prospecção e fechamento de vendas.",
  "Checklists específicos de cada etapa do método, além do checklist geral.",
  "Modelo de proposta comercial e modelo de contrato simplificado, prontos para adaptar.",
];

export default function Bonus() {
  return (
    <section className="bg-light-gray py-16 sm:py-20">
      <Container className="max-w-3xl">
        <span className="inline-flex items-center rounded-full bg-green px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Bônus
        </span>
        <h2 className="mt-4 font-heading text-2xl font-semibold text-navy sm:text-3xl">
          Incluído no mesmo produto, sem custo adicional
        </h2>
        <ul className="mt-8 space-y-4">
          {bonuses.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1 text-green" aria-hidden>
                ✓
              </span>
              <span className="text-base leading-relaxed text-near-black">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
