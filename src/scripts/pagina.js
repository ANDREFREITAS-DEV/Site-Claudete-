// Menu do celular: fecha ao escolher um item, com Esc ou com um toque fora.
const menu = document.querySelector('.menu-celular');
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
});

// Barra "Agendar": só aparece quando nenhum outro botão de agendar está na tela.
const barra = document.querySelector('[data-barra]');
const naTela = new Set();
const olheiro = new IntersectionObserver((itens) => {
  for (const i of itens) i.isIntersecting ? naTela.add(i.target) : naTela.delete(i.target);
  barra.hidden = naTela.size > 0;
});
document.querySelectorAll('[data-botao-inicial], #contato').forEach((e) => olheiro.observe(e));
