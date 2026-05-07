import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./BuilderImportQuestionsSidebar.module.scss";
import { useBuilderImportQuestions } from "../../contexts/BuilderImportQuestionsContext";
import ImportQuestionsSidebarHeader from "./components/ImportQuestionsSidebarHeader";
import ImportQuestionsSidebarContent from "./components/ImportQuestionsSidebarContent";
import ImportQuestionsSidebarFooter from "./components/ImportQuestionsSidebarFooter";
import { importQuestionsSidebarAnimationVariants } from "./constants/import-questions-sidebar.animations";

const BuilderImportQuestionsSidebar: React.FC = () => {
  const { state, actions } = useBuilderImportQuestions();

  if (!state.sidebar.isOpen) return null;

  const selectedCount = state.selection.selectedItemIds.size;

  return (
    <AnimatePresence>
      <motion.div
        className={styles.sidebar}
        variants={importQuestionsSidebarAnimationVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        <ImportQuestionsSidebarHeader onClose={actions.closeSidebar} />

        <ImportQuestionsSidebarContent
          mappedForms={state.flatMappedForms}
          selectedItemIds={state.selection.selectedItemIds}
          onToggleItem={state.selection.toggleItem}
          onSelectAllFromForm={state.selection.handleSelectAllFromForm}
          isSelected={state.selection.isSelected}
          onSelectAllFromSection={state.selection.handleSelectAllFromSection}
        />

        <ImportQuestionsSidebarFooter
          selectedCount={selectedCount}
          isImporting={state.isImporting}
          onImport={actions.executeImport}
          onCancel={actions.closeSidebar}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default BuilderImportQuestionsSidebar;
