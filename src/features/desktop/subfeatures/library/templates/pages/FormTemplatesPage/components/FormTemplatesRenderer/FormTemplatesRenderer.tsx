import React from "react";
import MobileFormTemplateList from "../MobileFormTemplateList/MobileFormTemplateList";
import FormTemplateGrid from "../FormTemplateGrid/FormTemplateGrid";
import { FormTemplatesRendererProps } from "./types";

const FormTemplatesRenderer: React.FC<FormTemplatesRendererProps> = ({
  formTemplates,
  isTabletDown,
  onMenuAction,
}) => {
  if (isTabletDown) {
    return (
      <MobileFormTemplateList
        formTemplates={formTemplates}
        onMenuAction={onMenuAction}
      />
    );
  }

  return (
    <FormTemplateGrid
      formTemplates={formTemplates}
      onMenuAction={onMenuAction}
    />
  );
};

export default FormTemplatesRenderer;
