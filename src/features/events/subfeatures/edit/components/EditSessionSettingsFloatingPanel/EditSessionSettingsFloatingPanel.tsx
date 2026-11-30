import React from "react";
import { LuCalendarClock, LuSave, LuSettings2 } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventSessionSettings } from "@/features/events/subfeatures/edit/contexts/EditEventSessionSettingsContext";
import { useEditSessionSettingsBehavior } from "@/features/events/hooks/useEditSessionSettingsBehavior";
import styles from "./EditSessionSettingsFloatingPanel.module.scss";

const SESSION_MODE_OPTIONS = [
  {
    value: "free",
    label: "Livre — designação de sessão é opcional",
  },
  {
    value: "assigned",
    label: "Designada — avaliação só libera dentro da janela da sessão",
  },
];

// Escopo v1 (progress/RDN-3H-event-sessions.md §7): só edita
// sessionMode. Só editável enquanto o evento está em rascunho (mesma trava
// usada em todo o resto do app para "evento ainda editável").
const EditSessionSettingsFloatingPanel: React.FC = () => {
  const { isOpen, close } = useEditEventSessionSettings();
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;
  const eventId = event?.id ?? null;
  const isEditable = !event?.isPublished;

  const { sessionMode, setSessionMode, submit, isSubmitting } =
    useEditSessionSettingsBehavior({
      eventId,
      currentSessionMode: event?.settings?.evaluation?.sessionMode,
      isEditable,
      onDone: close,
    });

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={close} size="sm">
      <FloatingPanelHeader
        title="Configurações de sessões"
        icon={LuCalendarClock}
        subtitle="Defina se a designação de sessão trava a liberação de avaliação."
        onClose={close}
      />

      <FloatingPanelContent>
        {!isEditable && (
          <p className={styles.disabledNotice}>
            O evento já está publicado — despublique-o para alterar o modo de
            sessões.
          </p>
        )}

        <CustomWrapper padding={"1.25rem"} variant="outlined" >
          <ContentSection title="Modo de sessões" compact  groupIcon={LuSettings2}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Modo</span>
              <FormSelectField
                id="edit-session-settings-mode"
                value={sessionMode}
                onChange={(e) =>
                  setSessionMode(e.target.value as "assigned" | "free")
                }
                options={SESSION_MODE_OPTIONS}
                disabled={!isEditable}
              />
              <span className={styles.fieldHint}>
                {sessionMode === "assigned"
                  ? "Um vínculo formulário×projeto só pode ser avaliado dentro da janela da sessão designada a ele."
                  : "Sessões continuam existindo e podem ser usadas como agenda, mas não bloqueiam avaliação."}
              </span>
            </div>
          </ContentSection>
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={close}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuSave}
          onClick={submit}
          loading={isSubmitting}
          disabled={!isEditable}
        >
          Salvar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default EditSessionSettingsFloatingPanel;
