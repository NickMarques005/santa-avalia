import React from "react";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuCalendarDays, LuClipboardCheck, LuFolderCheck, LuStar } from "react-icons/lu";
import StatProfileItem from "../StatProfileItem";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import type { ProfileStats } from "@/features/profile/types/profile.types";
import { useGetProfileStats } from "@/features/profile/services/useProfileQueries.api";
import { formatScore, toPercent } from "@/features/profile/helpers/profile.helpers";
import { formatCount } from "@/shared/utils/string/pluralize";
import styles from "./ProfileStatsGrid.module.scss";

interface StatCard {
  icon: IconType;
  label: string;
  value: number | string;
  hint: ReactNode;
  /** 0–100 (só "Avaliações feitas"). */
  progress?: number;
}

/**
 * Todos derivados da API de stats. "Eventos participados" usa a MESMA regra do slider de eventos (o servidor
 * conta com o mesmo filtro). A nota média só chega para o dono — para visitantes o card some.
 */
const buildStatCards = (stats: ProfileStats): StatCard[] => {
  const { events, evaluations } = stats;

  const cards: StatCard[] = [
    {
      icon: LuCalendarDays,
      label: "Eventos participados",
      value: events.total,
      hint: events.ongoing > 0 ? `${events.ongoing} em andamento` : "Nenhum em andamento",
    },
    {
      icon: LuClipboardCheck,
      label: "Avaliações feitas",
      value: evaluations.completed,
      progress: evaluations.assigned > 0 ? toPercent(evaluations.completed, evaluations.assigned) : undefined,
      hint:
        evaluations.assigned > 0
          ? `${toPercent(evaluations.completed, evaluations.assigned)}% de ${evaluations.assigned} designadas`
          : "Nenhuma avaliação designada",
    },
    {
      icon: LuFolderCheck,
      label: "Projetos avaliados",
      value: evaluations.projects,
      hint: evaluations.events > 0 ? `em ${formatCount(evaluations.events, "evento", "eventos")}` : "Nenhum ainda",
    },
  ];

  if (stats.isOwner || evaluations.averageScore !== null) {
    cards.push({
      icon: LuStar,
      label: "Nota média atribuída",
      value: evaluations.averageScore !== null ? formatScore(evaluations.averageScore) : "—",
      hint: evaluations.averageScore !== null ? "média das notas dadas" : "Ainda sem notas",
    });
  }

  return cards;
};

const ProfileStatsGrid: React.FC<{ username: string }> = ({ username }) => {
  const { data: stats, isPending, isError } = useGetProfileStats(username, true);

  if (isPending) {
    return (
      <div className={styles.grid} aria-busy>
        {[0, 1, 2, 3].map((index) => (
          <SkeletonBox key={index} width="100%" height="170px" radius="20px" animationDelay={`${index * 0.04}s`} />
        ))}
      </div>
    );
  }

  // Estatística é complemento: se falhar, a página segue sem ela (sem poluir com erro).
  if (isError || !stats) return null;

  return (
    <section aria-label="Estatísticas do perfil">
      <div className={styles.grid}>
        {buildStatCards(stats).map((card) => (
          <StatProfileItem
            key={card.label}
            icon={card.icon}
            label={card.label}
            value={card.value}
            hint={card.hint}
            progress={card.progress}
          />
        ))}
      </div>
      {stats.isOwner && (
        <p className={styles.ownerNote}>
          Totais completos: eventos privados e a nota média só aparecem para você. Outras pessoas veem apenas o que é
          público.
        </p>
      )}
    </section>
  );
};

export default ProfileStatsGrid;
