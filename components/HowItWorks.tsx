import Container from "./Container";

const steps = [
  {
    title: "Diagnóstico",
    description:
      "Um briefing estruturado, não uma reunião aberta, que coleta exatamente o necessário para começar.",
  },
  {
    title: "Construção",
    description:
      "A primeira versão do site é gerada no Lovable, a partir de um prompt estruturado derivado do briefing.",
  },
  {
    title: "Refinamento",
    description:
      "O Claude Code corrige, personaliza e ajusta detalhes técnicos que a construção inicial não resolve sozinha.",
  },
  {
    title: "Controle de qualidade",
    description:
      "Uma auditoria de performance, SEO, responsividade e acessibilidade antes de qualquer entrega.",
  },
  {
    title: "Entrega",
    description:
      "Publicação, configuração de domínio e comunicação formal ao cliente, com critério objetivo de aprovação.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-light-gray py-16 sm:py-20">
      <Container>
        <h2 className="text-center font-heading text-2xl font-semibold text-navy sm:text-3xl">
          Como funciona
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base text-medium-gray">
          Cinco etapas, do primeiro contato do cliente até a publicação do
          site.
        </p>
        <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-border-gray bg-white p-6 shadow-[0_8px_24px_rgba(15,41,66,0.08)]"
            >
              <span className="font-heading text-3xl font-extrabold text-electric">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-heading text-lg font-medium text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
