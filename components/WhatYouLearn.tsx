import Container from "./Container";

const items = [
  "Como estruturar um briefing que elimina reuniões abertas e coleta tudo que é necessário para começar a construir.",
  "Como transformar esse briefing em prompts de construção eficazes no Lovable.",
  "Como usar o Claude Code para refinar, corrigir e preparar um projeto para publicação.",
  "Como fazer controle de qualidade (performance, SEO, responsividade, acessibilidade) antes de qualquer entrega.",
  "Como publicar, configurar domínio e comunicar a entrega de forma profissional.",
  "Como precificar por valor entregue, montar propostas e formalizar cada projeto.",
  "Como prospectar clientes, conduzir a venda, automatizar partes do processo, gerar receita recorrente e construir prova social.",
];

export default function WhatYouLearn() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h2 className="font-heading text-2xl font-semibold text-navy sm:text-3xl">
          O que você vai aprender
        </h2>
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1 text-electric" aria-hidden>
                »
              </span>
              <span className="text-base leading-relaxed text-near-black">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
