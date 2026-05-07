import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./FormSelectionInnerContent.module.scss";
import { useTabNavigation } from "@/shared/hooks/internal-navigation/useTabNavigation";
import { FormSelectionTabType } from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";
import ImportQuestionsHeader from "../FormSelectionHeader";
import ImportQuestionsTabBar from "../FormSelectionTabBar";
import ImportQuestionsViewNavigation from "../views/FormSelectionViewNavigation";
import { FormSelectionInnerContentProps } from "./types";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import { TbFileImport } from "react-icons/tb";

const FormSelectionInnerContent: React.FC<FormSelectionInnerContentProps> = ({
  onClose,
}) => {
  const { state, actions } = useBuilderFormSelection();
  const { selection } = state;
  const { activeTab, previousTab, onTabChange } =
    useTabNavigation<FormSelectionTabType>("recent");

  const handleTabChange = (tab: FormSelectionTabType) => {
    actions.setActiveTab(tab);
    onTabChange(tab);
  };

  const handleExecuteFormInsertion = async () => {
    await actions.confirmSelection();
  };

  const selectedCount = selection.selectedFormIds.size;

  return (
    <div className={styles.panelInner}>
      <div className={styles.headerWrapper}>
        <ImportQuestionsHeader
          searchQuery={state.panel.searchQuery}
          onSearchChange={actions.setSearchQuery}
          onClose={onClose}
          closeDisabled={state.isInsertingForms}
        />

        <div className={styles.tabBarWrapper}>
          <ImportQuestionsTabBar
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
        </div>
      </div>

      <div className={styles.content}>
        <ImportQuestionsViewNavigation
          activeTab={activeTab}
          previousTab={previousTab}
        />
      </div>

      <div className={styles.actionsContainer}>
        <Button
          scheme="neutral"
          variant="outline"
          onClick={onClose}
          disabled={state.isInsertingForms}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={TbFileImport}
          onClick={handleExecuteFormInsertion}
          disabled={selectedCount === 0 || state.isInsertingForms}
          loading={state.isInsertingForms}
        >{`Importar ${selectedCount > 0 ? `(${selectedCount})` : ""}`}</Button>
      </div>
    </div>
  );
};

export default FormSelectionInnerContent;
