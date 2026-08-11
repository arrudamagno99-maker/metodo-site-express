import Container from "./Container";
import CtaButton from "./CtaButton";

export default function Price() {
  return (
    <section className="bg-navy py-16 sm:py-20" id="preco">
      <Container className="max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-electric">
          Acesso ao Método Site Express
        </span>
        <p className="mt-4 font-heading text-5xl font-extrabold text-white sm:text-6xl">
          R$ 47,00
        </p>
        <p className="mt-4 text-base text-light-gray">
          Preço de lançamento. Entrega digital imediata após a confirmação do
          pagamento — PDF do guia principal + arquivos complementares
          (prompts, comandos e modelos).
        </p>
        <div className="mt-8">
          <CtaButton
            href="https://pay.kiwify.com.br/R7a3uqa"
            variant="primary-on-dark"
          >
            Quero o Método Site Express — R$ 47,00
          </CtaButton>
        </div>
      </Container>
    </section>
  );
}
