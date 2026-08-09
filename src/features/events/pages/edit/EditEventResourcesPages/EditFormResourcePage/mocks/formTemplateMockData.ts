import { EditFormTemplateItem } from "@/shared/types/features/form/form-template-item.types";

const iso = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

// Catálogo de templates de formulário — independente do evento atual,
// mesmo raciocínio de mockDisciplineTemplates (catálogo global aplicado
// via snapshot a qualquer evento).
export const mockFormTemplates: EditFormTemplateItem[] = [
  {
    id: "tpl-form-1",
    title: "Inscrição Completa",
    sectionsCount: 4,
    fieldCount: 12,
    templateAddedBy: { id: "u1", name: "Ana Clara Souza", avatar: "https://i.pravatar.cc/150?img=32", role: "administrador" },
    usageCount: 58,
    updatedAt: iso(2),
  },
  {
    id: "tpl-form-2",
    title: "Avaliação de Trabalho",
    sectionsCount: 5,
    fieldCount: 18,
    templateAddedBy: { id: "u4", name: "Rafael Costa", avatar: "https://i.pravatar.cc/150?img=15", role: "administrador" },
    usageCount: 41,
    updatedAt: iso(5),
  },
  {
    id: "tpl-form-3",
    title: "Feedback de Evento",
    sectionsCount: 3,
    fieldCount: 10,
    templateAddedBy: { id: "u3", name: "Beatriz Almeida", avatar: "https://i.pravatar.cc/150?img=47", role: "administrador" },
    usageCount: 33,
    updatedAt: iso(10),
  },
  {
    id: "tpl-form-4",
    title: "Submissão de Artigos",
    sectionsCount: 4,
    fieldCount: 16,
    templateAddedBy: { id: "u2", name: "Lucas Martins", avatar: "https://i.pravatar.cc/150?img=12", role: "administrador" },
    usageCount: 27,
    updatedAt: iso(14),
  },
];