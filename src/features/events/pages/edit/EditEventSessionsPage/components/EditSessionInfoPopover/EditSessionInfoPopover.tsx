import React, { useRef, useState } from "react";
import { LuMapPin, LuMonitor, LuUsers } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import ChoiceButtonList from "@/shared/components/controls/toggle/group/ChoiceButtonList";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import styles from "./EditSessionInfoPopover.module.scss";
import { EditSessionInfoPopoverProps } from "./types";

type VirtualChoice = "inherit" | "in-person" | "virtual";

const resolveInitialChoice = (isVirtual?: boolean | null): VirtualChoice => {
  if (isVirtual == null) return "inherit";
  return isVirtual ? "virtual" : "in-person";
};

const VIRTUAL_CHOICE_OPTIONS: ViewToggleOption<VirtualChoice>[] = [
  { value: "inherit", label: "Herdar do horário" },
  { value: "in-person", label: "Presencial", icon: LuUsers },
  { value: "virtual", label: "Virtual", icon: LuMonitor },
];

const EditSessionInfoPopover: React.FC<EditSessionInfoPopoverProps> = ({
  session,
  resolved,
  onSave,
  isSaving = false,
  onOpen,
  onClose,
  toggleClassName
}) => {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState(session.location ?? "");
  const [virtualChoice, setVirtualChoice] = useState<VirtualChoice>(
    resolveInitialChoice(session.isVirtual),
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  // Snapshot capturado na abertura — usado só pra saber se algo mudou de
  // fato (handleOpen pode reabrir com valores diferentes se a sessão foi
  // atualizada por outro colaborador nesse meio-tempo).
  const baselineRef = useRef({ location: session.location ?? "", virtualChoice: resolveInitialChoice(session.isVirtual) });

  const handleOpen = () => {
    const initialLocation = session.location ?? "";
    const initialVirtualChoice = resolveInitialChoice(session.isVirtual);
    setLocation(initialLocation);
    setVirtualChoice(initialVirtualChoice);
    baselineRef.current = { location: initialLocation, virtualChoice: initialVirtualChoice };
    setOpen(true);
    onOpen?.();
  };

  const handleClose = () => {
    setOpen(false);
    onClose?.();
  };

  const hasChanges =
    location.trim() !== baselineRef.current.location.trim() ||
    virtualChoice !== baselineRef.current.virtualChoice;

  const handleSave = () => {
    if (!hasChanges) return;
    onSave({
      location: location.trim() || null,
      isVirtual: virtualChoice === "inherit" ? null : virtualChoice === "virtual",
    });
    handleClose();
  };

  return (
    <>
      <IconToggleButton
        ref={triggerRef}
        icon={LuMapPin}
        iconSize={16}
        ariaLabel="Editar informações da sessão"
        title="Editar informações da sessão"
        variant="ghost"
        scheme="neutral"
        active={open}
        onClick={handleOpen}
        className={toggleClassName}
      />

      <BasePopover isOpen={open} onClose={handleClose} triggerRef={triggerRef} maxWidth={280}>
        <div className={styles.panel}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor={`session-location-${session.id}`}>
              Local
            </label>
            <BaseInputField
              id={`session-location-${session.id}`}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={resolved.locationInherited ? resolved.location || "Local do horário" : "Local"}
            />
          </div>

          <div className={styles.field}>
            <span className={styles.label}>Modalidade</span>
            <ChoiceButtonList
              options={VIRTUAL_CHOICE_OPTIONS}
              value={virtualChoice}
              onChange={setVirtualChoice}
              ariaLabel="Modalidade da sessão"
            />
          </div>

          <Button
            size="sm"
            onClick={handleSave}
            loading={isSaving}
            disabled={!hasChanges}
            className={styles.saveButton}
          >
            Salvar
          </Button>
        </div>
      </BasePopover>
    </>
  );
};

export default EditSessionInfoPopover;
