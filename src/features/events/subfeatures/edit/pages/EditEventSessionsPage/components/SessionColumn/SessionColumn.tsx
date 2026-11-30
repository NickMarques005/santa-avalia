import React, { useMemo, useState } from "react";
import clsx from "clsx";
import {
  LuCalendarClock,
  LuClipboardCopy,
  LuClipboardPaste,
  LuRefreshCw,
  LuTrash2,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import EmptyDraggable from "@/shared/components/utility/drag/EmptyDraggable";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import useInlineEditableText from "@/shared/hooks/ui/useInlineEditableText";
import { useSessionsEditingPresence } from "@/features/events/subfeatures/edit/contexts/SessionsEditingPresenceContext";
import { useSessionTransfer } from "@/features/events/subfeatures/edit/contexts/SessionTransferContext";
import ProjectAssignableGroupCard from "../cards/ProjectAssignableGroupCard";
import EditSessionInfoPopover from "../EditSessionInfoPopover";
import PresenceFloatingWrapper from "@/shared/components/collaboration/PresenceFloatingWrapper";
import RemoteEditIndicator from "@/shared/components/collaboration/RemoteEditIndicator";
import { isEventStartedStatus } from "@/features/events/helpers/eventStatusHandler";
import { groupAssignmentsByProject } from "../../helpers/groupAssignmentsByProject.helper";
import { resolveSessionDisplayFields } from "../../helpers/resolveSessionDisplayFields.helper";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import {
  getSessionStatus,
  getSessionStatusLabel,
} from "../../helpers/getSessionStatus.helper";
import styles from "./SessionColumn.module.scss";
import { SessionColumnProps } from "./types";
import { TbCalendarEvent } from "react-icons/tb";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import { VscFolderLibrary } from "react-icons/vsc";

type ColumnActionValue = "remove-all" | "copy" | "sync" | "paste" | "delete-outdated";

const SessionColumn: React.FC<SessionColumnProps> = ({
  session,
  assignments,
  renderAssignment,
  now,
  eventStatus,
  onRemoveAll,
  isRemovingAll = false,
  onRemoveProject,
  isRemovingProject = false,
  bodyWrapper,
  period,
  onUpdateSession,
  isUpdatingSession = false,
  isEditMode: isEditModeProp,
  className,
}) => {
  const [search, setSearch] = useState("");
  const resolved = useMemo(
    () => resolveSessionDisplayFields(session, period),
    [session, period],
  );
  const status = useMemo(
    () => getSessionStatus(session, now, eventStatus),
    [session, now, eventStatus],
  );

  const { entriesByTarget, announceStart, announceStop } =
    useSessionsEditingPresence();
  const editingEntries = useMemo(
    () => entriesByTarget.get(session.id) ?? [],
    [entriesByTarget, session.id],
  );
  const titleEditors = useMemo(
    () => editingEntries.filter((entry) => entry.field === "title"),
    [editingEntries],
  );
  const descriptionEditors = useMemo(
    () => editingEntries.filter((entry) => entry.field === "description"),
    [editingEntries],
  );

  const titleEdit = useInlineEditableText({
    value: resolved.title,
    onCommit: (value) =>
      onUpdateSession?.(session.id, { title: value.trim() || null }),
  });
  const descriptionEdit = useInlineEditableText({
    value: resolved.description ?? "",
    allowEmpty: true,
    onCommit: (value) =>
      onUpdateSession?.(session.id, { description: value.trim() || null }),
  });

  const startTitleEdit = () => {
    announceStart("session-field", session.id, "title");
    titleEdit.startEditing();
  };
  const commitTitleEdit = () => {
    announceStop(session.id);
    titleEdit.commit();
  };
  const startDescriptionEdit = () => {
    announceStart("session-field", session.id, "description");
    descriptionEdit.startEditing();
  };
  const commitDescriptionEdit = () => {
    announceStop(session.id);
    descriptionEdit.commit();
  };

  const filteredAssignments = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return assignments;
    return assignments.filter(
      (a) =>
        a.formTitle.toLowerCase().includes(term) ||
        a.projectName.toLowerCase().includes(term),
    );
  }, [assignments, search]);

  const groups = useMemo(
    () => groupAssignmentsByProject(filteredAssignments),
    [filteredAssignments],
  );

  const sessionPeriodLabel = useMemo(
    () => formatPeriodLabel(session.startsAt, session.endsAt),
    [session.startsAt, session.endsAt],
  );

  const { clipboard, canManageSessions, openCopy, openSync, requestPaste, requestDelete } =
    useSessionTransfer();

  // Sessão desatualizada: copiar / sincronizar / remover. Sessão atual: colar
  // (só com algo no clipboard e nunca na própria origem). Tudo atrás de
  // canManageSessions — quem só visualiza vê apenas "remover todos os itens".
  const columnActions = useMemo<ActionDropdownOption<ColumnActionValue>[]>(() => {
    const removeAll: ActionDropdownOption<ColumnActionValue> = {
      value: "remove-all",
      label: "Remover todos os itens designados",
      icon: LuTrash2,
      variant: "danger",
      disabled: assignments.length === 0 || isRemovingAll,
    };
    // Evento já começou: os vínculos da sessão não mudam mais (nem "remover todos").
    if (isEventStartedStatus(eventStatus)) return [];
    if (!canManageSessions) return [removeAll];

    if (session.orphaned) {
      return [
        {
          value: "copy",
          label: "Copiar informações…",
          description: "Escolha o que levar para outra sessão",
          icon: LuClipboardCopy,
        },
        {
          value: "sync",
          label: "Sincronizar com uma sessão atual…",
          description: "Leva tudo para a sessão escolhida e remove esta",
          icon: LuRefreshCw,
          hasBottomDivider: true,
        },
        removeAll,
        {
          value: "delete-outdated",
          label: "Remover sessão desatualizada",
          icon: LuTrash2,
          variant: "danger",
        },
      ];
    }

    if (clipboard) {
      return [
        {
          value: "paste",
          label: "Colar informações copiadas",
          description: `De ${clipboard.label} · ${clipboard.dateLabel}`,
          icon: LuClipboardPaste,
          disabled: clipboard.sourceSessionId === session.id,
          hasBottomDivider: true,
        },
        removeAll,
      ];
    }

    return [removeAll];
  }, [assignments.length, isRemovingAll, canManageSessions, eventStatus, session.orphaned, session.id, clipboard]);

  const handleSelectAction = (value: ColumnActionValue) => {
    switch (value) {
      case "remove-all":
        onRemoveAll?.();
        break;
      case "copy":
        openCopy(session);
        break;
      case "sync":
        openSync(session);
        break;
      case "paste":
        requestPaste(session);
        break;
      case "delete-outdated":
        requestDelete(session);
        break;
    }
  };

  // Conteúdo "cru" (sem o div estilizado .body) — bodyWrapper (modo board)
  // é quem aplica .body + .isOver juntos no mesmo elemento
  // (DroppableSessionBody); sem bodyWrapper (modo lista), SessionColumn
  // aplica .body sozinho aqui embaixo.
  const canRearrange = Boolean(bodyWrapper);
  const isEditMode = isEditModeProp ?? canRearrange;

  const bodyContent =
    groups.length === 0 ? (
      assignments.length === 0 && canRearrange ? (
        <EmptyDraggable
          size="default"
          title="Arraste projetos ou formulários aqui"
          description="Use o botão “Projetos e formulários” para abrir a lista de itens"
        />
      ) : (
        <EmptyStateFallback
          title={
            assignments.length === 0
              ? "Nenhum projeto ou formulário designado nesta sessão"
              : "Nenhum item corresponde à busca"
          }
          icon={<VscFolderLibrary size={54} />}
        />
      )
    ) : (
      groups.map((group) => (
        <ProjectAssignableGroupCard
          key={group.projectId}
          group={group}
          renderAssignment={renderAssignment}
          isEditMode={canRearrange}
          onRemoveAllInSession={
            onRemoveProject ? () => onRemoveProject(group.projectId) : undefined
          }
          isRemovingAllInSession={isRemovingProject}
        />
      ))
    );

  const body = bodyWrapper ? (
    bodyWrapper(bodyContent)
  ) : (
    <div className={styles.body}>{bodyContent}</div>
  );

  return (
    <PresenceFloatingWrapper
      entries={editingEntries}
      fill={false}
      right="1.1rem"
      className={clsx(styles.wrapper, className)}
    >
      <div className={clsx(styles.column, session.orphaned && styles.orphaned)}>
        <div className={styles.header}>
          <div className={styles.headerMain}>
            <div className={styles.iconWrap} aria-hidden>
              <TbCalendarEvent />
            </div>

            <div className={styles.headerInfo}>
              {isEditMode && titleEdit.isEditing ? (
                <AutoExpandTextarea
                  value={titleEdit.localValue}
                  onValueChange={titleEdit.setLocalValue}
                  onBlur={commitTitleEdit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      commitTitleEdit();
                      return;
                    }
                    if (e.key === "Escape") announceStop(session.id);
                    titleEdit.handleKeyDown(e);
                  }}
                  placeholder="Título da sessão"
                  className={styles.sessionTitleInput}
                  fontWeight={700}
                  fontSize="0.9rem"
                  autoFocus
                  minRows={1}
                />
              ) : (
                <>
                  <h1
                    className={clsx(
                      styles.sessionTitle,
                      isEditMode && styles.editable,
                    )}
                    onClick={isEditMode ? startTitleEdit : undefined}
                    title={isEditMode ? "Clique para editar" : undefined}
                  >
                    {resolved.title || "Sessão sem nome"}
                  </h1>
                  <RemoteEditIndicator entries={titleEditors} />
                </>
              )}

              {isEditMode && descriptionEdit.isEditing ? (
                <AutoExpandTextarea
                  value={descriptionEdit.localValue}
                  onValueChange={descriptionEdit.setLocalValue}
                  onBlur={commitDescriptionEdit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      commitDescriptionEdit();
                      return;
                    }
                    if (e.key === "Escape") announceStop(session.id);
                    descriptionEdit.handleKeyDown(e);
                  }}
                  placeholder="Adicionar descrição..."
                  className={styles.sessionDescriptionInput}
                  fontSize="0.76rem"
                  autoFocus
                  minRows={1}
                />
              ) : (
                (resolved.description || isEditMode) && (
                  <>
                    <span
                      className={clsx(
                        styles.sessionDescription,
                        isEditMode && styles.editable,
                      )}
                      onClick={isEditMode ? startDescriptionEdit : undefined}
                      title={isEditMode ? "Clique para editar" : undefined}
                    >
                      {resolved.description || "Adicionar descrição..."}
                    </span>
                    <RemoteEditIndicator entries={descriptionEditors} />
                  </>
                )
              )}

              <span className={styles.sessionMeta}>
                {sessionPeriodLabel.main}
                {sessionPeriodLabel.sub && ` · ${sessionPeriodLabel.sub}`}
                {resolved.location && ` · ${resolved.location}`}
                {resolved.isVirtual != null &&
                  ` · ${resolved.isVirtual ? "Virtual" : "Presencial"}`}
              </span>
              {session.orphaned && (
                <span className={styles.orphanedBadge}>
                  <LuCalendarClock size={11} />
                  Sessão desatualizada
                </span>
              )}
            </div>
          </div>

          <div className={styles.headerActions}>
            <span
              className={clsx(styles.statusBadge, styles[`status-${status}`])}
            >
              {getSessionStatusLabel(status, eventStatus)}
            </span>

            {isEditMode && onUpdateSession && (
              <EditSessionInfoPopover
                session={session}
                resolved={resolved}
                isSaving={isUpdatingSession}
                onSave={(patch) => onUpdateSession(session.id, patch)}
                onOpen={() =>
                  announceStart("session-field", session.id, "info")
                }
                onClose={() => announceStop(session.id)}
                toggleClassName={styles.kebabTrigger}
              />
            )}
            {columnActions.length > 0 && (
              <ActionDropdown<ColumnActionValue>
                iconOnly
                buttonVariant="ghost"
                buttonScheme="neutral"
                showChevron={false}
                toggleDropdownClassName={styles.kebabTrigger}
                dropdownMaxWidth={320}
                actions={columnActions}
                onSelect={handleSelectAction}
                ariaLabel={`Ações da sessão ${session.title ?? ""}`}
              />
            )}
          </div>
        </div>

        <SearchWrap maxWidth="440px">
          <SearchDynamicInputField
            value={search}
            onChange={setSearch}
            placeholder="Buscar nesta sessão..."
            maxLength={200}
          />
        </SearchWrap>

        {body}
      </div>
    </PresenceFloatingWrapper>
  );
};

export default SessionColumn;
