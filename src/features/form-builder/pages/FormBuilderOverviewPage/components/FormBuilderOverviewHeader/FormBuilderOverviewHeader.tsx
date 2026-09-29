import BaseAppHeader from "@/features/app/components/BaseAppHeader";
import React from "react";
import { LuFilePenLine, LuFileText } from "react-icons/lu";
import OverviewFormActions from "../OverviewFormActions";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink/ButtonLink";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

interface FormBuilderOverviewHeaderProps {
  onCreateFromScratch: () => void;
  onImport: () => void;
  onExport?: () => void;
  onManageTemplates?: () => void;
}

const FormBuilderOverviewHeader: React.FC<FormBuilderOverviewHeaderProps> = ({
  onCreateFromScratch,
  onImport,
  onExport,
  onManageTemplates,
}) => {
  return (
    <BaseAppHeader
      icon={LuFilePenLine}
      title="Form Builder"
      subtitle="Crie e gerencie seus formulários"
    >
      <ButtonLink to={CompleteDesktopPaths.WORKSPACE_MY_FORMS} variant="glass">
        <LuFileText />
        Meus Formulários
      </ButtonLink>
      <OverviewFormActions
        onCreateFromScratch={onCreateFromScratch}
        onImport={onImport}
        onExport={onExport}
        onManageTemplates={onManageTemplates}
      />
    </BaseAppHeader>
  );
};

export default FormBuilderOverviewHeader;
