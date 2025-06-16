import { NotificationStructure } from "@shared/types/features/notification/notification";

export const mockNotifications: NotificationStructure[] = [
    {
        id: "1",
        title: "Nova mensagem em formulário",
        new: true,
        message: "Lucas enviou uma nova mensagem no formulário 'Avaliação Final'.",
        properties: {
            type: "form",
            content: {
                formId: "form123",
                formTitle: "Avaliação Final",
                action: "message",
                sender: { _id: "u1", name: "Lucas", avatar: "", role: "gerente" },
                messagePreview: "Oi, você pode revisar a seção 2?",
                redirectTo: "/forms/form123/chat",
            },
        },
        createdAt: "2025-05-21T10:00:00Z",
    },
    {
        id: "2",
        title: "Convite para colaborar",
        new: true,
        message: "Você foi convidado para colaborar no formulário 'Projeto Integrador'.",
        properties: {
            type: "form",
            content: {
                formId: "form456",
                formTitle: "Projeto Integrador",
                action: "member_invite",
                invite: {
                    senderId: "sender134",
                    senderName: "Maria",
                    senderAvatar: "",
                    senderRole: "gerente"
                },
                redirectTo: "/forms/form456",
            },
        },
        createdAt: "2025-05-20T18:01:00Z",
    },
    {
        id: "3",
        title: "Alteração no formulário",
        new: false,
        message: "Eduardo atualizou o formulário 'Ficha de Avaliação'.",
        properties: {
            type: "form",
            content: {
                formId: "form789",
                formTitle: "Ficha de Avaliação",
                action: "edit",
                sender: { _id: "u2", name: "Eduardo", avatar: "", role: "administrador" },
                changedFields: ["Critério 1", "Observações"],
                redirectTo: "/forms/form789",
            },
        },
        createdAt: "2025-05-20T13:00:00Z",
    },
    {
        id: "4",
        title: "Nova versão disponível",
        new: false,
        message: "Versão 2.3 foi lançada com correções importantes.",
        properties: {
            type: "update",
            content: {
                version: "2.3",
                changelogUrl: "/changelog/v2.3",
                important: true,
                redirectTo: "/changelog/v2.3",
            },
        },
        createdAt: "2025-05-19T08:30:00Z",
    },
    {
        id: "5",
        title: "Nova mensagem no chat",
        new: true,
        message: "João enviou uma nova mensagem no chat do projeto 'TCC'.",
        properties: {
            type: "chat",
            content: {
                conversationId: "conv001",
                sender: { _id: "u3", name: "João", avatar: "", role: "avaliador" },
                messagePreview: "Você viu a última atualização do grupo?",
                redirectTo: "/chat/conv001",
            },
        },
        createdAt: "2025-05-21T11:00:00Z",
    },
    {
        id: "6",
        title: "Novo evento agendado",
        new: true,
        message: "Evento 'Banca Final' foi agendado para 25 de junho.",
        properties: {
            type: "event",
            content: {
                eventId: "event001",
                eventName: "Banca Final",
                eventDate: "2025-06-25T14:00:00Z",
                eventLocation: "Auditório 2",
                redirectTo: "/events/event001",
            },
        },
        createdAt: "2025-05-19T09:30:00Z",
    },
    {
        id: "7",
        title: "Solicitação de participação pendente",
        new: false,
        message: "Sua solicitação para participar do evento 'Semana Acadêmica' está pendente.",
        properties: {
            type: "solicitation",
            content: {
                solicitationId: "sol001",
                solicitationStatus: "pending",
                redirectTo: "/solicitations/sol001",
            },
        },
        createdAt: "2025-05-18T16:45:00Z",
    },
    {
        id: "8",
        title: "Atualização menor disponível",
        new: false,
        message: "Versão 2.3.1 está disponível com pequenas melhorias.",
        properties: {
            type: "update",
            content: {
                version: "2.3.1",
                changelogUrl: "/changelog/v2.3.1",
                important: false,
                redirectTo: "/changelog/v2.3.1",
            },
        },
        createdAt: "2025-05-17T07:10:00Z",
    }
];