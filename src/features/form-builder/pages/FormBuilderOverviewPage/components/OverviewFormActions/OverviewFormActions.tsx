import React from "react";
import {
  LuPlus,
  LuUpload,
  LuEllipsisVertical,
  LuDownload,
  LuFileCog,
} from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./OverviewFormActions.module.scss";

interface OverviewFormActionsProps {
  onCreateFromScratch: () => void;
  onImport: () => void;
  onExport?: () => void;
  onManageTemplates?: () => void;
}

const OverviewFormActions: React.FC<OverviewFormActionsProps> = ({
  onCreateFromScratch,
  onImport,
  onExport,
  onManageTemplates,
}) => {
  const { isMobileLargeDown, isMobileDown } = useResponsive();

  return (
    <div className={styles.actions}>
      {!isMobileLargeDown && (
        <Button
          variant="outline"
          scheme="neutral"
          size="md"
          leftIcon={LuUpload}
          onClick={onImport}
        >
          Importar
        </Button>
      )}

      {isMobileDown ? (
        <IconToggleButton
          variant="filled"
          scheme="danger"
          size="md"
          radius="pill"
          icon={LuPlus}
          ariaLabel="Criar do Zero"
          onClick={onCreateFromScratch}
        />
      ) : (
        <Button
          variant="filled"
          scheme="danger"
          size="md"
          leftIcon={LuPlus}
          onClick={onCreateFromScratch}
        >
          Criar do Zero
        </Button>
      )}

      <ActionDropdown
        iconOnly
        buttonVariant="outline"
        buttonScheme="neutral"
        buttonSize="md"
        showChevron={false}
        icon={LuEllipsisVertical}
        ariaLabel="Mais ações do Form Builder"
        actions={[
          ...(isMobileLargeDown
            ? [{ label: "Importar", value: "import", icon: LuUpload }]
            : []),
          { label: "Exportar formulários", value: "export", icon: LuDownload },
          {
            label: "Gerenciar templates",
            value: "manage_templates",
            icon: LuFileCog,
          },
        ]}
        onSelect={(value) => {
          if (value === "import") onImport();
          if (value === "export") onExport?.();
          if (value === "manage_templates") onManageTemplates?.();
        }}
      />
    </div>
  );
};

export default OverviewFormActions;
