import Container from "./Container";

const benefits = [
  {
    title: "Menos retrabalho",
    description: "Processo documentado que reduz retrabalho entre projetos.",
  },
  {
    title: "Artefatos testados",
    description:
      "Prompts e comandos prontos, testados na prática de construção e refinamento de sites.",
  },
  {
    title: "Formalização rápida",
    description:
      "Modelos comerciais prontos (proposta, contrato) que economizam tempo de formalização.",
  },
  {
    title: "Critérios objetivos",
    description:
      "Critérios objetivos de “pronto” em cada etapa, reduzindo idas e vindas de revisão sem fim.",
  },
];

const differentiators = [
  {
    title: "Comercial + técnico",
    description:
      "Combina processo comercial e processo técnico — a maioria dos materiais concorrentes cobre só um dos dois lados.",
  },
  {
    title: "Ferramentas específicas",
    description:
      "Lovable e Claude Code, com prompts e comandos prontos, não teoria genérica de “prompt engineering”.",
  },
  {
    title: "Foco em cliente real",
    description: "Foco em entrega para cliente real, não em portfólio pessoal.",
  },
  {
    title: "Modelos comerciais prontos",
    description: "Proposta e contrato prontos, além do conteúdo técnico.",
  },
];

function Grid({
  title,
  items,
}: {
  title: string;
  items: { title: string; description: string }[];
}) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
        {title}
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border-gray bg-white p-6 shadow-[0_8px_24px_rgba(15,41,66,0.08)]"
          >
            <h3 className="font-heading text-base font-medium text-navy">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-medium-gray">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BenefitsDifferentiators() {
  return (
    <section className="bg-light-gray py-16 sm:py-20">
      <Container className="space-y-14">
        <Grid title="Benefícios" items={benefits} />
        <Grid title="Diferenciais" items={differentiators} />
      </Container>
    </section>
  );
}
