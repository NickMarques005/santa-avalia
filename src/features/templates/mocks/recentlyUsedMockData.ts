import { BaseTemplateItem } from "@/features/templates/types/template-base.types";

// Mock apenas para visualização do slider de "Usados recentemente".
// Não reflete o DTO completo do backend (audit/lifecycle) — só os campos
// que RecentlyUsedTemplateCard realmente consome.
export const recentlyUsedTemplatesMock: BaseTemplateItem[] = [
  {
    type: "form",
    data: {
      id: "ftpl-01",
      title: "Avaliação de Feira de Ciências",
      description: "Rubrica padrão para projetos científicos",
      sectionsCount: 4,
      fieldCount: 18,
      templateAddedBy: {
        id: "u1",
        name: "Marina Costa",
        role: "administrador",
      },
      usageCount: 32,
      updatedAt: "2026-07-28T14:00:00.000Z",
    },
  },
  {
    type: "discipline",
    data: {
      id: "dtpl-01",
      name: "Matemática Aplicada",
      description: "Disciplina padrão do ensino médio",
      isOfficial: true,
      category: "Exatas",
      usageCount: 21,
      lastUsedAt: "2026-07-30T10:00:00.000Z",
    },
  },
  {
    type: "form",
    data: {
      id: "ftpl-02",
      title: "Banca de TCC — Engenharia",
      sectionsCount: 6,
      fieldCount: 24,
      templateAddedBy: {
        id: "u2",
        name: "Roberto Alves",
        role: "administrador",
      },
      usageCount: 15,
      updatedAt: "2026-07-25T09:30:00.000Z",
    },
  },
  {
    type: "discipline",
    data: {
      id: "dtpl-02",
      name: "Biologia Molecular",
      isOfficial: false,
      category: "Biológicas",
      usageCount: 8,
      lastUsedAt: "2026-07-20T00:00:00.000Z",
    },
  },
  {
    type: "form",
    data: {
      id: "ftpl-03",
      title: "Avaliação de Pôster Acadêmico",
      description: "Critérios visuais e de conteúdo",
      sectionsCount: 3,
      fieldCount: 12,
      templateAddedBy: {
        id: "u1",
        name: "Marina Costa",
        role: "administrador",
      },
      usageCount: 47,
      updatedAt: "2026-08-01T16:20:00.000Z",
    },
  },
  {
    type: "form",
    data: {
      id: "ftpl-04",
      title: "Avaliação de Artigo Científico",
      sectionsCount: 5,
      fieldCount: 20,
      templateAddedBy: { id: "u3", name: "Juliana Prado", role: "gerente" },
      usageCount: 11,
      updatedAt: "2026-07-15T11:00:00.000Z",
    },
  },
  {
    type: "discipline",
    data: {
      id: "dtpl-03",
      name: "Física Experimental",
      isOfficial: true,
      category: "Exatas",
      usageCount: 19,
      lastUsedAt: "2026-07-29T00:00:00.000Z",
    },
  },
  {
    type: "form",
    data: {
      id: "ftpl-05",
      title: "Avaliação de Startup Júnior",
      description: "Pitch, viabilidade e execução",
      sectionsCount: 4,
      fieldCount: 16,
      templateAddedBy: {
        id: "u4",
        name: "Carlos Menezes",
        role: "administrador",
      },
      usageCount: 6,
      updatedAt: "2026-06-30T08:00:00.000Z",
    },
  },
  {
    type: "discipline",
    data: {
      id: "dtpl-04",
      name: "Química Orgânica",
      isOfficial: false,
      category: "Exatas",
      usageCount: 3,
      lastUsedAt: "2026-06-18T00:00:00.000Z",
    },
  },
  {
    type: "form",
    data: {
      id: "ftpl-06",
      title: "Avaliação de Redação Dissertativa",
      sectionsCount: 2,
      fieldCount: 8,
      templateAddedBy: {
        id: "u2",
        name: "Roberto Alves",
        role: "gerente",
      },
      usageCount: 54,
      updatedAt: "2026-08-03T13:45:00.000Z",
    },
  },
];
