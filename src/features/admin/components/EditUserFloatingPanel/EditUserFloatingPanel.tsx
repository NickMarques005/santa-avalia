import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import clsx from "clsx";
import { LuX, LuShieldCheck, LuMail, LuAtSign } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import { APP_ROLE_KEYS, ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { EditUserFloatingPanelProps, EditUserFormValues } from "./types";
import styles from "./EditUserFloatingPanel.module.scss";
import BaseForm from "@/shared/components/form/BaseForm";
import FormField from "@/shared/components/form/FormField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import ProviderBadge from "@/shared/components/primitives/badge/ProviderBadge";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useGetPublicAccessPolicy } from "@/resources/api/services/auth/getPublicAccessPolicy.api";
import { isInstitutionalEmail } from "@/shared/utils/email/isInstitucionalEmail";

const editUserSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter ao menos 2 caracteres")
    .max(80, "Nome muito longo"),
  role: z.enum(APP_ROLE_KEYS, {
    errorMap: () => ({ message: "Cargo inválido ou não reconhecido" }),
  }),
  status: z.enum(["active", "inactive", "awaiting_approval"], {
    errorMap: () => ({ message: "Selecione um status válido" }),
  }),
});

const STATUS_OPTIONS: { value: EditUserFormValues["status"]; label: string }[] =
  [
    { value: "active", label: "Ativo" },
    { value: "inactive", label: "Inativo" },
    { value: "awaiting_approval", label: "Aguardando Aprovação" },
  ];

const EditUserFloatingPanel: React.FC<EditUserFloatingPanelProps> = ({
  isOpen,
  onClose,
  user,
  onSave,
  isLoading = false,
  primaryButtonScheme,
}) => {
  const methods = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: "",
      role: "avaliador",
      status: "active",
    },
  });

  const {
    reset,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = methods;

  useEffect(() => {
    if (user) {
      reset({
        name: user.name ?? "",
        role: user.role ?? "avaliador",
        status: user.status ?? "active",
      });
    }
  }, [user, reset]);

  const selectedRole = watch("role");
  const selectedStatus = watch("status");

  // O admin pode trocar o cargo mesmo contra as regras de acesso — só avisa.
  const { data: policyData } = useGetPublicAccessPolicy({ enabled: isOpen });
  const policy = policyData?.data;
  const roleBlockedOnSignIn =
    !!policy && !!user?.email && selectedRole !== user.role &&
    policy.signInRequired.includes(selectedRole) && !isInstitutionalEmail(user.email, policy.domains);

  const handleFormSubmit = async (values: EditUserFormValues) => {
    if (!user) return;
    try {
      await onSave(user.id, values);
      onClose();
    } catch (err) {
      console.error("[EditUserFloatingPanel] Erro ao salvar:", err);
    }
  };

  const avatarLetter = user?.name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      size="sm"
      hasOverlay
      overlayDismissible={!isLoading}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>Editar usuário</h3>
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

        <div className={styles.identityCard}>
          <div className={styles.avatarWrap}>
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name}
                className={styles.avatar}
              />
            ) : (
              <div className={styles.avatarFallback}>{avatarLetter}</div>
            )}
          </div>

          <div className={styles.identityInfo}>
            <span className={styles.identityName}>{user?.name ?? "—"}</span>
            <div className={styles.identityMeta}>
              <span className={styles.metaItem}>
                <LuAtSign size={14} />
                {user?.username ?? "—"}
              </span>
              <span className={styles.metaItem}>
                <LuMail size={14} />
                {user?.email ?? "—"}
              </span>
            </div>
            {user?.providers && user.providers.length > 0 && (
              <div className={styles.providers}>
                {user.providers.map((p) => (
                  <ProviderBadge key={p} provider={p} size="md" />
                ))}
              </div>
            )}
          </div>
        </div>

        <BaseForm<EditUserFormValues>
          methods={methods}
          onSubmit={handleFormSubmit}
          className={styles.form}
        >
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="edit-name">
              <FaRegUser size={16} />
              Nome de exibição
            </label>
            <FormField<EditUserFormValues> name="name" controller>
              {({ field }) => (
                <FormInputField
                  id="edit-name"
                  placeholder="Nome completo"
                  value={field?.value ?? ""}
                  onChange={field?.onChange}
                  onBlur={field?.onBlur}
                  errorMessage={errors.name?.message}
                  theme="default"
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
            {roleBlockedOnSignIn && (
              <InfoMessage
                compact
                dismissible={false}
                variant="warning"
                description={`Pelas regras de acesso, ${ROLE_LABELS[selectedRole]} só entra com e-mail institucional: este usuário não conseguirá entrar com esse cargo.`}
              />
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Status da conta</label>
            <div className={styles.chipGroup} role="radiogroup">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={selectedStatus === opt.value}
                  className={clsx(
                    styles.chip,
                    styles[`chip-${opt.value}`],
                    selectedStatus === opt.value && styles.chipActive,
                  )}
                  onClick={() =>
                    setValue("status", opt.value, { shouldDirty: true })
                  }
                  disabled={isLoading}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {errors.status && (
              <span className={styles.fieldError}>{errors.status.message}</span>
            )}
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
              disabled={isLoading || !isDirty}
              loading={isLoading}
              size="md"
              radius="pill"
              scheme={primaryButtonScheme}
              variant="filled"
            >
              Salvar alterações
            </Button>
          </div>
        </BaseForm>
      </div>
    </BaseFloatingPanel>
  );
};

export default EditUserFloatingPanel;
