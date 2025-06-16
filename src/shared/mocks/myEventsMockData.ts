import { AcademicEventStructure } from "@shared/types/features/event/event";

export const mockMyEvents: AcademicEventStructure[] = [
    {
        _id: "1",
        name: "Semana Acadêmica Unisanta",
        description: "Apresentações de projetos interdisciplinares.",
        startDate: "2025-06-10T10:00:00.000Z",
        endDate: "2025-06-18T20:00:00.000Z",
        location: "Bloco B",
        image: "",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
            { _id: "02", uid: "02", name: "Carlos", role: "avaliador", email: "carlos@gmail.com" },
            { _id: "03", uid: "03", name: "Eduarda", role: "gerente", email: "eduarda@gmail.com" },
            { _id: "04", uid: "04", name: "Bruno", role: "avaliador", email: "bruno@gmail.com" },
            { _id: "05", uid: "05", name: "Tonynho", role: "avaliador", email: "tonynho@gmail.com" }
        ],
        disciplines: [
            { _id: "d1", name: "Engenharia de Software" },
            { _id: "d2", name: "Inteligência Artificial" }
        ],
        projectIds: ["p1", "p2", "p3"],
        isPublished: true,
        status: "in_progress"
    },
    {
        _id: "2",
        name: "Sketch Evento 1",
        description: "",
        startDate: "2025-06-20T17:00:00.000Z",
        endDate: "2025-06-21T10:00:00.000Z",
        location: "",
        image: "",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" }
        ],
        disciplines: [
            { _id: "d3", name: "Design de Produto" }
        ],
        projectIds: ["p4"],
        isPublished: false,
        status: "upcoming"
    }
];
