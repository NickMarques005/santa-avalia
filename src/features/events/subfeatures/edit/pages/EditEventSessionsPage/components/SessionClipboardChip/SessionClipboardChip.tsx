import React from "react";
import { LuClipboardCopy, LuX } from "react-icons/lu";
import { useSessionTransfer } from "@/features/events/subfeatures/edit/contexts/SessionTransferContext";
import styles from "./SessionClipboardChip.module.scss";

// Indica na toolbar o que está no clipboard de sessões (copiado de uma sessão
// desatualizada) — é por ele que o usuário sabe que "Colar informações
// copiadas" está disponível no menu das sessões atuais. Some sem clipboard.
const SessionClipboardChip: React.FC = () => {
  const { clipboard, clearClipboard, canManageSessions } = useSessionTransfer();
  if (!clipboard || !canManageSessions) return null;

  const parts: string[] = [];
  if (clipboard.fields.length > 0) {
    parts.push(
      `${clipboard.fields.length} ${clipboard.fields.length === 1 ? "informação" : "informações"}`,
    );
  }
  if (clipboard.assignmentIds.length > 0) {
    parts.push(
      `${clipboard.assignmentIds.length} ${
        clipboard.assignmentIds.length === 1 ? "formulário" : "formulários"
      }`,
    );
  }

  return (
    <div className={styles.chip} role="status">
      <LuClipboardCopy size={15} className={styles.icon} aria-hidden />
      <span className={styles.text}>
        <strong>Copiado:</strong> {clipboard.label} · {clipboard.dateLabel}
        {parts.length > 0 && ` · ${parts.join(" e ")}`}
      </span>
      <button
        type="button"
        className={styles.clear}
        onClick={clearClipboard}
        aria-label="Limpar o que foi copiado"
        title="Limpar"
      >
        <LuX size={14} />
      </button>
    </div>
  );
};

export default SessionClipboardChip;
