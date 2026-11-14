import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import styles from "./ChangePasswordSection.module.scss";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { useChangePasswordHandling } from "./hooks/useChangePasswordHandling";
import { useChangePasswordFormBehavior } from "./hooks/useChangePasswordFormBehavior";
import { passwordFields } from "./constants/passwordFields";
import { useLoginMethods } from "@/app/contexts/global/user/LoginMethodsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import AuthLink from "@/shared/components/controls/toggle/link/AuthLink";
import { CompleteAuthPaths } from "@/shared/constants/paths/authPaths";
import SkeletonStack from "@/shared/components/feedback/skeleton/stack/SkeletonStack";

const ChangePasswordSection: FC = () => {
  const { user } = useUser();
  const { linkedProviders, isProcessing } = useLoginMethods();
  const { showForm, handleChangePasswordFormVisibility } =
    useChangePasswordFormBehavior();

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
        {isProcessing || !user ? (
          <SkeletonStack height="80px" />
        ) : (
          <>
            {!hasPasswordProvider && (
              <InfoMessage dismissible={false}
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
              toggleVariant={showForm ? "glass" : "filled"}
              onToggleClick={handleChangePasswordFormVisibility}
              disabled={!hasPasswordProvider}
              className={styles.customHeader}
            />
          </>
        )}

        {showForm && (
          <SettingsForm
            onSubmit={(e) =>
              handleSubmit(e, handleChangePasswordFormVisibility)
            }
            style={{ paddingInline: "0.5rem" }}
          >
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
            <InfoMessage
              variant="default"
              compact
              description="Ao atualizar a senha, você será desconectado de todos os dispositivos e receberá um e-mail de confirmação."
            />
            <div className={styles.actions}>
              <Button
                type="submit"
                disabled={!hasChanges || isSubmitting}
                loading={isSubmitting}
                loadingText="Alterando..."
                width="200px"
                className={"mobile-full-width-control"}
              >
                Atualizar senha
              </Button>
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
