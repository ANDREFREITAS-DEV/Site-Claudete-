import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://terapeutaclaudete.com.br',
  trailingSlash: 'always',
  image: { responsiveStyles: true, layout: 'constrained' },
  // Estilo e script em arquivos próprios, para a política de segurança da
  // Fase 3 não precisar aceitar nada escrito dentro da página.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
