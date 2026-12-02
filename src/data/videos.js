import { posterInstitucional, posterRoteiro1, posterRoteiro1Hd, posterRoteiro2, posterRoteiro2Hd } from '../assets';

/* Única fonte de dados da central de vídeos (player, playlist e biblioteca leem daqui).
   Os arquivos ficam em public/assets/videos (URL fixa, fora do bundler).
   Só existem estes conteúdos: não há vídeos de Gameplay nem de Educação ainda. */
export const CATEGORIES = ['Institucional', 'Gameplay', 'Educação', 'Projeto', 'Impacto Social'];

export const VIDEOS = [
  {
    id: 'institucional',
    src: '/assets/videos/crisoman-crisogril.mp4',   // 1920×1080, 1:10 (~88 MB: só é baixado ao clicar em play)
    title: 'Vídeo Institucional',
    desc: 'CRISOMAN + CRISOGIRL apresentam a missão do projeto e o impacto na comunidade de Crisópolis.',
    duration: '1:10',
    category: 'Institucional',
    poster: posterInstitucional,
    posterHd: posterInstitucional,
  },
  {
    id: 'roteiro-1',
    src: '/assets/videos/roteiro_parte_1.mp4',
    title: 'Roteiro · Parte 1',
    desc: 'Primeira parte do roteiro do projeto Crisoverde',
    duration: '0:39',
    category: 'Projeto',
    poster: posterRoteiro1,
    posterHd: posterRoteiro1Hd,
  },
  {
    id: 'roteiro-2',
    src: '/assets/videos/roteiro_2.mp4',
    title: 'Roteiro · Parte 2',
    desc: 'Segunda parte do roteiro do projeto Crisoverde',
    duration: '0:39',
    category: 'Projeto',
    poster: posterRoteiro2,
    posterHd: posterRoteiro2Hd,
  },
  {
    id: 'depoimentos',
    src: '',   // ainda não há vídeo: o player mostra "Vídeo em breve!"
    title: 'Depoimentos da Comunidade',
    listTitle: 'Voz da Comunidade',
    desc: 'Alunos e professores falam sobre o impacto real',
    duration: 'Em breve',
    category: 'Impacto Social',
  },
];

/* Só permite caminhos locais .mp4 — bloqueia qualquer tentativa de injetar uma fonte de vídeo externa. */
export function isSafeLocalVideoPath(path) {
  if (typeof path !== 'string' || !path) return false;
  if (/^https?:\/\//i.test(path)) return false;   // sem URLs absolutas/externas
  if (path.includes('..')) return false;          // sem path traversal
  return /^[a-z0-9/_\-. ]+\.mp4$/i.test(path.trim());
}
