import { EventStructure } from "@/types/features/event/EventTypes";

export const mockMyEvents: EventStructure[] = [
    {
        id: "1",
        name: "Semana Acadêmica Unisanta",
        description: "Apresentações de projetos interdisciplinares.",
        startDate: "2025-06-10T10:00:00.000Z",
        endDate: "2025-06-18T20:00:00.000Z",
        location: "Bloco B",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
            { _id: "02", uid: "02", name: "Carlos", role: "avaliador", email: "carlos@gmail.com" },
            { _id: "03", uid: "03", name: "Eduarda", role: "gerente", email: "eduarda@gmail.com" },
            { _id: "04", uid: "04", name: "Bruno", role: "avaliador", email: "bruno@gmail.com" },
            { _id: "05", uid: "05", name: "Tonynho", role: "avaliador", email: "tonynho@gmail.com" },
        ],
        disciplines: [
            {
                id: "d1",
                name: "Engenharia de Software",
                projects: [
                    {
                        id: "p1",
                        name: "Sistema de Gestão Hospitalar",
                        description: "Projeto voltado para a gestão de hospitais.",
                        groupMembers: [
                            { id: "gm1", name: "Lucas", email: "lucas@gmail.com" },
                            { id: "gm2", name: "Marina", email: "marina@gmail.com" },
                        ],
                    },
                    {
                        id: "p2",
                        name: "Aplicativo de Saúde Mental",
                        groupMembers: [
                            { id: "gm3", name: "Felipe", email: "felipe@gmail.com" },
                            { id: "gm4", name: "Aline", email: "aline@gmail.com" },
                        ],
                    },
                ],
            },
            {
                id: "d2",
                name: "Inteligência Artificial",
                projects: [
                    {
                        id: "p3",
                        name: "Modelo de Previsão de Consumo de Energia",
                        groupMembers: [
                            { id: "gm5", name: "Rafael", email: "rafael@gmail.com" },
                            { id: "gm6", name: "Juliana", email: "juliana@gmail.com" },
                        ],
                    },
                ],
            },
        ],
        isPublished: true,
        status: "in_progress"
    },
    {
        id: "2",
        name: "Sketch Evento 1",
        startDate: "2025-06-20T17:00:00.000Z",
        endDate: "2025-06-21T10:00:00.000Z",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
        ],
        disciplines: [
            {
                id: "d3",
                name: "Design de Produto",
                projects: [
                    {
                        id: "p4",
                        name: "Projeto de Embalagens Sustentáveis",
                        groupMembers: [
                            { id: "gm7", name: "Fernanda", email: "fernanda@gmail.com" },
                            { id: "gm8", name: "Tiago", email: "tiago@gmail.com" },
                        ],
                    },
                ],
            },
        ],
        isPublished: false,
        status: "upcoming"
    },
];
