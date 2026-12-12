// Textos da home com as cenas. O que já existia continua em homeDesign.ts e em pt.ts/en.ts.
import type { Language } from '@/types/translations';

export interface Fase { chip: string; nome: string; titulo: string; texto: string; link: string; to: string; foto: string; alt: string; l: number; a: number }

interface Textos {
  fases: Fase[];
  fasesRotulo: string;
  milCuidados: { texto: string; idades: string[] };
  sobre: string[];
  fotoAlt: string;
  ampliar: string;
  fechar: string;
  proxima: string;
  inicio: string;
  caminho: [string, string, string];
  minutos: string;
  avaliacoes: number[];
}

const fotos = [
  { to: '/consulta-pre-natal', foto: '/images/doctor/fer-gravida.webp', l: 933, a: 1400 },
  { to: '/consultoria-sono', foto: '/images/clinic/bebe-dormindo.webp', l: 1000, a: 1319 },
  { to: '/servicos', foto: '/images/doctor/fernanda-e-filho-sem-fundo.webp', l: 950, a: 1200 },
  { to: '/pneumologia', foto: '/images/doctor/fer-espacador.webp', l: 930, a: 1400 },
];

const junta = (t: Omit<Fase, 'to' | 'foto' | 'l' | 'a'>[]) => t.map((x, i) => ({ ...x, ...fotos[i] }));

export const textos: Record<Language, Textos> = {
  pt: {
    fasesRotulo: 'Fases',
    fases: junta([
      { chip: 'Gestação', nome: 'Consulta pediátrica pré-natal', titulo: 'Antes de nascer.', texto: 'Tire as dúvidas sobre amamentação, sono e os primeiros dias.', link: 'Consulta pré-natal', alt: 'Dra. Fernanda Kruger grávida, com as mãos na barriga' },
      { chip: 'Sono', nome: 'Sono e rotina do bebê', titulo: 'Na hora de dormir.', texto: 'Um plano de sono e rotina para o bebê e para a família.', link: 'Consultoria do sono', alt: 'Bebê dormindo abraçado a um coelhinho' },
      { chip: 'Consulta', nome: 'Consulta pediátrica', titulo: 'Em cada fase.', texto: 'Crescimento, desenvolvimento e as doenças da infância, de 0 a 12 anos.', link: 'Consulta pediátrica', alt: 'Dra. Fernanda examinando uma criança com o estetoscópio' },
      { chip: 'Respirar', nome: 'Asma, chiado e tosse', titulo: 'Quando o peito chia.', texto: 'Consulta para asma, bronquiolite, tosse que não passa e pneumonias.', link: 'Cuidados respiratórios', alt: 'Dra. Fernanda mostrando a bombinha com espaçador' },
    ]),
    milCuidados: { texto: 'Consultas e acompanhamento do crescimento em todas as fases. Pode incluir as vacinas.', idades: ['Ao nascer', '1 ano', '3 anos', '6 anos', '12 anos'] },
    sobre: ['Médica pediatra e mãe de um menino lindo, que me ensina todos os dias.', 'Uno a formação em Pediatria e Terapia Intensiva Pediátrica à sensibilidade de quem entende os desafios das famílias.'],
    fotoAlt: 'Dra. Fernanda Kruger com o estetoscópio',
    ampliar: 'Ampliar foto',
    fechar: 'Fechar',
    proxima: 'Próxima parte',
    inicio: 'Voltar ao início',
    caminho: ['Metrô Paraíso', '220 m', 'Sala 94'],
    minutos: '3 min a pé',
    avaliacoes: [0, 5, 3],
  },
  en: {
    fasesRotulo: 'Stages',
    fases: junta([
      { chip: 'Pregnancy', nome: 'Prenatal pediatric visit', titulo: 'Before birth.', texto: 'Ask about breastfeeding, sleep and the first days.', link: 'Prenatal visit', alt: 'Dr. Fernanda Kruger pregnant, hands on her belly' },
      { chip: 'Sleep', nome: 'Baby sleep and routine', titulo: 'At bedtime.', texto: 'A sleep and routine plan for the baby and the family.', link: 'Sleep consulting', alt: 'Baby sleeping with a toy bunny' },
      { chip: 'Visit', nome: 'Pediatric visit', titulo: 'At every stage.', texto: 'Growth, development and childhood illnesses, from 0 to 12 years.', link: 'Pediatric visit', alt: 'Dr. Fernanda examining a child with a stethoscope' },
      { chip: 'Breathing', nome: 'Asthma, wheezing and cough', titulo: 'When the chest wheezes.', texto: 'Visits for asthma, bronchiolitis, lasting cough and pneumonia.', link: 'Respiratory care', alt: 'Dr. Fernanda showing an inhaler with a spacer' },
    ]),
    milCuidados: { texto: 'Visits and growth follow-up at every stage. It can include vaccines.', idades: ['Birth', '1 year', '3 years', '6 years', '12 years'] },
    sobre: ['A pediatrician and the mother of a lovely boy who teaches me every day.', 'I bring together training in Pediatrics and Pediatric Intensive Care with the sensitivity of someone who understands what families go through.'],
    fotoAlt: 'Dr. Fernanda Kruger with a stethoscope',
    ampliar: 'Enlarge photo',
    fechar: 'Close',
    proxima: 'Next part',
    inicio: 'Back to top',
    caminho: ['Paraíso subway', '220 m', 'Room 94'],
    minutos: '3 min walk',
    avaliacoes: [0, 5, 3],
  },
};
