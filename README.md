# Site da terapeuta Claudete Soares

Site estático feito com [Astro](https://astro.build). Sem banco de dados, sem login e sem formulário: o contato acontece pelo WhatsApp.

## Rodar no computador

Precisa do Node 22.

```
npm install
npm run dev
```

## Gerar o site

- `npm run build`: versão final, na pasta `dist`. Só é gerada com todos os campos de `src/dados.ts` preenchidos.
- `npm run build:previa`: versão de conferência.

## Onde mudar cada coisa

| O que | Onde |
|---|---|
| Telefone, e-mail, redes, cidade e respostas | `src/dados.ts` |
| Textos da página inicial | `src/componentes/` |
| Lista de temas (Ansiedade, Casal, Alta performance) | `src/temas.ts` |
| Textos das outras páginas | `src/pages/`, uma pasta por endereço |
| Cores e tamanhos de letra | `src/estilos/global.css` |
| Foto da abertura | `src/fotos/claudete.png` |
| Ordem das partes na página inicial | `src/pages/index.astro` |

A foto é diminuída e convertida na hora de gerar o site. Para trocar, basta substituir o arquivo pelo mesmo nome.

## Ramo visual-novo

O `vercel.json` deste ramo desliga a publicação automática dele na Vercel. O site no ar continua saindo da `main`.
