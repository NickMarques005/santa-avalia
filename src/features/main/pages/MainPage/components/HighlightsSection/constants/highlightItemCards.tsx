
import { FaBolt, FaRobot, FaRegCommentDots } from 'react-icons/fa';
import type { ReactElement } from 'react';

export interface HighlightCardItem {
    icon:  ReactElement;
    title: string;
    text:  string;
    image: string;
    video: string;
}

const DEMO_VIDEO =
    'https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos/video-demonstracao-santa-avalia-type-1-test.webm?updatedAt=1751900702781';

export const HIGHLIGHT_CARD_ITEMS: HighlightCardItem[] = [
    {
        icon:  <FaBolt />,
        title: 'Experiência Intuitiva',
        text:  'Interface pensada para tornar o processo de avaliação e organização de eventos simples, agradável e produtivo.',
        image: 'https://images.pexels.com/photos/6502328/pexels-photo-6502328.jpeg',
        video: DEMO_VIDEO,
    },
    {
        icon:  <FaRobot />,
        title: 'Automatização de Processos',
        text:  'Relatórios automáticos, cálculos de médias e organização de avaliações sem esforço manual.',
        image: 'https://images.pexels.com/photos/6212801/pexels-photo-6212801.jpeg',
        video: DEMO_VIDEO,
    },
    {
        icon:  <FaRegCommentDots />,
        title: 'Transparência e Feedback',
        text:  'Feedback claro e estruturado para avaliadores e participantes, fortalecendo o desenvolvimento acadêmico.',
        image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg',
        video: DEMO_VIDEO,
    },
];