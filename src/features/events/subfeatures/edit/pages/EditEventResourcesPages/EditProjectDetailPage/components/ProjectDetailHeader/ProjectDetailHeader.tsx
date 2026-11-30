import React, { useMemo } from "react";
import {
  LuEye,
  LuEyeOff,
  LuPencilLine,
  LuTrash2,
  LuCalendar,
} from "react-icons/lu";
import { FaRegFolderOpen } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import {
  getProjectPublishBadge,
  getProjectPhaseBadge,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage/constants/projectStatusBadge.config";
import {
  getProjectLockReason,
  getProjectLockSummary,
  isEventLiveStatus,
} from "@/features/events/helpers/resourceLockReasons.helper";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useListProjectSessions } from "@/features/events/services/session/useListProjectSessions.api";
import resolveSessionDisplayFields from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/resolveSessionDisplayFields.helper";
import { formatSessionScheduleLabel } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/formatSessionTimeLabel.helper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditProjectDetail } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import {
  ProjectDetailActionValue,
  getProjectDetailActions,
} from "../../constants/projectDetailActions";
import styles from "./ProjectDetailHeader.module.scss";

type ProjectDetailDropdownValue = ProjectDetailActionValue | "delete";

interface ProjectDetailHeaderProps {
  project: EditProjectDetail;
  onTogglePublish: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isTogglingPublish?: boolean;
  onSelectMoreAction: (value: ProjectDetailActionValue) => void;
  // Gate client-side (nunca fonte de verdade) — replica as 3 regras reais
  // de publish do backend só pra UX. Só relevante quando !project.isPublished.
  canPublish?: boolean;
  publishBlockedReason?: string;
  canEmergencyUnpublish?: boolean;
  hasLinkedResources?: boolean;
}

const ProjectDetailHeader: React.FC<ProjectDetailHeaderProps> = ({
  project,
  onTogglePublish,
  onEdit,
  onDelete,
  isTogglingPublish = false,
  onSelectMoreAction,
  canPublish = true,
  publishBlockedReason,
  canEmergencyUnpublish = false,
  hasLinkedResources = false,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const publishBadge = getProjectPublishBadge(project.isPublished);
  const phaseBadge = getProjectPhaseBadge(project);
  const { currentEvent } = useCurrentEditEvent();
  // Evento em andamento: publicado não volta a rascunho — o botão some e o banner explica a retirada.
  const isLiveLocked =
    project.isPublished && isEventLiveStatus(currentEvent?.event?.status);
  const publishDisabled = !project.isPublished && !canPublish;

  const eventId = currentEvent?.event?.id ?? null;
  const period = currentEvent?.event?.period ?? null;

  // "Agendado" = publicado + ao menos 1 FormAssignment com sessão
  // designada, computado no backend (Project.isScheduled) — só busca as
  // sessões quando isso bate, pra não pagar o request à toa.
  const isScheduled = !!project.isScheduled;
  const sessionsQuery = useListProjectSessions(eventId, project.id, {
    enabled: isScheduled,
  });
  const sessions = useMemo(() => {
    const list = sessionsQuery.data ?? [];
    return [...list].sort(
      (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
  }, [sessionsQuery.data]);

  const scheduleMessage = useMemo(() => {
    if (!isScheduled || sessions.length === 0) return null;

    if (sessions.length === 1) {
      const session = sessions[0];
      const resolved = resolveSessionDisplayFields(session, period);
      return {
        title: "Projeto agendado",
        description: formatSessionScheduleLabel(
          session,
          resolved.location,
        ) as React.ReactNode,
      };
    }

    return {
      title: `${sessions.length} sessões agendadas`,
      description: (
        <ul className={styles.sessionList}>
          {sessions.map((session) => {
            const resolved = resolveSessionDisplayFields(session, period);
            return (
              <li key={session.id}>
                {formatSessionScheduleLabel(session, resolved.location)}
              </li>
            );
          })}
        </ul>
      ) as React.ReactNode,
    };
  }, [isScheduled, sessions, period]);

  // Publicado = congelado (ver resourceLockReasons.helper.ts): os motivos aparecem nos itens do menu e
  // no banner abaixo da descrição; o backend recusa as mesmas ações.
  const archiveLockReason = getProjectLockReason(project, "archive");
  const deleteLockReason = getProjectLockReason(project, "delete");
  const lockSummary = getProjectLockSummary(
    project,
    currentEvent?.event?.status,
  );

  const baseDropdownActions = getProjectDetailActions({
    canEmergencyUnpublish: canEmergencyUnpublish && project.isPublished,
    hasLinkedResources,
    archiveBlockedReason: archiveLockReason,
    linkFormsBlockedReason: project.isPublished
      ? "Projeto publicado não permite novos vínculos. Despublique-o primeiro."
      : undefined,
    unlinkAllNote: project.isPublished
      ? "Os formulários vinculados não serão desvinculados — despublique o projeto para isso."
      : undefined,
  });
  const dropdownActions: ActionDropdownOption<ProjectDetailDropdownValue>[] = [
    ...baseDropdownActions.map((action, index) =>
      index === baseDropdownActions.length - 1
        ? { ...action, hasBottomDivider: true }
        : action,
    ),
    {
      label: "Excluir",
      value: "delete" as const,
      icon: LuTrash2,
      variant: "danger" as const,
      disabled: !!deleteLockReason,
      description: deleteLockReason,
    },
  ];

  const handleSelectAction = (value: ProjectDetailDropdownValue) => {
    if (value === "delete") {
      onDelete();
      return;
    }
    onSelectMoreAction(value);
  };

  return (
    <div className={styles.wrap}>
      <AvatarWrap
        src={project.avatarUrl}
        alt={project.name}
        icon={FaRegFolderOpen}
        shape="rounded"
        fallbackIconSize={34}
        size={200}
        aspectRatio={14 / 9}
        scheme="primary"
        variant={"glass"}
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{project.name}</h1>

        <div className={styles.statusesRow}>
          <EventResourceStatusBadge
            label={publishBadge.label}
            variant={publishBadge.variant}
            icon={publishBadge.icon}
          />
          {phaseBadge && (
            <EventResourceStatusBadge
              label={phaseBadge.label}
              variant={phaseBadge.variant}
              icon={phaseBadge.icon}
            />
          )}
          {project.groupMembers.length > 0 && (
            <AvatarGroup
              members={project.groupMembers.map((member) => ({
                id: member.id,
                name: member.name,
                avatar: member.avatar ?? undefined,
              }))}
              maxVisible={5}
              size={30}
              label={`${project.groupMembers.length} membro(s) do grupo`}
            />
          )}
        </div>

        {(project.fullDescription ?? project.description) && (
          <p className={styles.description}>
            {project.fullDescription ?? project.description}
          </p>
        )}

        {publishDisabled && publishBlockedReason && (
          <AlertMessage
            dismissible={false}
            variant="warning"
            title="Não é possível publicar este projeto"
            description={publishBlockedReason}
            compact
            className={styles.publishAlert}
          />
        )}

        {lockSummary && (
          <AlertMessage
            dismissible={false}
            variant="info"
            title={
              isLiveLocked
                ? "Evento em andamento — projeto travado"
                : "Projeto publicado — configuração congelada"
            }
            description={lockSummary}
            compact
            className={styles.lockAlert}
          />
        )}

        {scheduleMessage && (
          <AlertMessage
            dismissible={false}
            variant="info"
            icon={LuCalendar}
            title={scheduleMessage.title}
            description={scheduleMessage.description}
            compact
            iconSize={20}
            className={styles.scheduleAlert}
          />
        )}

        <div className={styles.actionsRow}>
          <div className={styles.actionsLeft}>
            {!isLiveLocked && (
              <span title={publishDisabled ? publishBlockedReason : undefined}>
                <Button
                  leftIcon={project.isPublished ? LuEyeOff : LuEye}
                  variant="filled"
                  scheme="primary"
                  onClick={onTogglePublish}
                  loading={isTogglingPublish}
                  disabled={publishDisabled}
                >
                  {project.isPublished ? "Despublicar" : "Publicar"}
                </Button>
              </span>
            )}
            <ControlTooltipWrapper title="Editar">
              <Button
                leftIcon={LuPencilLine}
                variant="outline"
                scheme="neutral"
                iconOnly={isMobileLargeDown}
                aria-label="Editar"
                onClick={onEdit}
              >
                Editar
              </Button>
            </ControlTooltipWrapper>
            <ActionDropdown<ProjectDetailDropdownValue>
              iconOnly
              label="Mais ações"
              buttonVariant="outline"
              buttonScheme="neutral"
              dropdownVariant="light"
              dropdownMaxWidth={400}
              showChevron={false}
              actions={dropdownActions}
              onSelect={handleSelectAction}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailHeader;
