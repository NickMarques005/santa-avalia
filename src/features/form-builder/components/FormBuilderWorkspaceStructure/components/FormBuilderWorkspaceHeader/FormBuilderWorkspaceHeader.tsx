import Button from "@/shared/components/controls/toggle/button/Button";
import { FC, useState, useEffect, useMemo } from "react";
import styles from "./FormBuilderWorkspaceHeader.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import {
  formBuilderActionDropdownOptions,
  scoringActionOption, // NOVO
} from "@/shared/constants/options/dropdown/form-builder/formBuilderActionDropdown.options";
import FormBuilderTabBar from "../FormBuilderTabBar";
import TitleCustomInput from "@/shared/components/controls/input/TitleCustomInput";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import FormLogoContainer from "../../../FormLogoContainer";
import { buildFormTabOptions } from "@/shared/constants/options/tabs/form-builder/buildFormTab.options";
import TabNavigationDropdown from "@/shared/components/navigation/tab/TabNavigationDropdown";
import { useBuilderTabNavigation } from "@/features/form-builder/contexts/BuilderTabNavigationContext";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import { useBuilderHistory } from "@/features/form-builder/contexts/BuilderHistoryContext";
import { useBuilderSearchItem } from "@/features/form-builder/contexts/BuilderSearchItemContext";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext"; // NOVO
import { Tooltip } from "@mui/material";
import BuilderSearchInputBar from "@/features/form-builder/components/BuilderSearchInputBar";
import { MdSend } from "react-icons/md";
import { LuUndo2, LuRedo2, LuPalette, LuEye } from "react-icons/lu";

const FormBuilderWorkspaceHeader: FC = () => {
  const { isMobileLargeDown } = useResponsive();
  const { currentForm, updateFormTitle, isLoading } = useCurrentBuildForm();
  const { activeTab, onTabChange } = useBuilderTabNavigation();
  const { handleUndo, handleRedo, canUndo, canRedo } = useBuilderHistory();
  const { isSearchOpen } = useBuilderSearchItem();

  // Contexto de scoring
  const { isEnabled: scoringEnabled } = useBuilderScoring();
  const [formTitle, setFormTitle] = useState("Formulário sem título");

  const {
    // Ações de UI
    handlePreview,
    handlePublish,
    handleCustomizeTheme,
    handleActionSelect,
    // Estados de UI
    isThemeSidebarOpen,
  } = useBuilderMainMenu();

  useEffect(() => {
    if (currentForm?.title) {
      setFormTitle(currentForm.title);
    }
  }, [currentForm?.title]);

  const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setFormTitle(newTitle);
  };

  const onTitleBlur = async () => {
    if (currentForm && formTitle !== currentForm.title) {
      try {
        await updateFormTitle(formTitle);
      } catch (error) {
        console.error("Erro ao atualizar título:", error);
        if (currentForm.title) {
          setFormTitle(currentForm.title);
        }
      }
    }
  };

  // NOVO: Opções do dropdown com scoring condicional
  const dropdownOptions = useMemo(() => {
    if (scoringEnabled) {
      // Insere a opção de scoring antes de "shortcuts"
      const options = [...formBuilderActionDropdownOptions];
      const shortcutsIndex = options.findIndex((o) => o.value === "shortcuts");
      options.splice(shortcutsIndex, 0, scoringActionOption);
      return options;
    }

    return formBuilderActionDropdownOptions;
  }, [scoringEnabled]);

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.formTitleContainer}>
          <FormLogoContainer />

          {!isMobileLargeDown && !isLoading && (
            <Tooltip
              title={formTitle}
              placement={"auto"}
              arrow
              enterDelay={300}
              leaveDelay={80}
            >
              <TitleCustomInput
                value={formTitle}
                onChange={onTitleChange}
                onBlur={onTitleBlur}
                placeholder="Nome do formulário"
                minWidth={160}
                maxWidth={500}
              />
            </Tooltip>
          )}
        </div>

        <div className={styles.rightContainer}>
          {/* Mobile: alterna entre search input e ações do formulário */}
          {isMobileLargeDown && isSearchOpen ? (
            <BuilderSearchInputBar isMobile={true} />
          ) : (
            // Desktop: mostra Ações do formulário
            <div className={styles.actionsContainer}>
              <IconToggleButton
                icon={LuUndo2}
                iconSize={20}
                ariaLabel="Desfazer (Ctrl+Z)"
                title="Desfazer"
                onClick={handleUndo}
                disabled={!canUndo}
                variant={"ghost"}
                scheme={"neutral"}
                radius="circle"
              />
              <IconToggleButton
                icon={LuRedo2}
                iconSize={20}
                ariaLabel="Refazer (Ctrl+Y)"
                title="Refazer"
                onClick={handleRedo}
                disabled={!canRedo}
                variant={"ghost"}
                scheme={"neutral"}
                radius="circle"
              />
              <IconToggleButton
                icon={LuPalette}
                iconSize={24}
                ariaLabel="Personalizar Tema"
                active={isThemeSidebarOpen}
                onClick={handleCustomizeTheme}
                variant={isThemeSidebarOpen ? "glass" : "ghost"}
                scheme={isThemeSidebarOpen ? "primary" : "neutral"}
                radius="circle"
              />
              <IconToggleButton
                icon={LuEye}
                iconSize={24}
                ariaLabel="Preview"
                onClick={handlePreview}
                variant={"ghost"}
                scheme={"neutral"}
                radius="circle"
              />
              {!isMobileLargeDown ? (
                <Button
                  leftIcon={MdSend}
                  onClick={handlePublish}
                  size="md"
                  radius="rounded"
                  variant="filled"
                  scheme="primary"
                >
                  Publicar
                </Button>
              ) : (
                <IconToggleButton
                  icon={MdSend}
                  iconSize={20}
                  ariaLabel="Publicar"
                  onClick={handlePublish}
                  variant="filled"
                  scheme="primary"
                  radius="circle"
                />
              )}

              <ActionDropdown
                actions={dropdownOptions}
                onSelect={handleActionSelect}
                variant="toggle-icon-light"
                iconSize={20}
                ariaLabel="Mais opções"
                radius={"circle"}
              />
            </div>
          )}
        </div>
      </div>

      {isMobileLargeDown && !isLoading && !isSearchOpen && (
        <div className={styles.midSection}>
          <div className={styles.titleInputWrapper}>
            <TitleCustomInput
              value={formTitle}
              onChange={onTitleChange}
              onBlur={onTitleBlur}
              placeholder="Nome do formulário"
              minWidth={"100%"}
              maxWidth={"100%"}
            />
          </div>
          <div className={styles.tabDropdownWrapper}>
            <TabNavigationDropdown
              tabs={buildFormTabOptions}
              activeTab={activeTab}
              onTabChange={onTabChange}
              variant="subtle"
              showTabIcon={true}
              showLabel={false}
              triggerIconSize={20}
            />
          </div>
        </div>
      )}

      {!isMobileLargeDown && (
        <div className={styles.bottomSection}>
          <FormBuilderTabBar />
        </div>
      )}
    </header>
  );
};

export default FormBuilderWorkspaceHeader;
