import React, { useMemo } from "react";
import {
  PiFolderFill,
  PiBookOpenFill,
  PiClipboardTextFill,
  PiStarFill,
  PiChartBarFill,
} from "react-icons/pi";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import styles from "./ResourceReadinessSectionCard.module.scss";
import {
  ResourceKind,
  ResourceReadinessEntry,
} from "@/features/events/types/edit/resource/resource-overview.types";

interface ResourceReadinessSectionCardProps {
  data: ResourceReadinessEntry[];
}

// Ícones sólidos (Phosphor Fill) — mesma linguagem visual usada na tabela
// de recursos (EventResourcesTableColumns), não outline.
const KIND_META: Record<
  ResourceKind,
  { label: string; icon: React.ComponentType<{ size?: number }> }
> = {
  project: { label: "Projetos", icon: PiFolderFill },
  discipline: { label: "Disciplinas", icon: PiBookOpenFill },
  form: { label: "Formulários", icon: PiClipboardTextFill },
  evaluation: { label: "Avaliações", icon: PiStarFill },
  report: { label: "Relatórios", icon: PiChartBarFill },
};

const ResourceReadinessSectionCard: React.FC<ResourceReadinessSectionCardProps> = ({
  data,
}) => {
  const { rows, totalReady, totalAll } = useMemo(() => {
    const rows = data.map((entry) => {
      const total = entry.ready + entry.pending;
      const pct = total > 0 ? Math.round((entry.ready / total) * 100) : 0;
      return { ...entry, total, pct, ...KIND_META[entry.kind] };
    });
    const totalReady = data.reduce((sum, d) => sum + d.ready, 0);
    const totalAll = data.reduce((sum, d) => sum + d.ready + d.pending, 0);
    return { rows, totalReady, totalAll };
  }, [data]);

  const overallPct =
    totalAll > 0 ? Math.round((totalReady / totalAll) * 100) : 0;

  return (
    <PageSectionCard
      title="Prontidão dos recursos"
      headerRight={
        <span className={styles.overallPct}>{overallPct}% pronto</span>
      }
    >
      <div className={styles.rows}>
        {rows.map((row) => (
          <div key={row.kind} className={styles.row}>
            <div className={styles.rowIcon}>
              <row.icon size={22} />
            </div>

            <div className={styles.rowMain}>
              <div className={styles.rowHeader}>
                <span className={styles.rowLabel}>{row.label}</span>
                <span className={styles.rowNumbers}>
                  <span className={styles.rowCount}>
                    {row.ready}/{row.total}
                  </span>
                  <span className={styles.rowPct}>{row.pct}%</span>
                </span>
              </div>

              <div className={styles.track}>
                <div className={styles.fill} style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageSectionCard>
  );
};

export default ResourceReadinessSectionCard;
