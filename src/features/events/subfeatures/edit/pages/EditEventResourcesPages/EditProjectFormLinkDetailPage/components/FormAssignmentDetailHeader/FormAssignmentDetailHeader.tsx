import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import {
  LuFileText,
  LuLink,
  LuPencilLine,
  LuTrash2,
  LuUsers,
  LuBookOpen,
  LuLock,
  LuLockOpen,
  LuUserCheck,
  LuScale,
  LuArrowUpRight,
  LuCalendar,
} from "react-icons/lu";
import { FaRegFileLines, FaRegFolderOpen } from "react-icons/fa6";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { getProjectStatusBadge } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditProjectResourcePage/constants/projectStatusBadge.config";
import { getThemeColor } from "@form-builder-feature/constants/form.theme.map.colors";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useGetFormAssignmentSession } from "@/features/events/services/session/useGetFormAssignmentSession.api";
import resolveSessionDisplayFields from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/resolveSessionDisplayFields.helper";
import { formatSessionScheduleLabel } from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/formatSessionTimeLabel.helper";
import {
  buildProjectDetailPath,
  buildFormDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import type { EditProjectDetail } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import styles from "./FormAssignmentDetailHeader.module.scss";

interface FormAssignmentDetailHeaderProps {
  item: SessionFormAssignmentItem;
  // Detalhe do projeto (status/equipe/disciplinas) — carregado à parte
  // (useGetEventProjectById) e pode chegar depois do item; badge/meta do
  // projeto ficam ocultos até resolver.
  project?: EditProjectDetail | null;
  // Usado pra montar os links de "abrir projeto"/"abrir formulário" — sem
  // ele os blocos ficam estáticos (sem navegação).
  eventId: string | null;
  onEdit: () => void;
  onRemove: () => void;
  actionsDisabled?: boolean;
  isMutating?: boolean;
}

// Header da página dedicada de vínculo (/projetos/vinculos/:id):
// - `header`: bloco visual "projeto <-> formulário" (selo de conexão,
//   puramente decorativo) + painel de informações (avatar/nome/status/
//   metadados de projeto e formulário).
// - `footer`: toolbar de ações, separada por um BaseDivider — sempre
//   abaixo do header inteiro (não só da coluna de informações).
const FormAssignmentDetailHeader: React.FC<FormAssignmentDetailHeaderProps> = ({
  item,
  project,
  eventId,
  onEdit,
  onRemove,
  actionsDisabled = false,
  isMutating = false,
}) => {
  const formBadge = getFormStatusBadge(item.formStatus ?? "draft");
  const projectBadge = project ? getProjectStatusBadge(project) : null;
  const formAccentColor = getThemeColor(item.formThemeColor ?? "blue");

  const { currentEvent } = useCurrentEditEvent();
  const period = currentEvent?.event?.period ?? null;

  // "Agendado" (Project.isScheduled) já significa "publicado + tem ao
  // menos 1 vínculo com sessão designada" — só busca/mostra a sessão
  // quando ESTE vínculo específico de fato tem uma (pode não ser o mesmo
  // vínculo que tornou o projeto "isScheduled").
  const showScheduledSession = !!project?.isScheduled && !!item.currentSessionId;
  const sessionQuery = useGetFormAssignmentSession(eventId, item.assignmentId, {
    enabled: showScheduledSession,
  });
  const resolvedSession = sessionQuery.data
    ? resolveSessionDisplayFields(sessionQuery.data, period)
    : null;

  const projectDetailPath = eventId
    ? buildProjectDetailPath(eventId, item.projectId)
    : null;
  const formDetailPath = eventId
    ? buildFormDetailPath(eventId, item.formId)
    : null;

  const groupMembersCount = project?.groupMembers?.length;
  const disciplineCount = project?.disciplineCount;
  const evaluatorsCount = item.gradedEvaluators.length;
  const hasProjectMeta = groupMembersCount != null || disciplineCount != null;

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <div className={styles.connector}>
          <div className={styles.connectorProject}>
            <FaRegFolderOpen color="#fff" />
          </div>

          <div className={styles.connectorForm}>
            <span
              className={styles.connectorFormBar}
              style={{ background: formAccentColor }}
            />
            <FaRegFileLines color="#9ca3af" />
          </div>

          <div className={styles.connectorBadge}>
            <LuLink />
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.infoBlock}>
            <Link
              to={projectDetailPath ?? "#"}
              className={clsx(styles.infoHeader, styles.infoHeaderLink, {
                [styles.infoHeaderLinkDisabled]: !projectDetailPath,
              })}
              aria-disabled={!projectDetailPath}
              onClick={(e) => {
                if (!projectDetailPath) e.preventDefault();
              }}
              title={`Abrir projeto ${item.projectName}`}
            >
              <AvatarWrap
                src={item.projectAvatarUrl}
                alt={item.projectName}
                icon={FaRegFolderOpen}
                shape="rounded"
                size={44}
                scheme="berry"
              />

              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Projeto</span>
                <div className={styles.infoNameRow}>
                  <h2 className={styles.infoName} title={item.projectName}>
                    {item.projectName}
                  </h2>
                  {projectBadge && (
                    <EventResourceStatusBadge
                      label={projectBadge.label}
                      variant={projectBadge.variant}
                      icon={projectBadge.icon}
                    />
                  )}
                </div>
              </div>

              {projectDetailPath && (
                <LuArrowUpRight className={styles.infoHeaderLinkIcon} size={22} />
              )}
            </Link>

            {hasProjectMeta && (
              <div className={styles.metaRow}>
                {groupMembersCount != null && (
                  <span className={styles.metaItem}>
                    <LuUsers size={13} />
                    {groupMembersCount}{" "}
                    {groupMembersCount === 1 ? "integrante" : "integrantes"}
                  </span>
                )}
                {disciplineCount != null && (
                  <span className={styles.metaItem}>
                    <LuBookOpen size={13} />
                    {disciplineCount}{" "}
                    {disciplineCount === 1 ? "disciplina" : "disciplinas"}
                  </span>
                )}
              </div>
            )}
          </div>

          <BaseDivider margin="0" />

          <div className={styles.infoBlock}>
            <Link
              to={formDetailPath ?? "#"}
              className={clsx(styles.infoHeader, styles.infoHeaderLink, {
                [styles.infoHeaderLinkDisabled]: !formDetailPath,
              })}
              aria-disabled={!formDetailPath}
              onClick={(e) => {
                if (!formDetailPath) e.preventDefault();
              }}
              title={`Abrir formulário ${item.formTitle}`}
            >
              <AvatarWrap
                src={item.formSnapshotUrl}
                alt={item.formTitle}
                icon={LuFileText}
                shape="rounded"
                size={40}
                color={formAccentColor}
              />

              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Formulário</span>
                <div className={styles.infoNameRow}>
                  <h2 className={styles.infoName} title={item.formTitle}>
                    {item.formTitle}
                  </h2>
                  <EventResourceStatusBadge
                    label={formBadge.label}
                    variant={formBadge.variant}
                    icon={formBadge.icon}
                  />
                </div>
              </div>

              {formDetailPath && (
                <LuArrowUpRight className={styles.infoHeaderLinkIcon} size={22} />
              )}
            </Link>

            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                {item.accessMode === "open" ? (
                  <LuLockOpen size={13} />
                ) : (
                  <LuLock size={13} />
                )}
                {item.accessMode === "open"
                  ? "Acesso aberto"
                  : "Acesso restrito"}
              </span>
              <span className={styles.metaItem}>
                <LuUserCheck size={13} />
                {evaluatorsCount}{" "}
                {evaluatorsCount === 1 ? "avaliador" : "avaliadores"}
              </span>
              {item.relativeWeight != null && (
                <span className={styles.metaItem}>
                  <LuScale size={13} />
                  Peso {item.relativeWeight}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {resolvedSession && sessionQuery.data && (
        <AlertMessage dismissible={false}
          variant="info"
          icon={LuCalendar}
          compact
          title="Projeto agendado"
          description={formatSessionScheduleLabel(sessionQuery.data, resolvedSession.location)}
        />
      )}

      <BaseDivider margin="0" />

      <div className={styles.footer}>
        <Button
          variant="outline"
          scheme="danger"
          leftIcon={LuTrash2}
          onClick={onRemove}
          disabled={actionsDisabled}
          loading={isMutating}
        >
          Remover vinculação
        </Button>
        <Button
          leftIcon={LuPencilLine}
          onClick={onEdit}
          scheme={"neutral"}
          variant={"outline"}
        >
          Editar vinculação
        </Button>
      </div>
    </div>
  );
};

export default FormAssignmentDetailHeader;
