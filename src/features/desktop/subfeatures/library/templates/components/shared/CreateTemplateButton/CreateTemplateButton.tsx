import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import { CreateTemplateButtonProps } from "./types";

// forwardRef — a popover de escolha de recurso (CreateTemplateTypePopover)
// se ancora nesse botão via `triggerRef`.
const CreateTemplateButton = React.forwardRef<
  HTMLButtonElement,
  CreateTemplateButtonProps
>(({ icon: Icon, onCreateTemplate }, ref) => {
  return (
    <Button ref={ref} scheme="action" leftIcon={Icon} onClick={onCreateTemplate}>
      Criar template
    </Button>
  );
});

CreateTemplateButton.displayName = "CreateTemplateButton";

export default CreateTemplateButton;
