import React from "react";
import DraggableFloating from "@/shared/components/overlay/draggable-floating/DraggableFloating";
import useOpenFormSession from "@/features/form-builder/hooks/useOpenFormSession";
import FormSessionPill from "@/features/form-builder/components/FormSessionPill";

/** Liga a sessão do form aberto (regra) ao pill (UI) dentro da casca arrastável. */
const FormSessionPillController: React.FC = () => {
  const { visible, session, saveState, statusLabel, people, open, retry, close } = useOpenFormSession();
  if (!visible || !session) return null;

  return (
    <DraggableFloating
      storageKey="santa-avalia:form-session-pill:position"
      ariaLabel={`Formulário aberto: ${session.title || "sem título"}. Use as setas para mover.`}
    >
      <FormSessionPill
        title={session.title}
        statusLabel={statusLabel}
        saveState={saveState}
        people={people}
        onOpen={open}
        onClose={close}
        onRetry={retry}
      />
    </DraggableFloating>
  );
};

export default FormSessionPillController;
