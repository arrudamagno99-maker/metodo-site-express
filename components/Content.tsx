import Container from "./Container";

const annexes = [
  { label: "Anexo A", text: "15 prompts prontos para Lovable (genéricos e por nicho)." },
  { label: "Anexo B", text: "20 comandos prontos para Claude Code (refinamento, testes, deploy, integrações, auditorias e qualidade)." },
  { label: "Anexo C", text: "Modelo de briefing de cliente." },
  { label: "Anexo D", text: "Checklist geral de entrega." },
  { label: "Anexo E", text: "Modelo de proposta comercial." },
  { label: "Anexo F", text: "Modelo de contrato simplificado." },
];

export default function Content() {
  return (
    <section className="bg-light-gray py-16 sm:py-20" id="conteudo">
      <Container>
        <h2 className="text-center font-heading text-2xl font-semibold text-navy sm:text-3xl">
          O que está incluído
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border-gray bg-white p-7 shadow-[0_8px_24px_rgba(15,41,66,0.08)] sm:p-9">
            <h3 className="font-heading text-lg font-semibold text-navy">
              Guia principal
            </h3>
            <p className="mt-3 text-base leading-relaxed text-near-black">
              Introdução + 13 capítulos, organizados em 4 partes: Fundamentos
              e Posicionamento, Construção Técnica, Comercial e Operação, e
              Crescimento.
            </p>
            <p className="mt-3 text-sm text-medium-gray">
              Entrega em PDF, com diagramação pensada para leitura em tela e
              impressa.
            </p>
          </div>
          <div className="rounded-2xl border border-border-gray bg-white p-7 shadow-[0_8px_24px_rgba(15,41,66,0.08)] sm:p-9">
            <h3 className="font-heading text-lg font-semibold text-navy">
              Anexos prontos para usar
            </h3>
            <ul className="mt-4 space-y-3">
              {annexes.map((annex) => (
                <li key={annex.label} className="flex gap-3 text-sm">
                  <span className="shrink-0 font-heading font-semibold text-electric">
                    {annex.label}
                  </span>
                  <span className="text-near-black">{annex.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
