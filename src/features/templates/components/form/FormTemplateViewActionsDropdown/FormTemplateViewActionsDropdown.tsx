import React, { useMemo, useState } from "react";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditFormTemplateSidebar from "@/features/templates/components/form/EditFormTemplateSidebar";
import SingleFormTemplateExportFloatingPanel from "@/features/templates/components/form/export/SingleFormTemplateExportFloatingPanel";
import AddFormTemplateToEventsFloatingPanel from "@/features/templates/components/form/AddFormTemplateToEventsFloatingPanel";
import { useFormTemplateActions } from "@/features/templates/hooks/useFormTemplateActions";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { manageFormTemplatesDropdownOptions } from "@/features/templates/constants/manageFormTemplatesDropdown.options";
import {
  FormTemplateDetailActionType,
  useTemplateInEventActionOption,
} from "@/features/templates/constants/formTemplateDetailActionDropdown.options";
import { canEditTemplate, canArchiveOrDeleteTemplate } from "@/features/templates/helpers/templatePermission.helper";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { FormTemplate } from "@/features/templates/types/template-form.types";

interface FormTemplateViewActionsDropdownProps {
  template: FormTemplate;
}

// Ações do header de FormTemplateDetailsPage — reaproveita o mesmo handler
// de edit/duplicate/export/archive/delete da listagem (useFormTemplateActions,
// ver FormTemplatesPageLayout), passando só este template. "Usar em um
// evento" é a única ação nova, aberta a qualquer viewer (não filtrada por
// permissão de dono) — ver useAddFormTemplateToEvents.
const FormTemplateViewActionsDropdown: React.FC<FormTemplateViewActionsDropdownProps> = ({
  template,
}) => {
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const [isUseInEventOpen, setIsUseInEventOpen] = useState(false);

  const { handleMenuAction, confirmationProps, editTarget, closeEdit, exportTarget, closeExport } =
    useFormTemplateActions({ templates: [template] });

  const item = useMemo(() => mapFormTemplateToEditFormTemplateItem(template), [template]);

  const actions = useMemo<ActionDropdownOption<FormTemplateDetailActionType>[]>(() => {
    const canEdit = canEditTemplate(template, user?.id, isAdmin);
    const canArchiveOrDelete = canArchiveOrDeleteTemplate(template, user?.id, isAdmin);
    const manageActions = manageFormTemplatesDropdownOptions.filter((option) => {
      if (option.value === "view") return false;
      if (option.value === "edit") return canEdit;
      if (option.value === "archive" || option.value === "delete") return canArchiveOrDelete;
      return true;
    });

    return [
      { ...useTemplateInEventActionOption, hasBottomDivider: manageActions.length > 0 },
      ...manageActions,
    ];
  }, [template, user?.id, isAdmin]);

  const handleSelect = (value: FormTemplateDetailActionType) => {
    if (value === "use-in-event") {
      setIsUseInEventOpen(true);
      return;
    }
    handleMenuAction(value, item);
  };

  return (
    <>
      <ActionDropdown
        actions={actions}
        onSelect={handleSelect}
        iconSize={20}
        ariaLabel="Ações do template"
        showChevron={false}
        buttonVariant="ghost"
        buttonScheme="neutral"
      />

      <ConfirmationFloatingPanel {...confirmationProps} />

      <EditFormTemplateSidebar open={!!editTarget} onClose={closeEdit} template={editTarget} />

      <SingleFormTemplateExportFloatingPanel isOpen={!!exportTarget} onClose={closeExport} template={exportTarget} />

      <AddFormTemplateToEventsFloatingPanel
        template={isUseInEventOpen ? template : null}
        onClose={() => setIsUseInEventOpen(false)}
      />
    </>
  );
};

export default FormTemplateViewActionsDropdown;
