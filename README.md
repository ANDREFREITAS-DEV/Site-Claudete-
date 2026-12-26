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
| Foto dela (abertura e Sobre) | `src/fotos/claudete.png` |
| Foto do consultório | `src/fotos/consultorio.jpg` |
| Ordem das partes na página inicial | `src/pages/index.astro` |

A foto é diminuída e convertida na hora de gerar o site. Para trocar, basta substituir o arquivo pelo mesmo nome.

## Google e segurança

| O que | Onde |
|---|---|
| Título e descrição de cada página | No começo do arquivo da página |
| Ficha do consultório para o Google | `src/componentes/FichaGoogle.astro`, com os dados de `src/dados.ts` |
| Mapa do site | `src/pages/sitemap.xml.ts`. Página nova entra sozinha |
| Imagem que aparece ao compartilhar | `public/compartilhar.jpg`, 1200 x 630 |
| Proteções de segurança | `public/_headers`, no formato da Cloudflare |

As proteções não aceitam estilo nem script escrito dentro da página, nem arquivos de outros sites. Para usar um serviço de fora, é preciso liberar o endereço dele no `_headers`. Em outra hospedagem, as mesmas regras vão para a configuração dela.

## Publicação

O site novo sai pela Cloudflare, a partir da `main`, com o `wrangler.jsonc`. Comando de montagem: `npm run build`. Comando de publicação: `npx wrangler deploy`.

O `vercel.json` desliga a publicação automática na Vercel. A versão antiga continua lá, parada como está, até ser desligada.
