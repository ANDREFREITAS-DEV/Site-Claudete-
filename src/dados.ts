// Todas as informações que aparecem no site ficam aqui.
//
// Um campo com null ainda vai ser preenchido. A versão final
// (npm run build) só é gerada quando não houver nenhum null.
// Na prévia (npm run build:previa), o arquivo local previa/dados.json,
// que não vai para o repositório, pode completar esses campos.

type Texto = string | null;

const base = {
  nome: 'Claudete Soares',
  profissao: 'Terapeuta',
  whatsapp: '5518996007466',
  whatsappVisivel: '(18) 99600-7466',
  mensagem: 'Olá, Claudete. Vim pelo site e gostaria de saber sobre horários.',
  email: 'claudetesoaressp@gmail.com',
  instagram: 'https://www.instagram.com/terapeuta_claudete_soares',
  facebook: 'https://www.facebook.com/share/1D6MHxtxcw/',
  aplicativo: 'https://pausa-interna.vercel.app/',

  cidade: null as Texto,
  avaliacoes: null as Texto,
  registro: null as Texto,
  formacao: null as Texto,
  historia: null as Texto,
  endereco: null as Texto,
  horario: null as Texto,
  plataforma: null as Texto,
  duracao: null as Texto,
  sigilo: null as Texto,
  idades: null as Texto,
  pagamento: null as Texto,
  remarcacao: null as Texto,
};

export type Campo = keyof typeof base;
interface Previa { dados: Partial<typeof base>; avisos: Partial<Record<Campo, string>> }

const modoPrevia = import.meta.env.MODE === 'previa' || import.meta.env.DEV;
const arquivos = import.meta.glob<Previa>('../previa/dados.json', { eager: true, import: 'default' });
const previa = modoPrevia ? Object.values(arquivos)[0] : undefined;

export const dados = { ...base, ...previa?.dados };
export const avisos = previa?.avisos ?? {};

const vazios = Object.entries(dados).filter(([, valor]) => valor === null).map(([campo]) => campo);
if (!modoPrevia && vazios.length > 0) {
  throw new Error(`Preencha em src/dados.ts antes de publicar: ${vazios.join(', ')}`);
}

export const linkWhatsapp = `https://wa.me/${dados.whatsapp}?text=${encodeURIComponent(dados.mensagem)}`;
