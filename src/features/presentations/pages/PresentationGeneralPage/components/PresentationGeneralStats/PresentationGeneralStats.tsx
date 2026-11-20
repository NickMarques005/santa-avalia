import React from "react";
import { GrDocumentText } from "react-icons/gr";
import { LuCalendarClock, LuCalendarDays, LuFolders, LuPencil, LuPlus, LuUserCog, LuUsers } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import HoverInfoIconWrap from "@/shared/components/primitives/icon/HoverInfoIconWrap";
import { isPastPresentationDate } from "@/features/presentations/helpers/presentationInfo";
import PresentationStatCard from "@/features/presentations/components/PresentationStatCard";
import type { PresentationGeneralStatsProps } from "./types";
import styles from "./PresentationGeneralStats.module.scss";
import { formatCount } from "@/shared/utils/string/pluralize";

// Projetos, formulários, participantes e data prevista — cada um com o atalho para agir sobre ele.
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
  // A data só agenda: depois de iniciar, ter passado é o esperado — o aviso vale só para o rascunho.
  const overdue = presentation.status === "draft" && isPastPresentationDate(startDate);

  return (
    <div className={styles.grid}>
      <PresentationStatCard
        icon={LuFolders}
        value={projects.length}
        label="Projetos"
        hint={projects.length ? `${formatCount(readyProjectCount, "pronto", "prontos")} para avaliar` : "Nenhum projeto adicionado"}
        action={canEditStructure ? { label: "Adicionar", icon: LuPlus, onClick: onAddProject } : undefined}
      />
      <PresentationStatCard
        icon={GrDocumentText}
        value={linkedFormCount}
        label="Formulários"
        hint={
          linkedFormCount === 0
            ? "Nenhum formulário vinculado"
            : `Em ${readyProjectCount} de ${formatCount(projects.length, "projeto", "projetos")}`
        }
        action={canEditStructure && projects.length > 0 ? { label: "Vincular", icon: LuPlus, onClick: onLinkForms } : undefined}
      />
      <PresentationStatCard
        icon={LuUsers}
        value={participants.length}
        label="Participantes"
        hint={formatCount(managerCount, "gerencia", "gerenciam")}
        action={canEdit ? { label: "Gerenciar", icon: LuUserCog, onClick: onManageParticipants } : undefined}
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
      <PresentationStatCard
        icon={LuCalendarDays}
        value={startDate ? formatDateBR(startDate) : "—"}
        label="Data prevista"
        hint={!startDate ? "Não definida" : overdue ? "Ainda não iniciada" : sameDay ? "Início manual" : `Até ${formatDateBR(endDate)}`}
        action={canEdit ? { label: startDate ? "Alterar" : "Definir", icon: LuPencil, onClick: onEditPeriod } : undefined}
        valueAddon={
          overdue && (
            <HoverInfoIconWrap
              icon={LuCalendarClock}
              scheme="warning"
              size="sm"
              title="A data prevista já passou"
              description={
                canEdit
                  ? "A apresentação ainda está em rascunho. Inicie quando estiver pronta ou altere a data prevista."
                  : "A apresentação ainda está em rascunho e não foi iniciada por quem a gerencia."
              }
              ariaLabel="Data prevista já passou"
            />
          )
        }
      />
    </div>
  );
};

export default PresentationGeneralStats;
