import Image from "next/image";
import Container from "./Container";
import CtaButton from "./CtaButton";

export default function Hero() {
  return (
    <section className="bg-navy">
      <Container className="grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-28">
        <div>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Site profissional em dias, não semanas — o método que une Lovable
            e Claude Code.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-light-gray sm:text-xl">
            Crie e venda sites profissionais usando Lovable e Claude. Um
            processo comercial e técnico completo, com prompts, comandos e
            modelos prontos — para quem já entrega sites e quer um fluxo mais
            rápido e mais consistente, projeto após projeto.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <CtaButton
              href="https://pay.kiwify.com.br/R7a3uqa"
              variant="primary-on-dark"
            >
              Quero o Método Site Express — R$ 47,00
            </CtaButton>
            <a
              href="#conteudo"
              className="text-sm font-medium text-light-gray underline decoration-medium-gray underline-offset-4 transition hover:text-white"
            >
              Ver o que está incluído
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none">
          <Image
            src="/capa-metodo-site-express.png"
            alt="Capa do e-book Método Site Express"
            width={1055}
            height={1491}
            priority
            className="w-full rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.35)]"
          />
        </div>
      </Container>
    </section>
  );
}
