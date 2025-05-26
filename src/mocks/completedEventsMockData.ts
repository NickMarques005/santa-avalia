import { EventStructure } from "@/types/features/event/EventTypes";

export const mockCompletedEvents: EventStructure[] = [
    {
        id: "1",
        name: "Semana de Engenharia 2024",
        description: "Evento com apresentações de projetos e palestras técnicas.",
        startDate: "2025-11-20T14:00:00.000Z",
        endDate: "2025-11-20T18:00:00.000Z",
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
            {
                id: "d1",
                name: "Engenharia de Software",
                projects: [
                    {
                        id: "p1",
                        name: "Sistema de Gestão Hospitalar",
                        description: "Aplicação para otimizar processos hospitalares.",
                        groupMembers: [
                            { id: "gm1", name: "Lucas Silva", email: "lucas@aluno.unisanta.br" },
                            { id: "gm2", name: "Juliana Costa", email: "juliana@aluno.unisanta.br" }
                        ]
                    },
                    {
                        id: "p2",
                        name: "Plataforma de Educação Inclusiva",
                        description: "Ferramenta para apoio no ensino de alunos com necessidades especiais.",
                        groupMembers: [
                            { id: "gm3", name: "Marcos Lima", email: "marcos@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    },
    {
        id: "2",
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
            {
                id: "d2",
                name: "Inteligência Artificial",
                projects: [
                    {
                        id: "p3",
                        name: "Classificador de Doenças com IA",
                        description: "Modelo de machine learning para diagnósticos médicos.",
                        groupMembers: [
                            { id: "gm4", name: "Rafael Souza", email: "rafael@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    },
    {
        id: "3",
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
            {
                id: "d3",
                name: "Redes de Computadores",
                projects: [
                    {
                        id: "p4",
                        name: "Sistema de Monitoramento de Rede",
                        description: "Ferramenta para análise e monitoramento de tráfego de rede.",
                        groupMembers: [
                            { id: "gm5", name: "Thiago Almeida", email: "thiago@aluno.unisanta.br" },
                            { id: "gm6", name: "Beatriz Nunes", email: "beatriz@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    },
    {
        id: "4",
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
            {
                id: "d4",
                name: "Desenvolvimento Web",
                projects: [
                    {
                        id: "p5",
                        name: "Marketplace Sustentável",
                        description: "Plataforma para venda e troca de produtos ecológicos.",
                        groupMembers: [
                            { id: "gm7", name: "Larissa Melo", email: "larissa@aluno.unisanta.br" },
                            { id: "gm8", name: "Pedro Santos", email: "pedro@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    },
    {
        id: "5",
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
            {
                id: "d5",
                name: "Internet das Coisas (IoT)",
                projects: [
                    {
                        id: "p6",
                        name: "Smart Garden",
                        description: "Sistema inteligente de irrigação para hortas urbanas.",
                        groupMembers: [
                            { id: "gm9", name: "João Victor", email: "joao@aluno.unisanta.br" },
                            { id: "gm10", name: "Camila Rocha", email: "camila@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    },
    {
        id: "6",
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
            {
                id: "d6",
                name: "Segurança da Informação",
                projects: [
                    {
                        id: "p7",
                        name: "Firewall Inteligente",
                        description: "Sistema que detecta e bloqueia ameaças em tempo real.",
                        groupMembers: [
                            { id: "gm11", name: "Sofia Lima", email: "sofia@aluno.unisanta.br" },
                            { id: "gm12", name: "Henrique Alves", email: "henrique@aluno.unisanta.br" }
                        ]
                    }
                ]
            }
        ],
        isPublished: true,
        status: "completed"
    }
];
