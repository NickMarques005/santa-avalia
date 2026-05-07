import { DisciplineItem } from "@/shared/types/features/discipline/discipline.types";

// IDs de eventos batem com publicEventDetailsMockData.ts

// ─── Semana de Tecnologia e Inovação 2025 (a1b2c3d4) ─────────────────────────
const disciplinesSemana: DisciplineItem[] = [
  {
    id: "disc-sti-1",
    name: "Desenvolvimento Web",
    description: "Frontend e backend com tecnologias modernas.",
    imageUrl:
      "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=80&q=70",
  },
  {
    id: "disc-sti-2",
    name: "Inteligência Artificial",
    description: "Machine learning, redes neurais e NLP.",
    imageUrl:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=80&q=70",
  },
  {
    id: "disc-sti-3",
    name: "Banco de Dados",
    description: "SQL, NoSQL e modelagem de dados.",
    imageUrl:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=80&q=70",
  },
  {
    id: "disc-sti-4",
    name: "Engenharia de Software",
    description: "Metodologias ágeis, testes e arquitetura.",
    imageUrl:
      "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?w=80&q=70",
  },
  {
    id: "disc-sti-5",
    name: "Redes de Computadores",
    description: "Protocolos, segurança e infraestrutura.",
    imageUrl: undefined,
  },
  {
    id: "disc-sti-6",
    name: "DevOps & Cloud",
    description: "CI/CD, contêineres e serviços em nuvem.",
    imageUrl:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=80&q=70",
  },
  {
    id: "disc-sti-7",
    name: "Segurança da Informação",
    description: "Criptografia, pentest e boas práticas.",
    imageUrl: undefined,
  },
];

// ─── Hackathon Saúde Digital 2025 (m3n4o5p6) ─────────────────────────────────
const disciplinesHackathon: DisciplineItem[] = [
  {
    id: "disc-hsd-1",
    name: "Desenvolvimento Mobile",
    description: "Apps iOS e Android para saúde.",
    imageUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=80&q=70",
  },
  {
    id: "disc-hsd-2",
    name: "UX/UI Design",
    description: "Experiência do usuário e prototipagem.",
    imageUrl:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=80&q=70",
  },
  {
    id: "disc-hsd-3",
    name: "Inteligência Artificial",
    description: "Diagnósticos e análise preditiva em saúde.",
    imageUrl:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=80&q=70",
  },
  {
    id: "disc-hsd-4",
    name: "Banco de Dados",
    description: "Prontuários eletrônicos e dados clínicos.",
    imageUrl: undefined,
  },
  {
    id: "disc-hsd-5",
    name: "Sistemas Embarcados",
    description: "IoT e dispositivos médicos conectados.",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=80&q=70",
  },
];

// ─── Semana Acadêmica de Administração (u1v2w3x4) ────────────────────────────
const disciplinesAdm: DisciplineItem[] = [
  {
    id: "disc-adm-1",
    name: "Gestão Estratégica",
    description: "Planejamento e tomada de decisão.",
    imageUrl:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=80&q=70",
  },
  {
    id: "disc-adm-2",
    name: "Marketing Digital",
    description: "SEO, mídias sociais e growth hacking.",
    imageUrl:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=80&q=70",
  },
  {
    id: "disc-adm-3",
    name: "Empreendedorismo",
    description: "Startups, pitch e modelo de negócios.",
    imageUrl: undefined,
  },
  {
    id: "disc-adm-4",
    name: "Finanças Corporativas",
    description: "Análise financeira e gestão de riscos.",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=80&q=70",
  },
  {
    id: "disc-adm-5",
    name: "Gestão de Projetos",
    description: "PMI, Scrum e liderança de equipes.",
    imageUrl: undefined,
  },
  {
    id: "disc-adm-6",
    name: "Comportamento Organizacional",
    description: "Cultura, liderança e clima organizacional.",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=80&q=70",
  },
];

// ─── Semana de TI 2024 — 2º Semestre (s5t6u7v8) ──────────────────────────────
const disciplinesTI2024: DisciplineItem[] = [
  {
    id: "disc-ti24-1",
    name: "Redes de Computadores",
    description: "Topologias, protocolos e troubleshooting.",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=80&q=70",
  },
  {
    id: "disc-ti24-2",
    name: "Segurança da Informação",
    description: "Pentest, criptografia e LGPD.",
    imageUrl:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=80&q=70",
  },
  {
    id: "disc-ti24-3",
    name: "Cloud Computing",
    description: "AWS, Azure e arquiteturas distribuídas.",
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=80&q=70",
  },
  {
    id: "disc-ti24-4",
    name: "Desenvolvimento de Software",
    description: "Boas práticas, padrões e clean code.",
    imageUrl:
      "https://images.unsplash.com/photo-1587620962725-abab19836100?w=80&q=70",
  },
  {
    id: "disc-ti24-5",
    name: "Infraestrutura de TI",
    description: "Virtualização, servidores e storage.",
    imageUrl: undefined,
  },
  {
    id: "disc-ti24-6",
    name: "Banco de Dados Avançado",
    description: "Tuning, replicação e big data.",
    imageUrl:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=80&q=70",
  },
  {
    id: "disc-ti24-7",
    name: "DevOps & Automação",
    description: "Pipelines, IaC e monitoramento.",
    imageUrl: undefined,
  },
  {
    id: "disc-ti24-8",
    name: "Programação Mobile",
    description: "React Native e Flutter.",
    imageUrl:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=80&q=70",
  },
];

// ─── Map: eventId → disciplinas ──────────────────────────────────────────────
export const mockDisciplinesByEvent: Record<string, DisciplineItem[]> = {
  a1b2c3d4: disciplinesSemana,
  m3n4o5p6: disciplinesHackathon,
  u1v2w3x4: disciplinesAdm,
  s5t6u7v8: disciplinesTI2024,
};

export async function mockFetchDisciplinesByEvent(
  eventId: string,
): Promise<DisciplineItem[]> {
  await new Promise((r) => setTimeout(r, 900));
  return mockDisciplinesByEvent[eventId] ?? [];
}
