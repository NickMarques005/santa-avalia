import { FC } from "react";
import styles from "./ChangePasswordSection.module.scss";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/component";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormInputField from "@/shared/components/input/FormInputField";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useChangePasswordHandling } from "./hooks/useChangePasswordHandling";
import { useChangePasswordFormBehavior } from "./hooks/useChangePasswordFormBehavior";
import { passwordFields } from "./constants/passwordFields";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import InfoMessage from "@/shared/components/message/InfoMessage";
import AuthLink from "@/shared/components/toggle/link/AuthLink";
import { CompleteAuthPaths } from "@/shared/constants/paths/authPaths";
import SkeletonStack from "@/shared/components/skeleton/stack/SkeletonStack";

const ChangePasswordSection: FC = () => {
  const { user } = useUser();
  const {
    linkedProviders,
    isProcessing,
  } = useLoginMethods();
  const { showForm, handleChangePasswordFormVisibility } = useChangePasswordFormBehavior();

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    hasChanges,
  } = useChangePasswordHandling();

  // Verifica se o provedor de senha está presente
  const hasPasswordProvider = linkedProviders.includes("password");

  return (
    <SettingsSectionContainer>
      <div className={styles.wrapper}>
        {
          isProcessing || !user ? (
            <SkeletonStack height="80px" />
          ) : (
            <>
              {!hasPasswordProvider && (
                <InfoMessage
                  title="Alteração de senha indisponível"
                  description="Você só pode alterar sua senha se tiver um provedor de autenticação por e-mail e senha vinculado à sua conta."
                  variant="warning"
                />
              )}
              <SettingsSectionHeader
                title="Alterar Senha"
                description="Escolha uma nova senha com cuidado. Evite combinações simples ou já usadas."
                variant="balloon"
                hasToggleAction
                toggleLabel={showForm ? "Cancelar" : "Alterar Senha"}
                onToggleClick={handleChangePasswordFormVisibility}
                disabled={!hasPasswordProvider}
              />
            </>
          )
        }

        {
          showForm && (
            <SettingsForm
              onSubmit={(e) => handleSubmit(e, handleChangePasswordFormVisibility)}
              style={{ paddingInline: "0.5rem" }}>
              {passwordFields.map(({ name, label, placeholder }) => (
                <SettingsFormGroup key={name} label={label} htmlFor={name}>
                  <FormInputField
                    id={name}
                    type="password"
                    value={values[name]}
                    onChange={handleChange(name)}
                    errorMessage={errors[name]}
                    placeholder={placeholder}
                    theme="settings"
                    variant="flat"
                    disabled={isSubmitting}
                    showTitle={false}
                    maxWidth="400px"
                  />
                </SettingsFormGroup>
              ))}
              <div className={styles.actions}>
                <SecondaryButton
                  type="submit"
                  text="Atualizar senha"
                  loading={isSubmitting}
                  loadingText="Alterando..."
                  width="200px"
                  disabled={!hasChanges || isSubmitting}
                />
                <AuthLink
                  to={CompleteAuthPaths.FORGOT_PASSWORD}
                  label={"Esqueci minha senha"}
                  variant={"default"}
                />
              </div>

            </SettingsForm>
          )}
      </div>
    </SettingsSectionContainer>
  );
};

export default ChangePasswordSection;
