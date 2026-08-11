import Container from "./Container";

export default function Opportunity() {
  return (
    <section className="bg-light-gray py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
          Ferramenta sozinha não resolve o problema
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-near-black">
          Ferramentas de IA como Lovable e Claude Code mudaram o quanto um
          site pode ser construído rapidamente — mas sem processo, IA produz
          sites rápidos e genéricos, ou refinamento sem direção. A
          oportunidade real está em unir as duas coisas: um processo
          comercial e técnico estruturado, com as ferramentas certas em cada
          etapa.
        </p>
      </Container>
    </section>
  );
}
