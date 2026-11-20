import React, { useCallback, useMemo, useState } from "react";
import { LuX, LuRocket } from "react-icons/lu";
import { TbEye, TbAlertCircle, TbInfoCircle } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultSection from "@/shared/components/composition/section/DefaultSection";
import PillSelectGroup from "@/shared/components/controls/toggle/group/PillSelectGroup";
import ValidationControl from "@/shared/components/controls/renderer/ValidationControl";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import { validateFormForPublish } from "@/shared/lib/publish/publishValidation";
import { withEffectiveScoring } from "@/shared/lib/scoring/sync";
import type { Form } from "@/features/form/types/form.types";
import type { FormVisibility } from "@/features/form/types/form-settings.types";
import styles from "./PublishFormFloatingPanel.module.scss";
import { PublishFormFloatingPanelProps } from "./types";

const VISIBILITY_OPTIONS = [
  {
    value: "private" as FormVisibility,
    label: "Privado",
    description: "Só você acessa",
  },
  {
    value: "unlisted" as FormVisibility,
    label: "Não listado",
    description: "Só quem tiver o link",
  },
  {
    value: "public" as FormVisibility,
    label: "Público",
    description: "Aparece nas buscas",
  },
];

const PublishFormFloatingPanel: React.FC<PublishFormFloatingPanelProps> = ({
  isOpen,
  onClose,
  formId,
}) => {
  const formData = useFormBuilderStore((s) => s.formData);
  const settings = useFormBuilderStore((s) => s.settings.settings);
  const scoringConfig = useFormBuilderStore((s) => s.scoring.config);
  const updateSetting = useFormBuilderStore((s) => s.updateSetting);
  const { publishCurrentForm, isPublishing } = useBuilderMainMenu();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isEventForm = formData?.type === "event";
  const visibility: FormVisibility =
    settings?.visibility ?? "private";

  const validation = useMemo(() => {
    if (!formData) {
      return {
        isValid: false,
        errors: ["Formulário ainda não carregado."],
        warnings: [],
      };
    }
    const effectiveForm = withEffectiveScoring(
      formData as Form,
      settings,
      scoringConfig,
    );
    return validateFormForPublish(effectiveForm);
  }, [formData, settings, scoringConfig]);

  const handleClose = useCallback(() => {
    if (isPublishing) return;
    setSubmitError(null);
    onClose();
  }, [isPublishing, onClose]);

  const handleVisibilityChange = useCallback(
    (value: FormVisibility) => {
      updateSetting("visibility", value);
    },
    [updateSetting],
  );

  const handlePublish = useCallback(async () => {
    if (!formId || !validation.isValid || isPublishing) return;
    setSubmitError(null);
    try {
      const result = await publishCurrentForm(formId);
      if (!result.isValid) {
        // Não deveria acontecer (botão já fica desabilitado quando inválido)
        // — mas se a validação mudar sob os pés do usuário, mostra o motivo.
        setSubmitError(
          result.errors[0] ?? "Formulário inválido para publicação.",
        );
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      setSubmitError(
        message || "Não foi possível publicar o formulário. Tente novamente.",
      );
    }
  }, [formId, validation.isValid, isPublishing, publishCurrentForm]);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="sm"
      maxHeight="85vh"
      className={styles.customPanel}
      contentClassName={styles.customPanelContent}
      overlayDismissible={!isPublishing}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>Publicar formulário</h2>
            <p className={styles.subtitle}>
              {isEventForm
                ? "Revise antes de publicar — a estrutura fica travada e os avaliadores designados passam a poder responder."
                : "Revise antes de publicar — a estrutura fica travada para edição."}
            </p>
          </div>
          <IconToggleButton
            icon={LuX}
            iconSize={20}
            ariaLabel="Fechar"
            onClick={handleClose}
            variant="glass"
            radius="circle"
          />
        </header>

        <div className={styles.content}>
          <DefaultSection title="O que isso muda" icon={TbInfoCircle}>
            <p className={styles.infoMessage}>
              {isEventForm
                ? "Os avaliadores designados passam a poder enviar respostas, e isso é o que permite o evento avançar para as próximas etapas."
                : "Este formulário é individual: publicá-lo não libera acesso de terceiros. Hoje esse status ainda não desbloqueia nenhuma ação além de travar a estrutura — o preenchimento avulso pelo dono é um recurso futuro."}
            </p>
          </DefaultSection>

          <DefaultSection title="Visibilidade" icon={TbEye}>
            <PillSelectGroup
              options={VISIBILITY_OPTIONS}
              value={visibility}
              onChange={handleVisibilityChange}
              size="sm"
            />
          </DefaultSection>

          <DefaultSection title="Antes de publicar" icon={TbAlertCircle}>
            {validation.errors.length === 0 &&
            validation.warnings.length === 0 ? (
              <p className={styles.readyMessage}>Tudo certo para publicar.</p>
            ) : (
              <ValidationControl
                errors={validation.errors}
                warnings={validation.warnings}
              />
            )}
            {submitError && <p className={styles.submitError}>{submitError}</p>}
          </DefaultSection>
        </div>

        <div className={styles.footer}>
          <Button
            scheme="neutral"
            variant="ghost"
            onClick={handleClose}
            disabled={isPublishing}
            size="md"
            radius="pill"
            className="theme-secondary-btn"
          >
            Cancelar
          </Button>

          <Button
            scheme="primary"
            variant="filled"
            onClick={handlePublish}
            disabled={!validation.isValid || isPublishing}
            size="md"
            radius="pill"
            className="theme-primary-btn"
          >
            <LuRocket size={16} />
            {isPublishing ? "Publicando..." : "Publicar"}
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default PublishFormFloatingPanel;
