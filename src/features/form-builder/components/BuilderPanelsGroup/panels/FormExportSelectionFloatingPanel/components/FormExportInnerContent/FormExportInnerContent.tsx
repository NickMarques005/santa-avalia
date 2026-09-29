import React, { useMemo, useState } from "react";
import { LuDownload } from "react-icons/lu";
import styles from "./FormExportInnerContent.module.scss";
import { useTabNavigation } from "@/shared/hooks/internal-navigation/useTabNavigation";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelWrapper from "@/shared/components/overlay/floating-panel/FloatingPanelWrapper";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import ExportTabBar from "../ExportTabBar";
import ExportSelectionViewNavigation from "../views/ExportSelectionViewNavigation";
import ExportDestinationStep from "../ExportDestinationStep";
import { useFormExportSelection } from "@/features/form-builder/contexts/FormExportSelectionContext/useFormExportSelection";
import { FormExportInnerContentProps } from "./types";

const FormExportInnerContent: React.FC<FormExportInnerContentProps> = ({ onClose }) => {
  const { state, actions } = useFormExportSelection();
  const { selection } = state;
  const { activeTab, previousTab, onTabChange } = useTabNavigation<FormSelectionTabType>("recent");
  const [isDestinationOpen, setIsDestinationOpen] = useState(false);

  const handleTabChange = (tab: FormSelectionTabType) => {
    actions.setActiveTab(tab);
    onTabChange(tab);
  };

  const selectedFormIds = useMemo(
    () => Array.from(selection.selectedFormIds.keys()),
    [selection.selectedFormIds],
  );
  const selectedCount = selectedFormIds.length;

  const handleDone = () => {
    setIsDestinationOpen(false);
    actions.closePanel();
    onClose();
  };

  return (
    <div className={styles.panelInner}>
      <FloatingPanelHeader
        title="Exportar formulários"
        subtitle="Selecione os formulários que deseja exportar"
        icon={LuDownload}
        onClose={onClose}
      />

      <FloatingPanelWrapper
        overlay={
          <RetractableSidebar
            open={isDestinationOpen}
            onClose={() => setIsDestinationOpen(false)}
            contained
            size="sm"
            width="440px"
            title="Exportar formulários"
            subtitle="Escolha como deseja utilizar ou compartilhar os formulários selecionados."
            icon={LuDownload}
          >
            <ExportDestinationStep formIds={selectedFormIds} onDone={handleDone} />
          </RetractableSidebar>
        }
      >
        <div className={styles.toolbarWrapper}>
          <SearchDynamicInputField
            value={state.panel.searchQuery}
            onChange={actions.setSearchQuery}
            placeholder="Pesquisar formulários"
            variant="outlined"
            inputSize="md"
            showClear
          />
          <ExportTabBar activeTab={activeTab} onTabChange={handleTabChange} />
        </div>

        <FloatingPanelContent>
          <ExportSelectionViewNavigation activeTab={activeTab} previousTab={previousTab} />
        </FloatingPanelContent>
      </FloatingPanelWrapper>

      <FloatingPanelFooter alignment="between">
        <p className={styles.selectionCount}>
          {selectedCount > 0
            ? `${selectedCount} formulário${selectedCount > 1 ? "s" : ""} selecionado${selectedCount > 1 ? "s" : ""}`
            : "Selecione ao menos 1 formulário para exportar"}
        </p>
        <Button
          leftIcon={LuDownload}
          onClick={() => setIsDestinationOpen(true)}
          disabled={selectedCount === 0}
        >
          Exportar
        </Button>
      </FloatingPanelFooter>
    </div>
  );
};

export default FormExportInnerContent;
