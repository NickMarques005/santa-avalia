import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import { UserData } from "@/features/user/types/user.types";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import { useChangeUsernameHandling } from "./hooks/useChangeUsernameHandling";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";

interface Props {
  user: UserData;
}

const ChangeUsernameSection: FC<Props> = ({ user }) => {
  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    hasChanges,
  } = useChangeUsernameHandling({ user });

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Mudar Nome de usuário"
        description="Atualize seu identificador único."
      />
      <SettingsForm onSubmit={handleSubmit}>
        <SettingsFormGroup
          label="Nome de usuário"
          htmlFor="username"
          description="Seu nome de usuário é único e pode ser usado para login e para ser mencionado por outros usuários."
        >
          <FormInputField
            id="username"
            placeholder="Digite seu nome de usuário"
            value={values.username}
            onChange={handleChange("username")}
            errorMessage={errors.username}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={isSubmitting}
            maxWidth={"450px"}
          />
        </SettingsFormGroup>

        <Button
          type="submit"
          disabled={!hasChanges || isSubmitting}
          loading={isSubmitting}
          loadingText="Salvando..."
          width="200px"
          className={"mobile-full-width-control"}
        >
          Mudar nome de usuário
        </Button>
      </SettingsForm>
    </SettingsSectionContainer>
  );
};

export default ChangeUsernameSection;
