import React from "react";
import styles from "./ActivityStatsCard.module.scss";
import { EventActivityScope } from "@/shared/types/features/activity/activity.types";
import { eventActivityScopeIconMap } from "@/shared/constants/component/activity.map.icons";
import { ActivityStatsCardProps } from "./types";
import clsx from "clsx";
interface ScopeOption {
  scope: EventActivityScope;
  label: string;
}
const scopeOptions: ScopeOption[] = [{
  scope: "project",
  label: "Projetos"
}, {
  scope: "evaluation",
  label: "Avaliações"
}, {
  scope: "report",
  label: "Relatórios"
}, {
  scope: "form",
  label: "Formulários"
}, {
  scope: "manage-user",
  label: "Usuários"
}, {
  scope: "form-builder",
  label: "Construtores"
}, {
  scope: "chat",
  label: "Chat"
}, {
  scope: "task",
  label: "Tarefas"
}, {
  scope: "resource",
  label: "Recursos"
}, {
  scope: "event-settings",
  label: "Configurações"
}];
const ActivityStatsCard: React.FC<ActivityStatsCardProps> = ({
  activities,
  className
}) => {
  // Criar mapa de contadores para cada scope
  const scopeCounters = React.useMemo(() => {
    const counters: Record<EventActivityScope, {
      total: number;
      unread: number;
    }> = {} as any;

    // Inicializar todos os scopes com 0
    scopeOptions.forEach(option => {
      counters[option.scope] = {
        total: 0,
        unread: 0
      };
    });

    // Contar atividades por scope
    activities.forEach(activity => {
      const scope = activity.scope || "default";
      if (counters[scope]) {
        counters[scope].total += 1;
        if (!activity.isRead) {
          counters[scope].unread += 1;
        }
      }
    });
    return counters;
  }, [activities]);
  return <div className={clsx(styles.container, className)}>
      <div className={styles.grid}>
        {scopeOptions.map(option => {
        const iconInfo = eventActivityScopeIconMap[option.scope] ?? {
          name: "FaBell",
          bgClass: "customBlue"
        };
        const stats = scopeCounters[option.scope];
        return <div key={option.scope} className={clsx(styles.statCard, styles[iconInfo.bgClass])}>
              <div className={styles.iconContainer}>
                {iconInfo.name && <iconInfo.name size={20} color="currentColor" />}
              </div>
              <div className={styles.info}>
                <span className={styles.label}>{option.label}</span>
                <div className={styles.counts}>
                  <span className={styles.total}>{stats.total}</span>
                  {stats.unread > 0 && <span className={styles.unread}>• {stats.unread} novas</span>}
                </div>
              </div>
            </div>;
      })}
      </div>
    </div>;
};
export default ActivityStatsCard;