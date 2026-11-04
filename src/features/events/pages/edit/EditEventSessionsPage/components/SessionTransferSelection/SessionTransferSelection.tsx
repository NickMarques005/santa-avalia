import React, { useMemo } from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  SESSION_COPY_FIELDS,
  SESSION_COPY_FIELD_LABELS,
  formatFieldValue,
  getOwnFieldValue,
} from "@/features/events/helpers/session/sessionTransfer.helpers";
import { groupAssignmentsByProject } from "../../helpers/groupAssignmentsByProject.helper";
import styles from "./SessionTransferSelection.module.scss";
import { SessionTransferSelectionProps } from "./types";
import { LuFolder } from "react-icons/lu";

const SessionTransferSelection: React.FC<SessionTransferSelectionProps> = ({
  session,
  assignments,
  selectedFields,
  onToggleField,
  selectedAssignmentIds,
  onToggleAssignment,
  onToggleAllAssignments,
  disabled = false,
}) => {
  const groups = useMemo(
    () => groupAssignmentsByProject(assignments),
    [assignments],
  );
  const selectedIds = useMemo(
    () => new Set(selectedAssignmentIds),
    [selectedAssignmentIds],
  );
  // Campo sem valor próprio na sessão (não foi editado) usa o padrão do
  // horário do evento — não há o que copiar, então a linha fica desabilitada.
  const hasUneditedFields = SESSION_COPY_FIELDS.some(
    (field) => getOwnFieldValue(session, field) === null,
  );
  const allAssignmentsSelected =
    assignments.length > 0 &&
    assignments.every((item) => selectedIds.has(item.assignmentId));

  return (
    <div className={styles.root}>
      <section className={styles.section}>
        <h4 className={styles.sectionTitle}>Informações da sessão</h4>
        {hasUneditedFields && (
          <p className={styles.hint}>
            Só é possível copiar o que foi editado nesta sessão. Informações
            não editadas seguem o padrão do horário do evento.
          </p>
        )}
        <ul className={styles.list}>
          {SESSION_COPY_FIELDS.map((field) => {
            const value = getOwnFieldValue(session, field);
            const isEmpty = value === null;
            const isDisabled = disabled || isEmpty;
            const checked = !isEmpty && selectedFields.includes(field);
            return (
              <li
                key={field}
                className={clsx(styles.row, isDisabled && styles.rowDisabled)}
                onClick={() => !isDisabled && onToggleField(field)}
              >
                <DefaultCheckbox
                  size={20}
                  checked={checked}
                  disabled={isDisabled}
                  onChange={() => onToggleField(field)}
                  ariaLabel={`Copiar ${SESSION_COPY_FIELD_LABELS[field]}`}
                  color={isEmpty ? "#999" : "#333"}
                />
                <span className={styles.rowText}>
                  <span className={styles.rowLabel}>
                    {SESSION_COPY_FIELD_LABELS[field]}
                  </span>
                  <span
                    className={clsx(
                      styles.rowValue,
                      isEmpty && styles.rowValueMuted,
                    )}
                  >
                    {isEmpty
                      ? "Não editado nesta sessão — nada para copiar"
                      : formatFieldValue(field, value)}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h4 className={styles.sectionTitle}>
            Formulários designados
            {assignments.length > 0 ? ` (${assignments.length})` : ""}
          </h4>
          {assignments.length > 0 && (
            <button
              type="button"
              className={styles.linkButton}
              disabled={disabled}
              onClick={() => onToggleAllAssignments(!allAssignmentsSelected)}
            >
              {allAssignmentsSelected ? "Desmarcar todos" : "Selecionar todos"}
            </button>
          )}
        </div>

        {assignments.length === 0 ? (
          <p className={styles.empty}>
            Esta sessão não tem formulários designados.
          </p>
        ) : (
          <>
            <p className={styles.hint}>
              Os formulários escolhidos são <strong>movidos</strong> para a
              sessão de destino — um formulário só pode estar em uma sessão por
              vez.
            </p>
            <div className={styles.groups}>
              {groups.map((group) => (
                <div key={group.projectId} className={styles.group}>
                  <div className={styles.groupHeader}>
                    <LuFolder />
                    <span className={styles.groupTitle}>
                      {" "}
                      {group.projectName}
                    </span>
                  </div>

                  <ul className={styles.list}>
                    {group.assignments.map((item) => (
                      <li
                        key={item.assignmentId}
                        className={clsx(
                          styles.row,
                          disabled && styles.rowDisabled,
                        )}
                        onClick={() =>
                          !disabled && onToggleAssignment(item.assignmentId)
                        }
                      >
                        <DefaultCheckbox
                          size={20}
                          checked={selectedIds.has(item.assignmentId)}
                          disabled={disabled}
                          onChange={() => onToggleAssignment(item.assignmentId)}
                          ariaLabel={`Mover ${item.formTitle}`}
                          color={disabled ? "#999" : "#333"}
                        />
                        <span className={styles.rowText}>
                          <span className={styles.rowLabel}>
                            {item.formTitle}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default SessionTransferSelection;
