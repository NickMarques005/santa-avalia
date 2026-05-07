export interface PaperCardItem {
  videoUrl: string;
  title: string;
  description: string;
  label: string;
  accent: string; // HSL accent color
}

const VIDEO_URL =
  'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm/ik-video.mp4?updatedAt=1751900702781';

export const paperCardItems: PaperCardItem[] = [
  {
    videoUrl: VIDEO_URL,
    label: 'Organização',
    title: 'Projetos Centralizados',
    description:
      'Visualize todas as entregas dos alunos em um ambiente organizado, moderno e intuitivo.',
    accent: 'hsl(344, 72%, 55%)',
  },
  {
    videoUrl: VIDEO_URL,
    label: 'Avaliação',
    title: 'Avalie com Facilidade',
    description:
      'Atribua notas com critérios claros e personalizados, com apenas alguns cliques.',
    accent: 'hsl(344, 82%, 53%)',
  },
  {
    videoUrl: VIDEO_URL,
    label: 'Feedback',
    title: 'Feedback que Engaja',
    description:
      'Comente diretamente sobre cada entrega, promovendo evolução nos projetos.',
    accent: 'hsl(344, 79%, 48%)',
  },
  {
    videoUrl: VIDEO_URL,
    label: 'Histórico',
    title: 'Histórico Inteligente',
    description:
      'Acompanhe notas, comentários e evolução de cada aluno ao longo do tempo.',
    accent: 'hsl(344, 100%, 39%)',
  },
];