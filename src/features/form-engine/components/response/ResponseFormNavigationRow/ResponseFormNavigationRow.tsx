import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import clsx from "clsx";
import styles from "./ResponseFormNavigationRow.module.scss";
import { ResponseFormNavigationRowProps } from "./types";
import FormPageProgressBar from "@/shared/components/feedback/progress-bar/FormPageProgressBar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import {
  LuChevronLeft,
  LuChevronRight,
  LuRotateCcw,
  LuSend,
} from "react-icons/lu";

const ResponseFormNavigationRow: React.FC<ResponseFormNavigationRowProps> = (
  props,
) => {
  const {
    mode,
    currentPage,
    totalPages,
    progress,
    canGoBack,
    canGoForward,
    isLastPage,
    onBack,
    onForward,
    onSubmit,
    onClear,
    themeColor = "blue",
    className,
    isSubmitting = false,
    showProgressBar = true,
    showSubmitButton = true,
    submitHint,
  } = props;

  const { isMobileLargeDown } = useResponsive();

  const getQuestionInfo = () => {
    if (mode === "pagination" && props.questionInfo) {
      return props.questionInfo;
    }
    return null;
  };

  const questionInfo = getQuestionInfo();

  return (
    <div className={clsx(styles.navigationRow, className)}>
      <div className={styles.leftSection}>
        {isMobileLargeDown && (
          <BaseDivider thickness={"0.25rem"} maxWidth={"100px"} />
        )}
        <Button
          scheme="neutral"
          variant="ghost"
          leftIcon={LuRotateCcw}
          onClick={onClear}
          disabled={isSubmitting}
          size="md"
          className="theme-secondary-btn"
        >
          Limpar formulário
        </Button>
      </div>

      {showProgressBar && (
        <div className={styles.centerSection}>
          <FormPageProgressBar
            currentPage={currentPage}
            totalPages={totalPages}
            progress={progress}
            mode={mode}
            themeColor={themeColor}
            barHeight={10}
            sectionName={questionInfo?.currentSectionName}
          />
        </div>
      )}

      <div className={styles.rightSection}>
        {canGoBack && (
          <Button
            scheme="neutral"
            variant="ghost"
            leftIcon={LuChevronLeft}
            onClick={onBack}
            disabled={isSubmitting}
            size="md"
            className="theme-secondary-btn"
          >
            Voltar
          </Button>
        )}

        {isLastPage ? (
          showSubmitButton ? (
            <Button
              scheme="neutral"
              variant="ghost"
              rightIcon={LuSend}
              onClick={onSubmit}
              loading={isSubmitting}
              loadingText="Enviando..."
              size="md"
              className="theme-primary-btn"
            >
              Enviar
            </Button>
          ) : (
            submitHint && <span className={styles.submitHint}>{submitHint}</span>
          )
        ) : (
          canGoForward && (
            <Button
              rightIcon={LuChevronRight}
              onClick={onForward}
              disabled={isSubmitting}
              size="md"
              className="theme-primary-btn"
            >
              Avançar
            </Button>
          )
        )}
      </div>
    </div>
  );
};

export default ResponseFormNavigationRow;
