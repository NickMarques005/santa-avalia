import React, { useMemo, useState } from "react";
import { LuChevronDown, LuChevronRight } from "react-icons/lu";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import { formatBytes, formatPercent } from "@/features/admin/helpers/formatOps";
import type { StorageOverview } from "@/features/admin/types/adminOperations.types";
import { GROUP_COLORS } from "@/features/admin/helpers/fileDisplay";
import styles from "./StorageDistributionCard.module.scss";

interface StorageDistributionCardProps {
  overview: StorageOverview;
  onBrowseGroup: (prefix: string) => void;
}

// Rosca com o espaço ocupado por grupo; cada linha da legenda abre o grupo na aba Navegar.
// Grupos vazios ficam fora do gráfico e só entram na lista quando o usuário pede.
const StorageDistributionCard: React.FC<StorageDistributionCardProps> = ({ overview, onBrowseGroup }) => {
  const [showEmpty, setShowEmpty] = useState(false);

  const { filled, empty } = useMemo(() => {
    const sorted = [...overview.groups].sort((a, b) => b.bytes - a.bytes);
    return { filled: sorted.filter((group) => group.objects > 0), empty: sorted.filter((group) => group.objects === 0) };
  }, [overview.groups]);

  const visible = showEmpty ? [...filled, ...empty] : filled;

  return (
    <DashboardCardSection header={{ title: "Distribuição por tipo" }}>
      <div className={styles.body}>
        <div className={styles.chart}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={filled} dataKey="bytes" nameKey="label" innerRadius="68%" outerRadius="100%" paddingAngle={filled.length > 1 ? 2 : 0} stroke="none" startAngle={90} endAngle={-270}>
                {filled.map((group, index) => (
                  <Cell key={group.key} fill={GROUP_COLORS[index % GROUP_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<FloatingChartTooltip />} formatter={(value) => formatBytes(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
          <div className={styles.center}>
            <strong>{formatBytes(overview.totalBytes)}</strong>
            <span>total</span>
          </div>
        </div>

        <ul className={styles.list}>
          {visible.map((group, index) => (
            <li key={group.key}>
              <button type="button" className={styles.row} disabled={!group.prefix} onClick={() => onBrowseGroup(group.prefix)}>
                <span className={styles.swatch} style={{ background: index < filled.length ? GROUP_COLORS[index % GROUP_COLORS.length] : "#cbd5e1" }} aria-hidden />
                <span className={styles.name}>
                  <strong>{group.label}</strong>
                  <small>{group.description}</small>
                </span>
                <span className={styles.amount}>
                  <strong>
                    {formatBytes(group.bytes)}
                    {group.objects > 0 && ` · ${group.objects} arq.`}
                  </strong>
                  <small>{overview.totalBytes ? formatPercent(group.bytes / overview.totalBytes) : "0%"}</small>
                </span>
                <LuChevronRight className={styles.chevron} size={16} aria-hidden />
              </button>
            </li>
          ))}
          {empty.length > 0 && (
            <li>
              <button type="button" className={styles.toggle} onClick={() => setShowEmpty((current) => !current)} aria-expanded={showEmpty}>
                {showEmpty ? "Ocultar tipos vazios" : `Mostrar ${empty.length} tipo(s) vazio(s)`}
                <LuChevronDown size={14} className={showEmpty ? styles.flipped : undefined} aria-hidden />
              </button>
            </li>
          )}
        </ul>
      </div>
    </DashboardCardSection>
  );
};

export default StorageDistributionCard;
