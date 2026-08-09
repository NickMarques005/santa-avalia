import { AssignedTaskItemData } from "../../features/tasks/types/task.item.types";

/**
 * Simula GET /tasks/assigned
 * Backend ordena por: incompletas primeiro, depois por dueDate asc.
 * `completed` já vem calculado — frontend não precisa checar status.
 */
export const assignedTasksMock: AssignedTaskItemData[] = [
    {
        id: "task-1",
        title: "Revisar formulário de avaliação técnica",
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "high",
        status: "in_progress",
        completed: false,
    },
    {
        id: "task-2",
        title: "Conferir projetos sem avaliador atribuído",
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "critical",
        status: "todo",
        completed: false,
    },
    {
        id: "task-3",
        title: "Publicar resultado da Feira de Ciências",
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "medium",
        status: "todo",
        completed: false,
    },
    {
        id: "task-4",
        title: "Enviar relatório final ao coordenador",
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // vencida
        priority: "high",
        status: "blocked",
        completed: false,
    },
    {
        id: "task-5",
        title: "Criar template de avaliação para Hackathon",
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        priority: "low",
        status: "done",
        completed: true,
    },
    {
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },
    {
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },{
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },{
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },
    {
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },{
        id: "task-6",
        title: "Validar inscrições da Olimpíada de Matemática",
        dueDate: null,
        priority: "medium",
        status: "done",
        completed: true,
    },
];