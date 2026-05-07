import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import clsx from "clsx";
import {
  LuX,
  LuShieldCheck,
  LuUser,
  LuMail,
  LuAtSign,
  LuLock,
  LuEyeClosed,
  LuEye,
} from "react-icons/lu";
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
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";

const createUserSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter ao menos 2 caracteres")
    .max(80, "Nome muito longo"),
  username: z
    .string()
    .min(3, "Username deve ter ao menos 3 caracteres")
    .max(40, "Username muito longo")
    .regex(/^[a-z0-9_.-]+$/, "Apenas letras minúsculas, números, _ . e -"),
  email: z.string().email("Email inválido"),
  password: z
    .string()
    .min(8, "Senha deve ter ao menos 8 caracteres")
    .max(64, "Senha muito longa"),
  role: z.enum(APP_ROLE_KEYS, { required_error: "Selecione um cargo" }),
  skipVerification: z.boolean(),
});

const CreateUserFloatingPanel: React.FC<CreateUserFloatingPanelProps> = ({
  isOpen,
  onClose,
  onSave,
  isLoading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const methods = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      role: "avaliador",
      skipVerification: false,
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
  const skipVerification = watch("skipVerification");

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
                  <LuUser size={16} />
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
              <label className={styles.fieldLabel} htmlFor="create-password">
                <LuLock size={16} />
                Senha temporária
              </label>
              <FormField<CreateUserFormValues> name="password" controller>
                {({ field }) => (
                  <FormInputField
                    id="create-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Mínimo 8 caracteres"
                    value={(field?.value as string) ?? ""}
                    onChange={field?.onChange}
                    onBlur={field?.onBlur}
                    errorMessage={errors.password?.message}
                    theme="default"
                    rightIcon={showPassword ? LuEyeClosed : LuEye}
                    iconSize={18}
                    onRightIconPress={() => setShowPassword((prev) => !prev)}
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

            <div className={styles.fieldGroup}>
              <CheckboxRow
                id="create-skip-verification"
                label="Ativar conta imediatamente"
                hint="O usuário não precisará verificar o email para acessar o sistema"
                checked={skipVerification}
                onChange={(checked) =>
                  setValue("skipVerification", checked, { shouldDirty: true })
                }
                variant="admin"
                disabled={isLoading}
              />
            </div>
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
