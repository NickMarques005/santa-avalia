import { Activity } from "../../features/activities/types/activity.types";

export const mockActivities: Activity[] = [
  {
    id: "a1",
    type: "form_published",
    title: "Formulário 'Projeto X' publicado",
    description: "Publicado por Joana",
    createdAt: "2025-08-10T10:00:00Z",
    actorName: "Joana",
  },
  {
    id: "a2",
    type: "task_assigned",
    title: "Tarefa atribuída: Revisar avaliações - Projeto Y",
    description: "Prazo em 3 dias",
    createdAt: "2025-08-09T09:30:00Z",
    actorName: "Coordenador",
  },
  {
    id: "a3",
    type: "report_generated",
    title: "Relatório 'Resultados - Semana 32' pronto",
    createdAt: "2025-08-08T18:23:00Z",
    actorName: "Sistema",
  },
  {
    id: "a4",
    type: "import_finished",
    title: "Importação de CSV finalizada para Avaliações",
    createdAt: "2025-08-07T15:00:00Z",
    actorName: "Migração",
  },
];
