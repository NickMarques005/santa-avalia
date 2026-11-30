import React from "react";
import { LuCheck, LuPencil, LuSearch, LuSettings2 } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import SessionClipboardChip from "../SessionClipboardChip";
import styles from "./SessionsToolbar.module.scss";
import { SessionsToolbarProps } from "./types";

// Presença de página (CollaboratorStack) foi movida para
// EditEventSessionsPageHeader (topo da página, ver RDN de Colaboração) — este
// toolbar não a renderiza mais.
const SessionsToolbar: React.FC<SessionsToolbarProps> = ({
  isEditMode,
  structureLocked = false,
  onToggleEditMode,
  onOpenSidebar,
  onOpenSettings,
}) => {
  return (
    <div className={styles.toolbar}>
      <div className={styles.editToggleGroup}>
        <EventPermissionGate require="canManageSessions">
          <Button
            leftIcon={isEditMode ? LuCheck : LuPencil}
            variant={isEditMode ? "filled" : "outline"}
            scheme={isEditMode ? "primary" : "neutral"}
            onClick={onToggleEditMode}
          >
            {isEditMode ? "Concluir edição" : "Editar Sessões"}
          </Button>
        </EventPermissionGate>
      </div>

      <div className={styles.actions}>
        <SessionClipboardChip />
        {isEditMode && !structureLocked && (
          <Button
            leftIcon={LuSearch}
            variant="outline"
            scheme="neutral"
            onClick={onOpenSidebar}
          >
            Projetos e formulários
          </Button>
        )}
        <Button
          leftIcon={LuSettings2}
          variant="outline"
          scheme="neutral"
          onClick={onOpenSettings}
        >
          Configurações
        </Button>
      </div>
    </div>
  );
};

export default SessionsToolbar;
