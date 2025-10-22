import { FC } from "react";
import { UserData } from "@/shared/types/user/user.types";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import FormInputField from "@/shared/components/input/FormInputField";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useChangeUsernameHandling } from "./hooks/useChangeUsernameHandling";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/component";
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

                <SecondaryButton
                    type="submit"
                    text="Mudar nome de usuário"
                    loading={isSubmitting}
                    loadingText="Salvando..."
                    width="200px"
                    disabled={!hasChanges || isSubmitting}
                />
            </SettingsForm>
        </SettingsSectionContainer>
    );
};

export default ChangeUsernameSection;