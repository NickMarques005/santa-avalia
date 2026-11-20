import React, { useMemo } from "react";
import styles from "./RoleDistributionCard.module.scss";
import { EventMember } from "@/features/events/types/event.types";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import FloatingChartTooltip from "@/shared/components/display/chart/FloatingChartTooltip";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";

interface RoleDistributionCardProps {
  members: EventMember[];
}

const ROLE_CONFIG = [
  { name: "Admins", key: "administrador", color: "#ef4444" },
  { name: "Gerentes", key: "gerente", color: "#3b82f6" },
  { name: "Avaliadores", key: "avaliador", color: "#8b5cf6" },
] as const;

// "Organizador" não é uma função (role) — é um atributo de acesso que um
// membro carrega junto com sua função (isOrganizer, marcado sobre
// administrador/gerente/avaliador). Não pode ser uma fatia própria do
// gráfico somada às demais: isso conta o mesmo membro duas vezes. memberIds
// é a fonte de verdade da quantidade de membros; organizerIds/isOrganizer é
// só uma marcação de quem, entre esses membros, também é organizador — por
// isso entra como informação à parte, não como categoria do total.
const RoleDistributionCard: React.FC<RoleDistributionCardProps> = ({
  members,
}) => {
  const data = useMemo(
    () =>
      ROLE_CONFIG.map((cfg) => ({
        ...cfg,
        value: members.filter((m) => m.role === cfg.key).length,
      })).filter((d) => d.value > 0),
    [members],
  );

  const total = members.length;
  const organizerCount = useMemo(
    () => members.filter((m) => m.isOrganizer).length,
    [members],
  );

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
            <Tooltip content={<FloatingChartTooltip />}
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
        Total: <strong>{total} membro{total !== 1 ? "s" : ""}</strong>
        {organizerCount > 0 && (
          <>
            {" "}
            · <strong>{organizerCount}</strong> organizador{organizerCount !== 1 ? "es" : ""}
          </>
        )}
      </div>
    </PageSectionCard>
  );
};

export default RoleDistributionCard;
