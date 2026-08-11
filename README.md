# Método Site Express — Página de Vendas

Landing page oficial do produto **Método Site Express**, construída com Next.js 16 (App Router), TypeScript e Tailwind CSS v4. Copy, cores e tipografia seguem `09-Pagina-de-Vendas/`, `08-Comercial/` e `01-Identidade-do-Produto/Identidade-Visual-Final.md` na raiz do projeto Método Site Express.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run build
npm run start
```

## Estrutura

- `app/page.tsx` — monta as seções da landing page, na ordem definida em `Estrutura-Visual.md`.
- `components/` — um componente por seção (Hero, Problema, Preço, FAQ etc.).
- `app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx` — favicon e imagem de compartilhamento, gerados a partir da paleta oficial da marca.
- `public/` — capa do e-book e logotipo final (`14-Producao-Final/Assets/`).

## Pendência conhecida

Todos os botões de CTA apontam para `#checkout` (placeholder). Substituir pelo link real de checkout da Kiwify assim que disponível — buscar e substituir `href="#checkout"` em `components/`.

## Deploy

1. Criar um repositório no GitHub e enviar o conteúdo desta pasta (`17-Pagina-Vendas-Web/`) como raiz do repositório.
2. Importar o repositório na [Vercel](https://vercel.com/new) — o framework Next.js é detectado automaticamente, sem configuração adicional.
3. Após o primeiro deploy, atualizar `metadataBase` em `app/layout.tsx` com o domínio final (hoje aponta para um domínio placeholder da Vercel).
4. Substituir os links `#checkout` pelo link real de checkout antes de divulgar a página.
