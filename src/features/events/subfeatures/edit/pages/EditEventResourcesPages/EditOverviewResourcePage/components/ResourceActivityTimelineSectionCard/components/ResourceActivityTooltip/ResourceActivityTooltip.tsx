import React from "react";
import {
  ResourceActivityAction,
  ResourceActivityChartPoint,
  ResourceActivityEvent,
} from "@/features/events/subfeatures/edit/types/resource/resource-activity.types";
import { ResourceKind } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./ResourceActivityTooltip.module.scss";
import { KIND_GRADIENT, KIND_ICON } from "@/features/events/constants/resourceKindVisuals";

// Descrição natural por combinação kind+action — usado em vez de só
// concatenar "Projeto" + "created", pra soar como uma frase de verdade.
const ACTIVITY_DESCRIPTION: Record<
  ResourceKind,
  Partial<Record<ResourceActivityAction, string>>
> = {
  project: {
    created: "Projeto criado",
    published: "Projeto publicado",
    updated: "Projeto atualizado",
  },
  discipline: {
    created: "Disciplina criada",
    updated: "Disciplina atualizada",
  },
  form: {
    created: "Formulário criado",
    published: "Formulário publicado",
    updated: "Formulário atualizado",
  },
  evaluation: { completed: "Avaliação concluída" },
  report: { generated: "Relatório gerado" },
};

function describeActivity(event: ResourceActivityEvent): string {
  return (
    ACTIVITY_DESCRIPTION[event.kind]?.[event.action] ?? "Atividade registrada"
  );
}

const MAX_VISIBLE_EVENTS = 5;

interface ResourceActivityTooltipProps {
  active?: boolean;
  // Recharts entrega o ponto original completo em payload[0].payload
  payload?: { payload: ResourceActivityChartPoint }[];
}

const ResourceActivityTooltip: React.FC<ResourceActivityTooltipProps> = ({
  active,
  payload,
}) => {
  if (!active || !payload?.length) return null;

  const point = payload[0].payload;
  if (point.count === 0) {
    return (
      <div className={styles.tooltip}>
        <span className={styles.date}>{point.label}</span>
        <p className={styles.emptyText}>Nenhuma atividade registrada.</p>
      </div>
    );
  }

  const visibleEvents = point.events.slice(0, MAX_VISIBLE_EVENTS);
  const hiddenCount = point.events.length - visibleEvents.length;

  return (
    <div className={styles.tooltip}>
      <div className={styles.header}>
        <span className={styles.date}>{point.label}</span>
        <span className={styles.count}>
          {point.count} {point.count === 1 ? "atividade" : "atividades"}
        </span>
      </div>

      <div className={styles.list}>
        {visibleEvents.map((event) => {
          const Icon = KIND_ICON[event.kind];
          return (
            <div key={event.id} className={styles.item}>
              <div
                className={styles.itemIcon}
                style={{ background: KIND_GRADIENT[event.kind] }}
              >
                <Icon size={12} color="#ffffff" />
              </div>
              <div className={styles.itemInfo}>
                <span className={styles.itemTitle}>
                  {describeActivity(event)}
                </span>
                <span className={styles.itemMeta}>
                  {event.resourceName} • {event.actorName}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {hiddenCount > 0 && (
        <span className={styles.moreText}>
          +{hiddenCount} outras atividades
        </span>
      )}
    </div>
  );
};

export default ResourceActivityTooltip;
