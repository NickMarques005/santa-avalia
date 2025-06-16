import { Project } from "@shared/types/features/project/project";

export const mockProjects: Project[] = [
    {
        _id: "p1",
        name: "Sistema de Reservas Online",
        description: "Projeto para desenvolver um sistema de reservas para eventos.",
        groupMembers: [
            { _id: "u10", name: "Alice Ramos", email: "alice@unisanta.br" },
            { _id: "u11", name: "Bruno Santos", email: "bruno@unisanta.br" }
        ],
        eventId: "1",
        disciplineId: "d1",
        grade: "A",
        createdAt: "2025-05-10T10:00:00.000Z",
        updatedAt: "2025-05-15T15:00:00.000Z",
    },
    {
        _id: "p2",
        name: "Aplicativo de Saúde Mental",
        description: "App para auxiliar usuários a monitorar seu bem-estar emocional.",
        groupMembers: [
            { _id: "u12", name: "Carla Nunes", email: "carla@unisanta.br" }
        ],
        eventId: "1",
        disciplineId: "d1",
        grade: "B+",
        createdAt: "2025-04-22T11:00:00.000Z",
    },
    {
        _id: "p3",
        name: "Robô Autônomo para Inspeção",
        description: "Robô com sensores para inspeção automatizada de instalações.",
        groupMembers: [
            { _id: "u13", name: "Diego Lima", email: "diego@unisanta.br" },
            { _id: "u14", name: "Eva Martins", email: "eva@unisanta.br" }
        ],
        eventId: "2",
        disciplineId: "d2",
        grade: "A-",
    },
    {
        _id: "p4",
        name: "Website Portfólio Pessoal",
        description: "Site responsivo para apresentar trabalhos e currículo.",
        groupMembers: [
            { _id: "u15", name: "Felipe Costa", email: "felipe@unisanta.br" }
        ],
        eventId: "2",
        disciplineId: "d3",
        grade: "B",
    },
    {
        _id: "p5",
        name: "Sistema de Monitoramento IoT",
        description: "Sistema para monitorar variáveis ambientais com sensores IoT.",
        groupMembers: [
            { _id: "u16", name: "Gisele Almeida", email: "gisele@unisanta.br" },
            { _id: "u17", name: "Hugo Pereira", email: "hugo@unisanta.br" }
        ],
        eventId: "4",
        disciplineId: "d4",
        grade: "A+",
    }
];

