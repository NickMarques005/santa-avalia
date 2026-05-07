import { FC } from "react";
import styles from "./PreviewResponseHeader.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { useResponseFormResult } from "@/app/contexts/local/response-form/ResponseFormResultContext";
import SimpleScoreBadge from "@/shared/components/primitives/badge/SimpleScoreBadge";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LuArrowLeft } from "react-icons/lu";

const PreviewResponseHeader: FC = () => {
  const { currentForm } = useCurrentBuildForm();
  const { navigateToFormPreview } = useFormBuilderNavigation();
  const { isMobileLargeDown } = useResponsive();

  const resultCtx = useResponseFormResult();

  const scoreResult = resultCtx?.result?.scoreResult ?? null;
  const scoringEnabled = scoreResult !== null;

  const handleBack = () => {
    if (!currentForm?.id) return;
    navigateToFormPreview(currentForm.id);
  };

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.titleContainer}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={20}
            ariaLabel="Voltar ao preview"
            title="Voltar ao preview"
            onClick={handleBack}
            variant="glass"
            radius="circle"
          />
          <h1 className={styles.title}>Resultado do Formulário</h1>
        </div>

        <div className={styles.scoreContainer}>
          {/* Badge de pontuação — só renderiza se o scoring estiver habilitado */}
          {scoringEnabled && (
            <SimpleScoreBadge
              earnedPoints={scoreResult.finalScore}
              averageScore={scoreResult.averageScore}
              maxPoints={scoreResult.totalMaxPoints}
              percentage={scoreResult.finalPercentage}
              size={isMobileLargeDown ? "md" : "lg"}
            />
          )}
        </div>
      </div>
    </header>
  );
};

export default PreviewResponseHeader;
