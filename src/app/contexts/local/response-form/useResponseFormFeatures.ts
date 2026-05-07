import { useAutoSave } from "./AutoSaveContext";
import { useFormProgressBar } from "./FormProgressBarContext";
import { useQuestionNumbering } from "./QuestionNumberingContext";
import { useQuestionPagination } from "./QuestionPaginationContext";
import { useQuestionShuffle } from "./QuestionShuffleContext";
import { useSubmitConfirmation } from "./SubmitConfirmationContext";

// Hook agregado que retorna todas as funcionalidades de response form

export const useResponseFormFeatures = () => {
  const numbering = useQuestionNumbering();
  const pagination = useQuestionPagination();
  const autoSave = useAutoSave();
  const submitConfirmation = useSubmitConfirmation();
  const shuffle = useQuestionShuffle();
  const formProgressBar = useFormProgressBar();

  return {
    // Question Numbering
    numbering: {
      isEnabled: numbering.isEnabled,
      getQuestionNumber: numbering.getQuestionNumber,
      getQuestionNumberInSection: numbering.getQuestionNumberInSection,
      totalQuestions: numbering.totalQuestions,
    },

    // Question Pagination
    pagination: {
      isEnabled: pagination.isEnabled,
      currentPage: pagination.currentPage,
      totalPages: pagination.totalPages,
      currentPageContent: pagination.currentPageContent,
      canGoBack: pagination.canGoBack,
      canGoForward: pagination.canGoForward,
      isLastPage: pagination.isLastPage,
      progress: pagination.progress,
      goToNextPage: pagination.goToNextPage,
      goToPreviousPage: pagination.goToPreviousPage,
      goToPage: pagination.goToPage,
    },

    // Barra de progresso
    formProgressBar: {
      isEnabled: formProgressBar.isEnabled,
      totalSections: formProgressBar.totalSections,
    },

    // Auto Save
    autoSave: {
      isEnabled: autoSave.isEnabled,
      status: autoSave.status,
      lastSavedAt: autoSave.lastSavedAt,
      forceSave: autoSave.forceSave,
    },

    // Submit Confirmation
    submitConfirmation: {
      isEnabled: submitConfirmation.isEnabled,
      isModalOpen: submitConfirmation.isModalOpen,
      openConfirmation: submitConfirmation.openConfirmation,
      closeConfirmation: submitConfirmation.closeConfirmation,
      confirm: submitConfirmation.confirm,
    },

    // Question Shuffle
    shuffle: {
      isEnabled: shuffle.isEnabled,
      shuffledSections: shuffle.shuffledSections,
      seed: shuffle.seed,
    },
  };
};