import { AcademicEventStructure } from "@shared/types/features/event/event";

export const mockCompletedEvents: AcademicEventStructure[] = [
    {
        _id: "1",
        name: "Semana de Engenharia 2024",
        description: "Evento com apresentações de projetos e palestras técnicas.",
        startDate: "2025-11-20T14:00:00.000Z",
        endDate: "2025-11-21T18:00:00.000Z",
        location: "Auditório Central - Unisanta",
        image: "",
        members: [
            {
                _id: "u1",
                uid: "uid1",
                name: "Ana Clara Souza",
                email: "ana.souza@unisanta.br",
                role: "gerente",
                avatar: ""
            },
            {
                _id: "u2",
                uid: "uid2",
                name: "Carlos Henrique",
                email: "carlos.henrique@unisanta.br",
                role: "avaliador",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d1", name: "Engenharia de Software" }
        ],
        projectIds: ["p1", "p2"],
        isPublished: true,
        status: "completed"
    },
    {
        _id: "2",
        name: "Mostra de TCC 2023",
        description: "Apresentação dos Trabalhos de Conclusão de Curso.",
        startDate: "2025-12-10T10:00:00.000Z",
        endDate: "2025-12-10T14:00:00.000Z",
        location: "Bloco E - Sala 305",
        image: "",
        members: [
            {
                _id: "u3",
                uid: "uid3",
                name: "Fernanda Lima",
                email: "fernanda.lima@unisanta.br",
                role: "gerente",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d2", name: "Inteligência Artificial" }
        ],
        projectIds: ["p3"],
        isPublished: true,
        status: "completed"
    },
    {
        _id: "3",
        name: "Feira de Projetos 2023",
        description: "Exposição dos projetos desenvolvidos pelos alunos ao longo do semestre.",
        startDate: "2025-06-15T09:00:00.000Z",
        endDate: "2025-06-15T11:00:00.000Z",
        location: "Pátio Bloco F",
        image: "",
        members: [
            {
                _id: "u4",
                uid: "uid4",
                name: "Paulo Ricardo",
                email: "paulo.ricardo@unisanta.br",
                role: "gerente",
                avatar: ""
            },
            {
                _id: "u5",
                uid: "uid5",
                name: "Mariana Costa",
                email: "mariana.costa@unisanta.br",
                role: "avaliador",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d3", name: "Redes de Computadores" }
        ],
        projectIds: ["p4"],
        isPublished: true,
        status: "completed"
    },
    {
        _id: "4",
        name: "Semana Acadêmica de Computação 2024",
        description: "Palestras e workshops sobre as tendências da tecnologia.",
        startDate: "2025-09-18T13:00:00.000Z",
        endDate: "2025-09-18T16:00:00.000Z",
        location: "Auditório Bloco D - Unisanta",
        image: "",
        members: [
            {
                _id: "u6",
                uid: "uid6",
                name: "Gabriel Fernandes",
                email: "gabriel.fernandes@unisanta.br",
                role: "gerente",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d4", name: "Desenvolvimento Web" }
        ],
        projectIds: ["p5"],
        isPublished: true,
        status: "completed"
    },
    {
        _id: "5",
        name: "Hackathon Unisanta 2024",
        description: "Maratona de programação para resolver desafios reais.",
        startDate: "2025-08-05T08:00:00.000Z",
        endDate: "2025-08-05T11:00:00.000Z",
        location: "Sala de Inovação - Bloco C",
        image: "",
        members: [
            {
                _id: "u7",
                uid: "uid7",
                name: "Luciana Pereira",
                email: "luciana.pereira@unisanta.br",
                role: "gerente",
                avatar: ""
            },
            {
                _id: "u8",
                uid: "uid8",
                name: "Bruno Oliveira",
                email: "bruno.oliveira@unisanta.br",
                role: "avaliador",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d5", name: "Internet das Coisas (IoT)" }
        ],
        projectIds: ["p6"],
        isPublished: true,
        status: "completed"
    },
    {
        _id: "6",
        name: "Workshop de Segurança Cibernética 2023",
        description: "Oficinas práticas sobre segurança na web e proteção de dados.",
        startDate: "2025-10-12T15:00:00.000Z",
        endDate: "2025-10-12T17:00:00.000Z",
        location: "Lab de Redes - Bloco B",
        image: "",
        members: [
            {
                _id: "u9",
                uid: "uid9",
                name: "Ricardo Martins",
                email: "ricardo.martins@unisanta.br",
                role: "gerente",
                avatar: ""
            }
        ],
        disciplines: [
            { _id: "d6", name: "Segurança da Informação" }
        ],
        projectIds: ["p7"],
        isPublished: true,
        status: "completed"
    }
];
