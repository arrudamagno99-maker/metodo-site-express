import Container from "./Container";

export default function Presentation() {
  return (
    <section className="bg-white py-16 sm:py-20" id="metodo">
      <Container className="max-w-3xl">
        <span className="text-sm font-semibold uppercase tracking-wide text-electric">
          O que é
        </span>
        <h2 className="mt-3 font-heading text-2xl font-semibold text-navy sm:text-3xl">
          O Método Site Express
        </h2>
        <div className="mt-6 rounded-2xl border border-border-gray bg-light-gray p-7 shadow-[0_8px_24px_rgba(15,41,66,0.08)] sm:p-9">
          <p className="text-lg leading-relaxed text-near-black">
            Um fluxo de trabalho fim a fim para produzir sites de
            complexidade baixa a média — institucionais, landing pages,
            portfólios, sites de serviço local — com um processo repetível:
            diagnóstico, construção, refinamento, controle de qualidade e
            entrega. Documenta, passo a passo, como usar o{" "}
            <strong className="font-semibold text-navy">Lovable</strong>{" "}
            para construir rápido e o{" "}
            <strong className="font-semibold text-navy">Claude Code</strong>{" "}
            para refinar, corrigir e profissionalizar o resultado, com todos
            os artefatos prontos (prompts, comandos, modelos) que esse
            processo usa.
          </p>
        </div>
      </Container>
    </section>
  );
}
