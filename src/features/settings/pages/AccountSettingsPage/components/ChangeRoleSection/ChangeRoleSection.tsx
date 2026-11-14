import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import { useChangeRoleHandling } from "./hooks/useChangeRoleHandling";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import styles from "./ChangeRoleSection.module.scss";

const ROLE_LABELS: Record<string, string> = {
  avaliador: "Avaliador",
  gerente: "Gerente",
  administrador: "Administrador",
};

const ChangeRoleSection: FC = () => {
  const {
    selectedRole,
    setSelectedRole,
    justification,
    setJustification,
    handleSubmit,
    isSubmitting,
    requestSent,
    canRequestChange,
    canChangeDirectly,
    availableRoles,
    emailIsInstitutional,
    user,
  } = useChangeRoleHandling();

  const infoMessage = (() => {
    if (!user) {
      return (
        <InfoMessage dismissible={false}
          title="Usuário não encontrado"
          description="Você precisa estar logado para alterar seu cargo."
          variant="error"
        />
      );
    }

    if (requestSent) {
      return (
        <InfoMessage dismissible={false}
          title="Solicitação recebida"
          description="Sua solicitação foi enviada e será analisada por um administrador."
          variant="success"
        />
      );
    }

    if (!canRequestChange && !canChangeDirectly) {
      return (
        <InfoMessage dismissible={false}
          title="Troca de cargo não disponível"
          description={
            emailIsInstitutional
              ? "Sua conta atual não tem permissão para solicitar mudança de cargo."
              : "Apenas usuários com email institucional podem solicitar mudança de cargo."
          }
          variant="warning"
        />
      );
    }

    return null;
  })();

  const roleOptions = availableRoles.map((role) => ({
    label: ROLE_LABELS[role] ?? role.charAt(0).toUpperCase() + role.slice(1),
    value: role,
  }));

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Trocar de cargo"
        description="Gerencie a função do seu perfil no Santa Avalia."
      />
      <div className={styles.content}>
        {infoMessage}

        {(canRequestChange || canChangeDirectly) && (
          <SettingsForm onSubmit={handleSubmit}>
            <SettingsFormGroup
              label="Novo cargo desejado"
              htmlFor="role"
              description="Escolha o cargo para o qual deseja mudar."
            >
              <FormSelectField
                id="role"
                options={roleOptions}
                value={selectedRole ?? ""}
                onChange={(e) =>
                  setSelectedRole(
                    e.target.value as NonNullable<typeof selectedRole>,
                  )
                }
                placeholder="Selecione um cargo"
              />
            </SettingsFormGroup>

            {!canChangeDirectly && (
              <SettingsFormGroup
                label="Justificativa"
                htmlFor="justification"
                description="Explique o motivo da mudança de cargo."
              >
                <FormTextAreaField
                  id="justification"
                  placeholder="Escreva uma breve justificativa..."
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  theme={"settings"}
                  maxHeight={600}
                  maxLength={150}
                  showCharCount
                />
              </SettingsFormGroup>
            )}

            <Button
              type="submit"
              disabled={!selectedRole || isSubmitting}
              loading={isSubmitting}
              width="240px"
              className={"mobile-full-width-control"}
            >
              {canChangeDirectly
                ? "Alterar cargo"
                : "Solicitar mudança de cargo"}
            </Button>
          </SettingsForm>
        )}
      </div>
    </SettingsSectionContainer>
  );
};

export default ChangeRoleSection;
