import Container from "./Container";

export default function Problem() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
          Cada projeto novo recomeça do zero
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-near-black">
          Se você já entrega sites para clientes, provavelmente reconhece
          esta rotina: a mesma estrutura de página reescrita à mão. Os mesmos
          ajustes de responsividade corrigidos &ldquo;no olho&rdquo;, um
          breakpoint de cada vez. A mesma negociação de escopo reinventada a
          cada cliente, porque não existe um processo documentado por trás.
          E, no meio disso, prazos que se alongam — não porque o trabalho
          seja mais difícil, mas porque não há um fluxo repetível sustentando
          a velocidade.
        </p>
      </Container>
    </section>
  );
}
