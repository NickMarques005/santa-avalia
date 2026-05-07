import { FC } from "react";
import styles from "./FormPreviewHeader.module.scss";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import {
  AutoSaveContextValue,
  useAutoSave,
} from "@/app/contexts/local/response-form/AutoSaveContext";
import clsx from "clsx";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import AutoSaveIndicatorBadge from "@/shared/components/primitives/badge/AutoSaveIndicatorBadge";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { LuArrowLeft, LuCheck, LuX } from "react-icons/lu";

const FormPreviewHeader: FC = () => {
  const { hardNavigateToBuildFormRoot } = useFormBuilderNavigation();
  const { currentForm } = useCurrentBuildForm();
  const autoSave = useAutoSave();
  const { isMobileLargeDown } = useResponsive();

  const isPublished = currentForm?.status === "published";

  const handleBack = () => {
    if (!currentForm?.id) return;
    hardNavigateToBuildFormRoot(currentForm.id);
  };

  const renderAutoSaveIndicator = (
    autoSave: AutoSaveContextValue,
    showTimeStamp: boolean = false,
  ) => {
    if (!autoSave.isEnabled) return null;
    return (
      <AutoSaveIndicatorBadge
        status={autoSave.status}
        lastSavedAt={autoSave.lastSavedAt}
        showTimestamp={showTimeStamp}
      />
    );
  };

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.infoContainer}>
          <div className={styles.titleContainer}>
            <IconToggleButton
              icon={LuArrowLeft}
              iconSize={20}
              ariaLabel="Voltar ao editor"
              title="Voltar ao editor"
              onClick={handleBack}
              variant="glass"
              radius="circle"
            />
            <h1 className={styles.title}>Modo de Visualização</h1>
          </div>
          {!isMobileLargeDown && renderAutoSaveIndicator(autoSave)}
        </div>

        <div className={styles.statusContainer}>
          <div
            className={clsx(
              styles.statusIndicator,
              isPublished && styles.published,
            )}
          >
            <div className={styles.iconWrapper}>
              {isPublished ? (
                <LuCheck color="currentColor" />
              ) : (
                <LuX color="currentColor" />
              )}
            </div>
            <span className={styles.statusText}>
              {isPublished ? "Publicado" : "Não Publicado"}
            </span>
          </div>
          {isMobileLargeDown && renderAutoSaveIndicator(autoSave)}
        </div>
      </div>
    </header>
  );
};

export default FormPreviewHeader;
