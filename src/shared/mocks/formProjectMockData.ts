import { RecentFormItemData } from "../../features/form/types/form.item.types";
import { AssignedProjectItemData } from "../../features/projects/types/project.item.types";

/**
 * Simula GET /forms/recent
 * Limitado a 4 registros — backend já ordena por lastEditedAt desc.
 */
export const recentFormsMock: RecentFormItemData[] = [
    {
        formId: "form-1",
        title: "Avaliação Técnica",
        eventId: "event-3",
        eventName: "Olimpíada de Matemática",
        fieldCount: 12,
        lastEditedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    },
    {
        formId: "form-2",
        title: "Critérios de Inovação",
        eventId: "event-1",
        eventName: "Feira de Ciências 2024",
        fieldCount: 8,
        lastEditedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    },
    {
        formId: "form-3",
        title: "Apresentação Oral",
        eventId: "event-1",
        eventName: "Feira de Ciências 2024",
        fieldCount: 6,
        lastEditedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        formId: "form-4",
        title: "Ficha de Avaliação Geral",
        eventId: "event-5",
        eventName: "Hackathon Inovação",
        fieldCount: 15,
        lastEditedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

/**
 * Simula GET /projects/assigned
 *
 * Para avaliador: projetos atribuídos a ele individualmente.
 * Para admin/gerente: todos os projetos do evento ativo com
 *   contagem de avaliações — visão gerencial.
 */
export const assignedProjectsMock: AssignedProjectItemData[] = [
    {
        projectId: "proj-1",
        projectName: "Robô Seguidor de Linha",
        eventId: "event-3",
        eventName: "Olimpíada de Matemática",
        status: "submitted",
        completedEvaluations: 0,
        totalEvaluations: 3,
        assignedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        projectId: "proj-2",
        projectName: "Estação Meteorológica IoT",
        eventId: "event-3",
        eventName: "Olimpíada de Matemática",
        status: "submitted",
        completedEvaluations: 3,
        totalEvaluations: 3,
        assignedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        projectId: "proj-3",
        projectName: "Filtro de Água Sustentável",
        eventId: "event-3",
        eventName: "Olimpíada de Matemática",
        status: "not_presented",
        completedEvaluations: 0,
        totalEvaluations: 3,
        assignedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        projectId: "proj-4",
        projectName: "App de Acessibilidade",
        eventId: "event-1",
        eventName: "Feira de Ciências 2024",
        status: "submitted",
        completedEvaluations: 0,
        totalEvaluations: 2,
        assignedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        projectId: "proj-5",
        projectName: "Horta Vertical Automatizada",
        eventId: "event-1",
        eventName: "Feira de Ciências 2024",
        status: "not_presented",
        completedEvaluations: 0,
        totalEvaluations: 4,
        assignedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
];