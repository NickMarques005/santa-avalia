import React from "react";
import styles from "./ActivityScopeTag.module.scss";
import { ActivityScopeTagProps } from "./types";
import { eventActivityScopeLabelMap } from "@/features/activities/constants/event-activity-scope.map.labels";
import {
  DEFAULT_ICON_INFO,
  eventActivityScopeIconMap,
} from "@/features/activities/constants/activity.map.icons";

// Etiqueta do escopo da atividade (Projeto, Formulário, Tarefa…), tingida com a
// mesma cor âncora do ícone daquele escopo no resto do app.
const ActivityScopeTag: React.FC<ActivityScopeTagProps> = ({ scope }) => {
  const key = scope ?? "default";
  const { color } = eventActivityScopeIconMap[key] ?? DEFAULT_ICON_INFO;

  return (
    <span
      className={styles.tag}
      style={{ "--tag-color": color } as React.CSSProperties}
    >
      {eventActivityScopeLabelMap[key]}
    </span>
  );
};

export default ActivityScopeTag;
