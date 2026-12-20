import Button from "@/shared/components/controls/toggle/button/Button";
import { FC, useState, useEffect, useMemo, useRef } from "react";
import styles from "./FormBuilderWorkspaceHeader.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import {
  formBuilderActionDropdownOptions,
  scoringActionOption,
  weightsOverviewActionOption,
  shareLinkActionOption,
  versionsActionOption,
  archiveActionOption,
  trashActionOption,
  themeActionOption,
  previewActionOption,
} from "@/features/form-builder/constants/formBuilderActionDropdown.options";
import FormBuilderTabBar from "../FormBuilderTabBar";
import TitleCustomInput from "@/shared/components/controls/input/TitleCustomInput";
import FormPresenceAvatars from "@/features/form-builder/components/FormPresenceAvatars";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import FormLogoContainer from "../../../FormLogoContainer";
import { buildFormTabOptions } from "@/features/form-builder/constants/buildFormTab.options";
import TabNavigationDropdown from "@/shared/components/navigation/tab/TabNavigationDropdown";
import { useBuilderTabNavigation } from "@/features/form-builder/contexts/BuilderTabNavigationContext";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import { useBuilderHistory } from "@/features/form-builder/contexts/BuilderHistoryContext";
import { useBuilderSearchItem } from "@/features/form-builder/contexts/BuilderSearchItemContext";
import { useBuilderScoring } from "@/features/form-builder/contexts/BuilderScoringContext";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import BuilderSearchInputBar from "@/features/form-builder/components/BuilderSearchInputBar";
import SaveAndVersionStatus from "@/features/form-builder/components/SaveAndVersionStatus";
import { useFormBuilderSaveStatus } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { isFormEditorRole } from "@/shared/utils/permissions/formEditorRole";
import { useExitFormBuilder } from "@/features/form-builder/hooks/navigation/useExitFormBuilder";
import { MdSend } from "react-icons/md";
import { LuUndo2, LuRedo2, LuPalette, LuEye, LuArrowLeft, LuCheck, LuCircleHelp } from "react-icons/lu";
import HelpDrawer from "@/features/documentation/components/HelpDrawer";

const FormBuilderWorkspaceHeader: FC = () => {
  const { isMobileLargeDown, isTabletDown, isLaptopDown } = useResponsive();
  const exitFormBuilder = useExitFormBuilder();
  // Avaliador só lê: sem renomear, desfazer, tema, publicar, menu de ações nem as abas de edição
  const { user } = useUser();
  const isReadOnlyRole = !isFormEditorRole(user?.role);
  const { status: saveStatus, lastSavedAt: lastSavedAtLabel } =
    useFormBuilderSaveStatus();
  const { currentForm, updateFormTitle, isLoading } = useCurrentBuildForm();
  const isPublished = currentForm?.status === "published";
  const { activeTab, onTabChange } = useBuilderTabNavigation();
  const { handleUndo, handleRedo, canUndo, canRedo } = useBuilderHistory();
  const { isSearchOpen } = useBuilderSearchItem();

  // Contexto de scoring
  const { isEnabled: scoringEnabled } = useBuilderScoring();
  const [formTitle, setFormTitle] = useState("Formulário sem título");
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Espaço disponível pro título crescer — TitleCustomInput mede o texto em
  // px e cresce até esse limite. O ref é reaproveitado entre o slot desktop
  // e o mobile (só um renderiza por vez), então o efeito depende de
  // isMobileLargeDown pra reconectar o observer no nó certo quando o branch
  // trocar (deps vazias perderiam o node antigo ao cruzar o breakpoint).
  const titleSlotRef = useRef<HTMLDivElement>(null);
  const [titleSlotWidth, setTitleSlotWidth] = useState(0);

  useEffect(() => {
    const el = titleSlotRef.current;
    if (!el) return;

    const updateWidth = () => setTitleSlotWidth(el.clientWidth);
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobileLargeDown]);

  // Presença no nome do form: quem está renomeando agora (avatares no canto inferior direito do campo)
  const { entriesByObject, setFocusedItem, releaseFocusedItem } = useFormBuilderYjs();
  // Uma vez por pessoa (a mesma pessoa em duas abas tem dois estados de awareness)
  const nameEditors = [
    ...new Map(
      (entriesByObject.get(currentForm?.id ?? "") ?? [])
        .filter((entry) => entry.field === "name")
        .map((entry) => [entry.actor.id, entry.actor]),
    ).values(),
  ];

  const titleMaxWidth = titleSlotWidth > 0 ? titleSlotWidth : 500;
  // Enquanto o usuário renomeia, o nome salvo por outra pessoa não sobrescreve o que ele digita
  const isEditingTitleRef = useRef(false);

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
    if (currentForm?.title && !isEditingTitleRef.current) {
      setFormTitle(currentForm.title);
    }
  }, [currentForm?.title]);

  const onTitleFocus = () => {
    isEditingTitleRef.current = true;
    if (currentForm?.id) setFocusedItem({ type: "form-header", id: currentForm.id, field: "name" });
  };

  const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setFormTitle(newTitle);
  };

  const onTitleBlur = async () => {
    isEditingTitleRef.current = false;
    if (currentForm?.id) releaseFocusedItem({ type: "form-header", id: currentForm.id, field: "name" });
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

  // Opções do dropdown com scoring/link de visualização condicionais
  const dropdownOptions = useMemo(() => {
    const options = [...formBuilderActionDropdownOptions];

    if (isTabletDown) {
      // Do tablet pra baixo, tema e preview saem dos botões do header e entram
      // no dropdown — sobra espaço pro título sem ele encostar em desfazer/refazer.
      options.unshift(themeActionOption, previewActionOption);
    }

    const shortcutsIndex = options.findIndex((o) => o.value === "shortcuts");

    if (scoringEnabled) {
      // Insere as opções de scoring antes de "shortcuts" — gerenciar pesos
      // por item só faz sentido com o scoring já habilitado.
      options.splice(shortcutsIndex, 0, scoringActionOption, weightsOverviewActionOption);
    }

    if (currentForm?.type === "single") {
      // Link de visualização só existe pra forms avulsos (dono compartilha
      // sem precisar criar evento) — nunca pra type:"event", que já tem
      // colaboração completa via Yjs.
      const insertIndex = options.findIndex((o) => o.value === "shortcuts");
      options.splice(insertIndex, 0, shareLinkActionOption);
    }

    // Histórico de versões — disponível pros dois tipos de form (dono).
    const versionsInsertIndex = options.findIndex((o) => o.value === "shortcuts");
    options.splice(versionsInsertIndex, 0, versionsActionOption);

    // Arquivar/Mover para lixeira — zona de risco, sempre por último e separada por divisória. Form individual (dono)
    // e form do evento (quem edita já tem canManageResources, a mesma permissão da página do evento). Por status,
    // igual ao backend: arquiva rascunho/publicado; encerrado não arquiva nem vai para a lixeira.
    const isManageableType = currentForm?.type === "single" || currentForm?.type === "event";
    const status = currentForm?.status;
    if (isManageableType && status !== "closed") {
      const canArchive = status === "draft" || status === "published";
      const lastOption = options[options.length - 1];
      options[options.length - 1] = { ...lastOption, hasBottomDivider: true };
      options.push(...(canArchive ? [archiveActionOption] : []), trashActionOption);
    }

    return options;
  }, [scoringEnabled, currentForm?.type, currentForm?.status, isTabletDown]);

  return (
    <header className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.formTitleContainer}>
          <IconToggleButton
            icon={LuArrowLeft}
            iconSize={20}
            ariaLabel="Sair do formulário"
            title="Sair do formulário"
            onClick={exitFormBuilder}
            variant={"ghost"}
            scheme={"neutral"}
            radius="circle"
          />

          <FormLogoContainer />

          {!isMobileLargeDown && !isLoading && (
            <div ref={titleSlotRef} className={styles.titleInputWrapper}>
              <MuiTooltip
                title={formTitle}
                placement={"auto"}
                arrow
                enterDelay={300}
                leaveDelay={80}
              >
                <TitleCustomInput
                  value={formTitle}
                  onChange={onTitleChange}
                  onFocus={onTitleFocus}
                  onBlur={onTitleBlur}
                  readOnly={isReadOnlyRole}
                  placeholder="Nome do formulário"
                  minWidth={Math.min(160, titleMaxWidth)}
                  maxWidth={titleMaxWidth}
                  adornment={<FormPresenceAvatars actors={nameEditors} placement="inline" size={18} />}
                />
              </MuiTooltip>
            </div>
          )}
        </div>

        <div className={styles.rightContainer}>
          {!isLaptopDown && !isReadOnlyRole && (
            <SaveAndVersionStatus
              status={saveStatus}
              lastSavedAt={lastSavedAtLabel}
              compact
              className={styles.saveBadge}
            />
          )}

          {/* Mobile: alterna entre search input e ações do formulário */}
          {isMobileLargeDown && isSearchOpen ? (
            <BuilderSearchInputBar isMobile={true} />
          ) : (
            // Desktop: mostra Ações do formulário
            <div className={styles.actionsContainer}>
              {isReadOnlyRole ? (
                <IconToggleButton
                  icon={LuEye}
                  iconSize={24}
                  ariaLabel="Preview"
                  onClick={handlePreview}
                  variant={"ghost"}
                  scheme={"neutral"}
                  radius="circle"
                />
              ) : (
              <>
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
              {!isTabletDown && (
                <>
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
                </>
              )}
              </>
              )}
              {!isMobileLargeDown && (
                <>
                  <IconToggleButton
                    icon={LuCircleHelp}
                    iconSize={22}
                    ariaLabel="Ajuda sobre o form builder"
                    title="Ajuda"
                    onClick={() => setIsHelpOpen(true)}
                    variant={"ghost"}
                    scheme={"neutral"}
                    radius="circle"
                  />
                  <HelpDrawer
                    open={isHelpOpen}
                    onClose={() => setIsHelpOpen(false)}
                    slug="form-builder/construindo"
                  />
                </>
              )}
              {!isReadOnlyRole && (!isMobileLargeDown ? (
                <Button
                  leftIcon={isPublished ? LuCheck : MdSend}
                  onClick={handlePublish}
                  size="md"
                  radius="rounded"
                  variant={isPublished ? "glass" : "filled"}
                  scheme={isPublished ? "success" : "primary"}
                >
                  {isPublished ? "Publicado" : "Publicar"}
                </Button>
              ) : (
                <IconToggleButton
                  icon={isPublished ? LuCheck : MdSend}
                  iconSize={20}
                  ariaLabel={isPublished ? "Publicado" : "Publicar"}
                  onClick={handlePublish}
                  variant={isPublished ? "ghost" : "filled"}
                  scheme={isPublished ? "success" : "primary"}
                  radius="circle"
                />
              ))}

              {!isReadOnlyRole && (
                <ActionDropdown
                  actions={dropdownOptions}
                  onSelect={handleActionSelect}
                  iconSize={20}
                  ariaLabel="Mais opções"
                  showChevron={false}
                  buttonVariant={"ghost"}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {isMobileLargeDown && !isLoading && !isSearchOpen && (
        <div className={styles.midSection}>
          <div ref={titleSlotRef} className={styles.titleInputWrapper}>
            <TitleCustomInput
              value={formTitle}
              onChange={onTitleChange}
              onBlur={onTitleBlur}
              readOnly={isReadOnlyRole}
              placeholder="Nome do formulário"
              minWidth={titleMaxWidth}
              maxWidth={titleMaxWidth}
            />
          </div>
          {!isReadOnlyRole && (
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
          )}
        </div>
      )}

      {!isMobileLargeDown && !isReadOnlyRole && (
        <div className={styles.bottomSection}>
          <FormBuilderTabBar />
        </div>
      )}
    </header>
  );
};

export default FormBuilderWorkspaceHeader;
