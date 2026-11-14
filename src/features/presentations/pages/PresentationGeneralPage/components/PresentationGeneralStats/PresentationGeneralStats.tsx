import React from "react";
import { GrDocumentText } from "react-icons/gr";
import { LuCalendarDays, LuFolders, LuPlus, LuUsers } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import PresentationGeneralStatCard from "./components/PresentationGeneralStatCard";
import type { PresentationGeneralStatsProps } from "./types";
import styles from "./PresentationGeneralStats.module.scss";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

// Projetos, formulários, participantes e período — cada um com o atalho para agir sobre ele.
const PresentationGeneralStats: React.FC<PresentationGeneralStatsProps> = ({
  presentation,
  projects,
  overview,
  canEdit,
  canEditStructure,
  onAddProject,
  onLinkForms,
  onManageParticipants,
  onEditPeriod,
}) => {
  const { participants, managerCount, linkedFormCount, readyProjectCount } = overview;
  const { startDate, endDate } = presentation.period ?? {};
  const sameDay = !endDate || formatDateBR(endDate) === formatDateBR(startDate);

  return (
    <div className={styles.grid}>
      <PresentationGeneralStatCard
        icon={LuFolders}
        value={projects.length}
        label="Projetos"
        hint={projects.length ? `${plural(readyProjectCount, "pronto", "prontos")} para avaliar` : "Nenhum projeto adicionado"}
        action={canEditStructure ? { label: "Adicionar", icon: LuPlus, onClick: onAddProject } : undefined}
      />
      <PresentationGeneralStatCard
        icon={GrDocumentText}
        value={linkedFormCount}
        label="Formulários"
        hint={
          linkedFormCount === 0
            ? "Nenhum formulário vinculado"
            : `Em ${readyProjectCount} de ${plural(projects.length, "projeto", "projetos")}`
        }
        action={canEditStructure && projects.length > 0 ? { label: "Vincular", icon: LuPlus, onClick: onLinkForms } : undefined}
      />
      <PresentationGeneralStatCard
        icon={LuUsers}
        value={participants.length}
        label="Participantes"
        hint={plural(managerCount, "gerencia", "gerenciam")}
        action={canEdit ? { label: "Gerenciar", onClick: onManageParticipants } : undefined}
        aside={
          participants.length > 0 && (
            <AvatarGroup
              members={participants.map((p) => ({ id: p.user.id, name: p.user.name, avatar: p.user.avatar }))}
              maxVisible={3}
              size={28}
              scheme="light"
              hasLabel={false}
            />
          )
        }
      />
      <PresentationGeneralStatCard
        icon={LuCalendarDays}
        value={startDate ? formatDateBR(startDate) : "—"}
        label="Período"
        hint={!startDate ? "Não definido" : sameDay ? "Início manual" : `Até ${formatDateBR(endDate)}`}
        action={canEdit ? { label: startDate ? "Alterar" : "Definir", onClick: onEditPeriod } : undefined}
      />
    </div>
  );
};

export default PresentationGeneralStats;
