// Todas as informações que aparecem no site ficam aqui.

export const dados = {
  nome: 'Claudete Soares',
  profissao: 'Terapeuta',
  whatsapp: '5518996007466',
  whatsappVisivel: '(18) 99600-7466',
  municipio: 'Andradina',
  uf: 'SP',
  horario: { texto: 'Segunda a sexta, das 8h às 16h30', abre: '08:00', fecha: '16:30' },
  plataforma: 'Por WhatsApp, Google Meet ou Zoom.',
  mensagem: 'Olá, Claudete. Vim pelo site e gostaria de saber sobre horários.',
  email: 'claudetesoaressp@gmail.com',
  instagram: 'https://www.instagram.com/terapeuta_claudete_soares',
  facebook: 'https://www.facebook.com/share/1D6MHxtxcw/',
  aplicativo: 'https://pausa-interna.vercel.app/',

  historia: 'Sempre tive prazer e amor em ajudar as pessoas. Nesta profissão me sinto realizada e muito feliz, ajudando cada pessoa a destravar a mente.',
  rua: 'Rua Alexandre Salomão, 719',
  bairro: 'Vila Passarelli',
  cep: '16900-075',
  perfilGoogle: 'https://www.google.com/maps/place/Claudete+Soares+Terapeuta/data=!4m2!3m1!1s0x0:0x6d2735282f84ce9',
};

export const cidade = `${dados.municipio} (${dados.uf})`;
export const endereco = `${dados.rua}, ${dados.bairro}`;
export const linkWhatsapp = `https://wa.me/${dados.whatsapp}?text=${encodeURIComponent(dados.mensagem)}`;
