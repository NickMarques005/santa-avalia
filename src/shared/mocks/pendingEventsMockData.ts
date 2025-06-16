
import { AcademicEventStructure } from "@shared/types/features/event/event";

const mockPendingEvents: AcademicEventStructure[] = [
  {
    _id: "1",
    name: "Evento 1",
    description: "Evento com apresentações de projetos acadêmicos.",
    startDate: "2025-06-14T17:00:00.000Z",
    endDate: "2025-06-14T20:00:00.000Z",
    location: "Auditório Central - Bloco A",
    image: "",
    isPublished: false,
    members: [
      { _id: "1", uid: "u1", name: "Ana Lima", email: "ana@email.com", role: "administrador", avatar: "" },
      { _id: "2", uid: "u2", name: "Carlos Silva", email: "carlos@email.com", role: "avaliador", avatar: "" },
      { _id: "3", uid: "u3", name: "Bruna Costa", email: "bruna@email.com", role: "avaliador", avatar: "" },
      { _id: "4", uid: "u4", name: "Eduardo Lima", email: "eduardo@email.com", role: "gerente", avatar: "" },
    ],
    disciplines: [],
    projectIds: [],
  },
  {
    _id: "2",
    name: "Evento 2",
    description: "Apresentações focadas em soluções criativas para problemas reais.",
    startDate: "2025-06-21T14:30:00.000Z",
    endDate: "2025-06-21T17:30:00.000Z",
    location: "Sala 204 - Bloco C",
    image: "",
    isPublished: false,
    members: [
      { _id: "5", uid: "u4", name: "Diego Matos", email: "diego@email.com", role: "administrador", avatar: "" },
      { _id: "6", uid: "u5", name: "Luciana Prado", email: "luciana@email.com", role: "avaliador", avatar: "" },
    ],
    disciplines: [],
    projectIds: [],
  },
  {
    _id: "3",
    name: "Evento 3",
    description: "Evento com projetos de diferentes cursos e áreas.",
    startDate: "2025-07-01T10:00:00.000Z",
    endDate: "2025-07-01T12:30:00.000Z",
    location: "Laboratório de Inovação - Bloco E",
    image: "",
    isPublished: false,
    members: [
      { _id: "7", uid: "u6", name: "Fernanda Dias", email: "fernanda@email.com", role: "administrador", avatar: "" },
    ],
    disciplines: [],
    projectIds: [],
  },
];

export default mockPendingEvents;
