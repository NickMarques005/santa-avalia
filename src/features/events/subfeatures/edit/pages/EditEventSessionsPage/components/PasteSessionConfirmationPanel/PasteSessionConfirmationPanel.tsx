import React, { useEffect, useMemo, useState } from "react";
import { LuClipboardPaste } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import CustomCheckboxField from "@/shared/components/controls/input/CustomCheckboxField/CustomCheckboxField";
import {
  buildPasteDiff,
  getClipboardAssignmentsStillInSource,
  getLeftoverAssignments,
} from "@/features/events/helpers/session/sessionTransfer.helpers";
import { resolveSessionDisplayFields } from "../../helpers/resolveSessionDisplayFields.helper";
import { formatSessionTimeLabel } from "../../helpers/formatSessionTimeLabel.helper";
import styles from "./PasteSessionConfirmationPanel.module.scss";
import { PasteSessionConfirmationPanelProps } from "./types";

// Quantos nomes de formulário listar antes de resumir em "e mais N".
const MAX_LISTED_ASSIGNMENTS = 5;

// Confirmação do "Colar": mostra o que muda na sessão de destino (campos
// "atual → novo" e formulários movidos) e oferece remover a sessão
// desatualizada de origem. O estado do checkbox vive aqui (useState) e não via
// useConfirmAction: ReactNode passado por opções seria snapshot e não
// re-renderizaria ao marcar/desmarcar.
const PasteSessionConfirmationPanel: React.FC<PasteSessionConfirmationPanelProps> = ({
  isOpen,
  target,
  clipboard,
  sourceAssignments,
  period,
  isSubmitting = false,
  onClose,
  onConfirm,
}) => {
  const movable = useMemo(
    () => (clipboard ? getClipboardAssignmentsStillInSource(clipboard, sourceAssignments) : []),
    [clipboard, sourceAssignments],
  );
  const leftover = useMemo(
    () => getLeftoverAssignments(sourceAssignments, movable.map((item) => item.assignmentId)),
    [sourceAssignments, movable],
  );
  const hasLeftover = leftover.length > 0;

  const diffRows = useMemo(
    () => (clipboard && target ? buildPasteDiff(clipboard.values, clipboard.fields, target) : []),
    [clipboard, target],
  );

  const [deleteSource, setDeleteSource] = useState(false);

  // Padrão a cada abertura: remover a desatualizada só se NADA ficaria sem
  // sessão (todos os formulários dela vão junto). Com sobras, começa
  // desligado — remover exige o usuário assumir que as sobras ficam sem sessão.
  useEffect(() => {
    if (isOpen) setDeleteSource(!hasLeftover);
    // Só reinicia ao abrir/trocar de origem — mudanças de designação via socket
    // com o painel aberto não devem desfazer a escolha do usuário.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, clipboard?.sourceSessionId]);

  const targetTitle = target ? resolveSessionDisplayFields(target, period).title || "Sessão sem nome" : "";
  const listed = movable.slice(0, MAX_LISTED_ASSIGNMENTS);
  const hiddenCount = movable.length - listed.length;

  const handleConfirm = () =>
    onConfirm({ deleteSource, discardAssignments: deleteSource && hasLeftover });

  return (
    <ConfirmationFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      onConfirm={handleConfirm}
      isLoading={isSubmitting}
      title="Colar informações copiadas?"
      description={
        target ? (
          <>
            Destino: <strong>{targetTitle}</strong> · {formatSessionTimeLabel(target)}
          </>
        ) : undefined
      }
      icon={LuClipboardPaste}
      danger={false}
      scheme="primary"
      confirmText="Colar"
      cancelText="Cancelar"
    >
      <div className={styles.body}>
        {diffRows.length > 0 && (
          <div className={styles.block}>
            <span className={styles.blockTitle}>Informações</span>
            <ul className={styles.list}>
              {diffRows.map((row) => (
                <li key={row.field}>
                  <strong>{row.label}:</strong>{" "}
                  {row.current === null ? (
                    <span className={styles.muted}>vazio</span>
                  ) : (
                    <span className={row.overwrites ? styles.replaced : undefined}>{row.current}</span>
                  )}{" "}
                  → {row.next}
                </li>
              ))}
            </ul>
          </div>
        )}

        {movable.length > 0 && (
          <div className={styles.block}>
            <span className={styles.blockTitle}>
              {movable.length === 1 ? "1 formulário será movido" : `${movable.length} formulários serão movidos`}
            </span>
            <ul className={styles.list}>
              {listed.map((item) => (
                <li key={item.assignmentId}>
                  {item.formTitle} <span className={styles.muted}>· {item.projectName}</span>
                </li>
              ))}
              {hiddenCount > 0 && <li className={styles.muted}>e mais {hiddenCount}</li>}
            </ul>
            <p className={styles.note}>
              A janela de avaliação desses formulários passa a ser a desta sessão.
            </p>
          </div>
        )}

        <div className={styles.option}>
          <CustomCheckboxField
            label="Remover a sessão desatualizada após colar"
            checked={deleteSource}
            disabled={isSubmitting}
            onChange={setDeleteSource}
            size={20}
            labelFontSize="0.88rem"
            labelFontWeight={600}
            color={deleteSource ? "#d32f2f" : "#333"}
          />
          {deleteSource && hasLeftover ? (
            <p className={styles.warning}>
              {leftover.length === 1
                ? "1 formulário que não foi copiado vai ficar sem sessão."
                : `${leftover.length} formulários que não foram copiados vão ficar sem sessão.`}
            </p>
          ) : (
            <p className={styles.note}>
              {hasLeftover
                ? "A sessão desatualizada continua com os formulários que não foram copiados."
                : "Todos os formulários da sessão desatualizada vão junto — nada fica sem sessão."}
            </p>
          )}
        </div>
      </div>
    </ConfirmationFloatingPanel>
  );
};

export default PasteSessionConfirmationPanel;
