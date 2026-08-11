import Container from "./Container";

const isFor = [
  "Freelancers que já entregam sites e querem um processo mais rápido e mais consistente.",
  "Web designers com demanda de clientes maior do que a capacidade atual de entrega.",
  "Pequenas agências que querem padronizar o processo de produção entre membros da equipe.",
];

const isNotFor = [
  "Quem nunca entregou um site e busca um curso introdutório de programação, design ou uso básico de ferramentas de IA.",
  "Quem busca soluções para projetos de alta complexidade (lojas virtuais completas, sistemas internos, aplicações com lógica de backend complexa).",
  "Quem busca uma promessa de renda ou de captação automática de clientes.",
];

export default function Audience() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Para quem é
            </h2>
            <ul className="mt-6 space-y-4">
              {isFor.map((item) => (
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
          </div>
          <div>
            <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
              Para quem não é
            </h2>
            <ul className="mt-6 space-y-4">
              {isNotFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1 text-medium-gray" aria-hidden>
                    –
                  </span>
                  <span className="text-base leading-relaxed text-medium-gray">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
