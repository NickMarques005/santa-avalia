import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import { useEditProfile } from "./hooks/useEditProfile";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import ProfilePictureSection from "../ProfilePictureSection";
import { EditProfileProps } from "./types";
import { useProfilePictureHandling } from "./hooks/useProfilePictureHandling";

const EditProfileForm: FC<EditProfileProps> = (props) => {
  const {
    previewUrl,
    previewId,
    uploading,
    removing,
    handleSelectImageToUpload,
    resetImage,
    clearTempAndPreviousIds,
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
      <SettingsFormGroup label={"Foto de Perfil"} htmlFor="profile_picture">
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

      <Button
        type="submit"
        disabled={!hasChanges || isLoading}
        loading={updatingProfile}
        loadingText="Salvando..."
        width={"200px"}
        className={"mobile-full-width-control"}
      >
        Salvar alterações
      </Button>
    </SettingsForm>
  );
};

export default EditProfileForm;
