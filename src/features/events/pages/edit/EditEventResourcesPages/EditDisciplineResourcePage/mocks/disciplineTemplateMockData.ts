import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";


const iso = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

// Catálogo de templates sugeridos — independente do evento atual, por
// isso não entra em eventResourcesMockData.ts (que é escopado ao evento
// "Feira de Ciências 2025"). Templates são globais ao catálogo, aplicados
// via snapshot a qualquer evento (ver RDN de Disciplinas, seção 4.3.a).
export const mockDisciplineTemplates: TemplateDiscipline[] = [
  {
    id: "tpl-disc-1",
    name: "UX/UI Design",
    description: "Design de interfaces e experiência do usuário",
    isTemplate: true,
    isOfficial: true,
    usageCount: 42,
    lastUsedAt: iso(3),
    createdAt: iso(200),
    updatedAt: iso(3),
  },
  {
    id: "tpl-disc-2",
    name: "Gestão de Projetos",
    description: "Metodologias e práticas de gerenciamento",
    isTemplate: true,
    isOfficial: true,
    usageCount: 35,
    lastUsedAt: iso(7),
    createdAt: iso(200),
    updatedAt: iso(7),
  },
  {
    id: "tpl-disc-3",
    name: "Ciência de Dados",
    description: "Análise estatística e aprendizado de máquina",
    isTemplate: true,
    isOfficial: true,
    usageCount: 28,
    lastUsedAt: iso(1),
    createdAt: iso(180),
    updatedAt: iso(1),
  },
  {
    id: "tpl-disc-4",
    name: "Segurança da Informação",
    description: "Fundamentos de cibersegurança e proteção de dados",
    isTemplate: true,
    isOfficial: true,
    usageCount: 19,
    lastUsedAt: iso(15),
    createdAt: iso(150),
    updatedAt: iso(15),
  },
  {
    id: "tpl-disc-5",
    name: "Robótica",
    description: "Sistemas robóticos e automação",
    isTemplate: true,
    isOfficial: false,
    usageCount: 6,
    lastUsedAt: iso(30),
    createdAt: iso(60),
    updatedAt: iso(30),
  },
];
