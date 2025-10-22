import { FC } from "react";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import { useEditProfile } from "./hooks/useEditProfile";
import FormInputField from "@/shared/components/input/FormInputField";
import ProfilePictureSection from "../ProfilePictureSection";
import { EditProfileProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useProfilePictureHandling } from "./hooks/useProfilePictureHandling";

const EditProfileForm: FC<EditProfileProps> = (props) => {
    const {
        previewUrl,
        previewId,
        uploading,
        removing,
        handleSelectImageToUpload,
        resetImage,
        clearTempAndPreviousIds
    } = useProfilePictureHandling();

    const {
        values,
        errors,
        handleChange,
        handleSubmit,
        hasChanges,
        updatingProfile,
    } = useEditProfile({
        user: props.user,
        avatar: previewUrl,
        avatarId: previewId,
        clearTempAndPreviousIds,
    });

    const isLoading = updatingProfile || removing || uploading;

    return (
        <SettingsForm onSubmit={(e) => handleSubmit(e)}>
            <SettingsFormGroup
                label={"Foto de Perfil"}
                htmlFor="profile_picture"
            >
                <ProfilePictureSection
                    imageUrl={previewUrl}
                    onUpload={handleSelectImageToUpload}
                    onRemove={resetImage}
                    uploading={uploading}
                    removing={removing}
                    isLoading={isLoading}
                />
            </SettingsFormGroup>
            <SettingsFormGroup
                label="Nome completo"
                htmlFor="profile_name"
                description="Esse nome aparecerá em menções e formulários."
            >
                <FormInputField
                    id="profile_name"
                    placeholder="Digite seu nome"
                    value={values.name}
                    onChange={handleChange("name")}
                    errorMessage={errors.name}
                    theme="settings"
                    variant="flat"
                    showTitle={false}
                    disabled={isLoading}
                    maxWidth={"450px"}
                />
            </SettingsFormGroup>

            {/* outros campos podem ser adicionados aqui */}

            <SecondaryButton
                type="submit"
                text="Salvar alterações"
                loading={updatingProfile}
                loadingText="Salvando..."
                width="200px" // ou "100%", ou remova para usar max-width padrão
                disabled={!hasChanges || isLoading}
            />
        </SettingsForm>
    );
};

export default EditProfileForm;
