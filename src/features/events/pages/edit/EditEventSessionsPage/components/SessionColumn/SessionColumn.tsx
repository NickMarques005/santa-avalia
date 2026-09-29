import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuCalendarClock, LuTrash2 } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import EmptyDraggable from "@/shared/components/utility/drag/EmptyDraggable";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import useInlineEditableText from "@/shared/hooks/ui/useInlineEditableText";
import { useSessionsEditingPresence } from "@/features/events/contexts/edit/SessionsEditingPresenceContext";
import ProjectAssignableGroupCard from "../cards/ProjectAssignableGroupCard";
import EditSessionInfoPopover from "../EditSessionInfoPopover";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import RemoteEditIndicator from "@/shared/components/collaboration/RemoteEditIndicator";
import { groupAssignmentsByProject } from "../../helpers/groupAssignmentsByProject.helper";
import { resolveSessionDisplayFields } from "../../helpers/resolveSessionDisplayFields.helper";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import {
  getSessionStatus,
  SESSION_STATUS_LABELS,
} from "../../helpers/getSessionStatus.helper";
import styles from "./SessionColumn.module.scss";
import { SessionColumnProps } from "./types";
import { TbCalendarEvent } from "react-icons/tb";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import { VscFolderLibrary } from "react-icons/vsc";

type ColumnActionValue = "remove-all";

const SessionColumn: React.FC<SessionColumnProps> = ({
  session,
  assignments,
  renderAssignment,
  now,
  onRemoveAll,
  isRemovingAll = false,
  onRemoveProject,
  isRemovingProject = false,
  bodyWrapper,
  period,
  onUpdateSession,
  isUpdatingSession = false,
  className,
}) => {
  const [search, setSearch] = useState("");
  const resolved = useMemo(
    () => resolveSessionDisplayFields(session, period),
    [session, period],
  );
  const status = useMemo(() => getSessionStatus(session, now), [session, now]);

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

  const handleSelectAction = (value: ColumnActionValue) => {
    if (value === "remove-all") onRemoveAll?.();
  };

  // Conteúdo "cru" (sem o div estilizado .body) — bodyWrapper (modo board)
  // é quem aplica .body + .isOver juntos no mesmo elemento
  // (DroppableSessionBody); sem bodyWrapper (modo lista), SessionColumn
  // aplica .body sozinho aqui embaixo.
  const isEditMode = Boolean(bodyWrapper);

  const bodyContent =
    groups.length === 0 ? (
      assignments.length === 0 && isEditMode ? (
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
          isEditMode={isEditMode}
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
    <div className={clsx(styles.wrapper, className)}>
      {editingEntries.length > 0 && (
        <ObjectPresenceBadge
          entries={editingEntries}
          className={styles.presenceStack}
        />
      )}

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
              <span className={styles.statusDot} aria-hidden />
              {SESSION_STATUS_LABELS[status]}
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
            <ActionDropdown<ColumnActionValue>
              iconOnly
              buttonVariant="ghost"
              buttonScheme="neutral"
              showChevron={false}
              toggleDropdownClassName={styles.kebabTrigger}
              dropdownMaxWidth={320}
              actions={[
                {
                  value: "remove-all",
                  label: "Remover todos os itens designados",
                  icon: LuTrash2,
                  variant: "danger",
                  disabled: assignments.length === 0 || isRemovingAll,
                },
              ]}
              onSelect={handleSelectAction}
              ariaLabel={`Ações da sessão ${session.title ?? ""}`}
            />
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
    </div>
  );
};

export default SessionColumn;
