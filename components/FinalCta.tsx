import Container from "./Container";
import CtaButton from "./CtaButton";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 sm:py-24">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 font-heading text-[16rem] font-extrabold leading-none text-white/5 select-none"
      >
        »
      </span>
      <Container className="relative max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
          Pronto para transformar seu processo de entrega de sites?
        </h2>
        <p className="mt-4 text-lg text-light-gray">
          Método completo, artefatos prontos, R$ 47,00 de investimento.
        </p>
        <div className="mt-8">
          <CtaButton
            href="https://pay.kiwify.com.br/R7a3uqa"
            variant="primary-on-dark"
          >
            Sim, quero o Método Site Express
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
