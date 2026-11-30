import React, { useEffect, useState } from "react";
import { LuClipboardCopy } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import { getCopyableFields } from "@/features/events/helpers/session/sessionTransfer.helpers";
import type { SessionCopyField } from "@/features/events/subfeatures/edit/types/session/event-session.types";
import SessionTransferSelection from "../SessionTransferSelection";
import { formatSessionTimeLabel } from "../../helpers/formatSessionTimeLabel.helper";
import { CopySessionFloatingPanelProps } from "./types";

// "Copiar" de uma sessão desatualizada: escolhe quais campos e quais
// formulários designados vão para o clipboard (SessionTransferContext). Nada
// é enviado ao backend aqui — o conteúdo real só é lido na hora de colar.
const CopySessionFloatingPanel: React.FC<CopySessionFloatingPanelProps> = ({
  isOpen,
  session,
  assignments,
  onClose,
  onConfirm,
}) => {
  const [fields, setFields] = useState<SessionCopyField[]>([]);
  const [assignmentIds, setAssignmentIds] = useState<string[]>([]);

  // Cada abertura começa com tudo que dá para copiar marcado — o caso comum
  // é levar a sessão inteira; desmarcar é o ajuste fino.
  useEffect(() => {
    if (!isOpen || !session) return;
    setFields(getCopyableFields(session));
    setAssignmentIds(assignments.map((item) => item.assignmentId));
    // Só reinicia ao abrir/trocar de sessão — as designações podem mudar via
    // socket com o painel aberto e isso não deve desfazer a escolha do usuário.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, session?.id]);

  const toggleField = (field: SessionCopyField) =>
    setFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field],
    );

  const toggleAssignment = (id: string) =>
    setAssignmentIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const toggleAllAssignments = (checked: boolean) =>
    setAssignmentIds(
      checked ? assignments.map((item) => item.assignmentId) : [],
    );

  // Ids que sumiram da sessão (movidos por outro usuário) enquanto o painel
  // estava aberto não entram no clipboard.
  const currentIds = new Set(assignments.map((item) => item.assignmentId));
  const effectiveAssignmentIds = assignmentIds.filter((id) =>
    currentIds.has(id),
  );
  const hasSelection = fields.length > 0 || effectiveAssignmentIds.length > 0;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
    >
      <FloatingPanelHeader
        title="Copiar sessão"
        icon={LuClipboardCopy}
        subtitle={
          session
            ? `Escolha o que levar de ${formatSessionTimeLabel(session)} para colar em outra sessão.`
            : undefined
        }
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper>
          {session && (
            <SessionTransferSelection
              session={session}
              assignments={assignments}
              selectedFields={fields}
              onToggleField={toggleField}
              selectedAssignmentIds={assignmentIds}
              onToggleAssignment={toggleAssignment}
              onToggleAllAssignments={toggleAllAssignments}
            />
          )}
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          scheme="primary"
          variant="filled"
          disabled={!hasSelection}
          onClick={() =>
            onConfirm({ fields, assignmentIds: effectiveAssignmentIds })
          }
        >
          Copiar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default CopySessionFloatingPanel;
