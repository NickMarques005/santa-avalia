import React, { useMemo } from "react";
import styles from "./RoleDistributionCard.module.scss";
import { EventMember } from "@/shared/types/features/event/event.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

interface RoleDistributionCardProps {
  members: EventMember[];
  currentEvent: AcademicEvent | null;
}

const ROLE_CONFIG = [
  { name: "Admins", key: "administrador", color: "#ef4444" },
  { name: "Gerentes", key: "gerente", color: "#3b82f6" },
  { name: "Avaliadores", key: "avaliador", color: "#8b5cf6" },
  { name: "Organizadores", key: "organizer", color: "#f97316" },
] as const;

const RoleDistributionCard: React.FC<RoleDistributionCardProps> = ({
  members,
  currentEvent,
}) => {
  const data = useMemo(() => {
    const organizersCount =
      currentEvent?.organizers?.length ??
      currentEvent?.organizerIds?.length ??
      0;

    return ROLE_CONFIG.map((cfg) => ({
      ...cfg,
      value:
        cfg.key === "organizer"
          ? organizersCount
          : members.filter((m) => m.role === cfg.key).length,
    })).filter((d) => d.value > 0);
  }, [members, currentEvent]);

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <PageSectionCard
      title="Distribuição de funções"
    >
      <div className={styles.chartContainer}>
        <ResponsiveContainer width={120} height={120}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={36}
              outerRadius={54}
              paddingAngle={2}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.key} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string) => [
                `${value} (${Math.round((value / total) * 100)}%)`,
                name,
              ]}
              contentStyle={{
                fontSize: "0.75rem",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className={styles.legend}>
          {data.map((entry) => {
            const pct = Math.round((entry.value / total) * 100);
            return (
              <div key={entry.key} className={styles.legendItem}>
                <span
                  className={styles.legendDot}
                  style={{ background: entry.color }}
                />
                <span className={styles.legendLabel}>{entry.name}</span>
                <span className={styles.legendValue}>
                  {entry.value} ({pct}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.totalLine}>
        Total: <strong>{total} membros</strong>
      </div>
    </PageSectionCard>
  );
};

export default RoleDistributionCard;
