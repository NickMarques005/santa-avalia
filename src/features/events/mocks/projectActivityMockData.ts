
// Mock temporário — quando o backend expuser o endpoint de atividades,

import { EventActivity } from "@/features/activities/types/activity.types";

// substituir por fetch filtrado por eventId + scope "project".
export const mockProjectActivities: EventActivity[] = [
  {
    id: "act-1",
    activityType: "event",
    kind: "project-created",
    scope: "project",
    eventId: "event-1",
    message: "criou o projeto",
    actorName: "Maria Silva",
    actorAvatarUrl: "https://i.pravatar.cc/64?img=47",
    isRead: false,
    createdAt: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
    resources: { projectId: "proj-1" },
    entity: {
      type: "project",
      label: "App Mobile para Delivery",
      avatarUrl:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=64&h=64&fit=crop",
    },
  },
  {
    id: "act-2",
    activityType: "event",
    kind: "evaluation-published",
    scope: "project",
    eventId: "event-1",
    message: "publicou avaliação",
    actorName: "João Santos",
    actorAvatarUrl: "https://i.pravatar.cc/64?img=12",
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    resources: { projectId: "proj-2", evaluationId: "eval-9" },
    entity: {
      type: "project",
      label: "Sistema de Gestão Acadêmica",
      avatarUrl:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=64&h=64&fit=crop",
    },
  },
  {
    id: "act-3",
    activityType: "event",
    kind: "resource-uploaded",
    scope: "project",
    eventId: "event-1",
    message: "anexou um arquivo",
    actorName: "Ana Costa",
    actorAvatarUrl: "https://i.pravatar.cc/64?img=32",
    isRead: true,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    resources: { projectId: "proj-3", resourceId: "res-4" },
    entity: {
      type: "project",
      label: "Sistema de Monitoramento IoT",
      avatarUrl:
        "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=64&h=64&fit=crop",
    },
  },
  {
    id: "act-4",
    activityType: "event",
    kind: "project-updated",
    scope: "project",
    eventId: "event-1",
    message: "editou o projeto",
    actorName: "Lucas Ferreira",
    actorAvatarUrl: "https://i.pravatar.cc/64?img=15",
    isRead: true,
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    resources: { projectId: "proj-7" },
    entity: {
      type: "project",
      label: "Portal de Eventos",
      avatarUrl:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=64&h=64&fit=crop",
    },
  },
];
