import Container from "./Container";

export default function Disclaimer() {
  return (
    <section className="bg-light-gray py-12">
      <Container className="max-w-3xl">
        <div className="flex gap-4 rounded-xl border-l-4 border-amber bg-white p-6 shadow-[0_8px_24px_rgba(15,41,66,0.08)]">
          <span className="text-xl text-amber" aria-hidden>
            !
          </span>
          <div>
            <h2 className="font-heading text-base font-semibold text-amber">
              Aviso importante
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-near-black">
              Este material não garante clientes, renda ou resultado
              comercial de qualquer tipo. O método ensina um processo
              comercial e técnico e fornece artefatos prontos para uso — o
              resultado depende de execução, mercado e contexto de cada
              profissional, fatores fora do controle de qualquer material
              educacional. O modelo de contrato (Anexo F) é educacional e não
              substitui orientação jurídica profissional.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
