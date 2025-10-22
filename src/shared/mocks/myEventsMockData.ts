import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export const mockMyEvents: AcademicEventStructure[] = [
  {
    id: "68867204dddbad4223d8fb01",
    name: "Semana Acadêmica Unisanta",
    description: "Apresentações de projetos interdisciplinares.",
    startDate: "2025-06-10T10:00:00.000Z",
    endDate: "2025-06-18T20:00:00.000Z",
    location: "Bloco B",
    image: "",
    members: [
      { id: "68867204dddbad4223d8fa01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com", username: "ana.001" },
      { id: "68867204dddbad4223d8fa02", uid: "02", name: "Carlos", role: "avaliador", email: "carlos@gmail.com", username: "carlos.002" },
      { id: "68867204dddbad4223d8fa03", uid: "03", name: "Eduarda", role: "gerente", email: "eduarda@gmail.com", username: "eduarda.003" },
      { id: "68867204dddbad4223d8fa04", uid: "04", name: "Bruno", role: "avaliador", email: "bruno@gmail.com", username: "bruno.004" },
      { id: "68867204dddbad4223d8fa05", uid: "05", name: "Tonynho", role: "avaliador", email: "tonynho@gmail.com", username: "tonynho.005" },
    ],
    disciplines: [
      { id: "68867204dddbad4223d8fd01", name: "Engenharia de Software" },
      { id: "68867204dddbad4223d8fd02", name: "Inteligência Artificial" },
    ],
    projectIds: ["p1", "p2", "p3"],
    isPublished: true,
    status: "in_progress",
  },
  {
    id: "68867204dddbad4223d8fb02",
    name: "Sketch Evento 1",
    description: "",
    startDate: "2025-06-20T17:00:00.000Z",
    endDate: "2025-06-21T10:00:00.000Z",
    location: "",
    image: "",
    members: [
      { id: "68867204dddbad4223d8fa01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com", username: "ana.001" },
    ],
    disciplines: [{ id: "68867204dddbad4223d8fd03", name: "Design de Produto" }],
    projectIds: ["p4"],
    isPublished: false,
    status: "upcoming",
  },
];