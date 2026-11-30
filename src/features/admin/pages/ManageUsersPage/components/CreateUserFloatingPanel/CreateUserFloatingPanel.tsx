import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { LuX, LuShieldCheck, LuMail, LuAtSign } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import { APP_ROLE_KEYS, ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { CreateUserFloatingPanelProps, CreateUserFormValues } from "./types";
import styles from "./CreateUserFloatingPanel.module.scss";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { createUserSchema } from "../../../../validations/createUserSchema.validation";

const CreateUserFloatingPanel: React.FC<CreateUserFloatingPanelProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
}) => {
  const methods = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      username: "",
      email: "",
      role: "avaliador",
    },
  });

  const {
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isValid },
  } = methods;

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const selectedRole = watch("role");

  const handleFormSubmit = async (values: CreateUserFormValues) => {
    try {
      await onSave(values);
      onClose();
    } catch (err) {
      console.error("[CreateUserFloatingPanel] Erro ao criar:", err);
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      size="sm"
      hasOverlay
      overlayDismissible={!isLoading}
      contentClassName={styles.customPanel}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Criar usuário</h3>
          <IconToggleButton
            icon={LuX}
            ariaLabel="Fechar"
            disabled={isLoading}
            onClick={onClose}
            scheme={"neutral"}
            variant={"ghost"}
            iconSize={20}
          />
        </div>

        <BaseForm<CreateUserFormValues>
          methods={methods}
          onSubmit={handleFormSubmit}
          className={styles.form}
        >
          <div className={styles.formContentWrapper}>
            <div className={styles.fieldRow}>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel} htmlFor="create-name">
                  <FaRegUser size={16} />
                  Nome de exibição
                </label>
                <FormField<CreateUserFormValues> name="name" controller>
                  {({ field }) => (
                    <FormInputField
                      id="create-name"
                      placeholder="Nome completo"
                      value={(field?.value as string) ?? ""}
                      onChange={field?.onChange}
                      onBlur={field?.onBlur}
                      errorMessage={errors.name?.message}
                      theme="default"
                      showErrorBalloon={false}
                    />
                  )}
                </FormField>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel} htmlFor="create-username">
                  <LuAtSign size={16} />
                  Username
                </label>
                <FormField<CreateUserFormValues> name="username" controller>
                  {({ field }) => (
                    <FormInputField
                      id="create-username"
                      placeholder="ex: joao.silva"
                      value={(field?.value as string) ?? ""}
                      onChange={field?.onChange}
                      onBlur={field?.onBlur}
                      errorMessage={errors.username?.message}
                      theme="default"
                      showErrorBalloon={false}
                    />
                  )}
                </FormField>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="create-email">
                <LuMail size={16} />
                Email
              </label>
              <FormField<CreateUserFormValues> name="email" controller>
                {({ field }) => (
                  <FormInputField
                    id="create-email"
                    placeholder="email@exemplo.com"
                    value={(field?.value as string) ?? ""}
                    onChange={field?.onChange}
                    onBlur={field?.onBlur}
                    errorMessage={errors.email?.message}
                    theme="default"
                    showErrorBalloon={false}
                  />
                )}
              </FormField>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>
                <LuShieldCheck size={16} />
                Cargo na plataforma
              </label>
              <div className={styles.chipGroup} role="radiogroup">
                {APP_ROLE_KEYS.map((roleKey) => (
                  <button
                    key={roleKey}
                    type="button"
                    role="radio"
                    aria-checked={selectedRole === roleKey}
                    className={clsx(
                      styles.chip,
                      selectedRole === roleKey && styles.chipActive,
                    )}
                    onClick={() =>
                      setValue("role", roleKey, { shouldDirty: true })
                    }
                    disabled={isLoading}
                  >
                    {ROLE_LABELS[roleKey]}
                  </button>
                ))}
              </div>
              {errors.role && (
                <span className={styles.fieldError}>{errors.role.message}</span>
              )}
            </div>

            <p className={styles.infoNote}>
              Um e-mail de ativação será enviado para que o usuário defina sua
              senha e confirme o acesso.
            </p>
          </div>

          <BaseDivider margin="0" />

          <div className={styles.actions}>
            <Button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              size="md"
              radius="pill"
              scheme="neutral"
              variant="outline"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !isDirty || !isValid}
              loading={isLoading}
              loadingText="Criando..."
              size="md"
              radius="pill"
              scheme="primary"
              variant="filled"
            >
              Criar usuário
            </Button>
          </div>
        </BaseForm>
      </div>
    </BaseFloatingPanel>
  );
};

export default CreateUserFloatingPanel;
