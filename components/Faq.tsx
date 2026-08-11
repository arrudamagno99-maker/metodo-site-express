"use client";

import { useState } from "react";
import Container from "./Container";

const faqs = [
  {
    q: "Preciso saber programar?",
    a: "Não é pré-requisito. O método usa o Lovable para construção (via prompt em linguagem natural) e o Claude Code para refinamento (via comandos também em linguagem natural). Entender o básico de como um site é estruturado ajuda, mas não é preciso escrever código do zero.",
  },
  {
    q: "Serve para iniciantes?",
    a: "O material presume que você já entrega sites ou está prestes a começar a entregar — não é um curso introdutório de “o que é um site” ou “como conversar com um cliente pela primeira vez”.",
  },
  {
    q: "Preciso pagar Lovable e Claude Code?",
    a: "Cada ferramenta segue seu próprio modelo de preços, definido pelas respectivas empresas. Verifique planos e condições atuais na documentação oficial de cada uma antes da compra — o Método Site Express ensina como usar as ferramentas, não vende nem controla o acesso a elas.",
  },
  {
    q: "Funciona em Windows e Mac?",
    a: "Sim. Tanto o Lovable (baseado em navegador) quanto o Claude Code (ferramenta de linha de comando) funcionam em Windows, Mac e Linux.",
  },
  {
    q: "Os prompts e comandos estão incluídos?",
    a: "Sim — os 15 prompts do Anexo A e os 20 comandos do Anexo B fazem parte do produto, sem custo adicional.",
  },
  {
    q: "Como vou receber o produto?",
    a: "Entrega digital, imediata após a confirmação do pagamento. O guia principal é em PDF, junto com os arquivos complementares (prompts, comandos e modelos) organizados em pastas.",
  },
  {
    q: "O contrato modelo substitui um advogado?",
    a: "Não. O Anexo F é um modelo educacional e não substitui orientação jurídica profissional — recomenda-se revisão por advogado antes do uso comercial.",
  },
  {
    q: "Posso usar os modelos com meus próprios clientes?",
    a: "Sim — esse é justamente o uso pretendido dos Anexos A a F: adaptar os modelos com os dados de cada projeto seu e aplicá-los com seus próprios clientes.",
  },
  {
    q: "O método garante clientes ou renda?",
    a: "Não. O material ensina um processo comercial e técnico e fornece artefatos prontos para uso — o resultado comercial depende de prospecção real, mercado local e execução, fatores fora do controle de qualquer material educacional.",
  },
  {
    q: "Existe política de reembolso?",
    a: "As condições de reembolso dependem da plataforma de checkout escolhida e serão comunicadas claramente no momento da compra.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 sm:py-20" id="faq">
      <Container className="max-w-3xl">
        <h2 className="text-center font-heading text-2xl font-semibold text-navy sm:text-3xl">
          Perguntas frequentes
        </h2>
        <div className="mt-10 divide-y divide-border-gray border-t border-b border-border-gray">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-heading text-base font-medium text-navy sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className="shrink-0 text-xl text-electric transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-base leading-relaxed text-medium-gray">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
