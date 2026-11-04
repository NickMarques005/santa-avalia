import { FC } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import SettingsForm from "@/features/settings/components/SettingsForm";
import SettingsFormGroup from "@/features/settings/components/SettingsFormGroup";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import { PROFILE_ABOUT_LIMITS } from "@/features/profile/types/profile.types";
import { useEditProfileAbout } from "./hooks/useEditProfileAbout";
import type { ProfileAboutFormProps } from "./types";

const ProfileAboutForm: FC<ProfileAboutFormProps> = ({ username }) => {
  const { values, errors, handleChange, handleSubmit, hasChanges, saving, loading } = useEditProfileAbout(username);
  const disabled = loading || saving;

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Sobre você"
        description="Aparece no seu perfil, logo abaixo do seu nome. Todos os campos são opcionais."
      />
      <SettingsForm onSubmit={(event) => void handleSubmit(event)}>
        <SettingsFormGroup label="Bio" htmlFor="profile_bio" description="Uma apresentação curta, em poucas linhas.">
          <FormTextAreaField
            id="profile_bio"
            value={values.bio}
            onChange={(event) => handleChange("bio")(typeof event === "string" ? event : event.target.value)}
            placeholder="Ex.: Professora de Cálculo e coordenadora de feiras de ciências."
            rows={4}
            maxLength={PROFILE_ABOUT_LIMITS.bio}
            showCharCount
            showTitle={false}
            theme="settings"
            errorMessage={errors.bio}
            disabled={disabled}
          />
        </SettingsFormGroup>

        <SettingsFormGroup label="Cargo ou área" htmlFor="profile_position">
          <FormInputField
            id="profile_position"
            placeholder="Ex.: Professora de Engenharia"
            value={values.position}
            onChange={(event) => handleChange("position")(event.target.value)}
            errorMessage={errors.position}
            maxLength={PROFILE_ABOUT_LIMITS.position}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={disabled}
            maxWidth="450px"
          />
        </SettingsFormGroup>

        <SettingsFormGroup label="Instituição" htmlFor="profile_institution">
          <FormInputField
            id="profile_institution"
            placeholder="Ex.: Universidade Federal"
            value={values.institution}
            onChange={(event) => handleChange("institution")(event.target.value)}
            errorMessage={errors.institution}
            maxLength={PROFILE_ABOUT_LIMITS.institution}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={disabled}
            maxWidth="450px"
          />
        </SettingsFormGroup>

        <SettingsFormGroup label="Currículo Lattes" htmlFor="profile_lattes" description="Endereço em lattes.cnpq.br.">
          <FormInputField
            id="profile_lattes"
            placeholder="https://lattes.cnpq.br/..."
            value={values.lattesUrl}
            onChange={(event) => handleChange("lattesUrl")(event.target.value)}
            errorMessage={errors.lattesUrl}
            maxLength={PROFILE_ABOUT_LIMITS.link}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={disabled}
            maxWidth="450px"
          />
        </SettingsFormGroup>

        <SettingsFormGroup label="LinkedIn" htmlFor="profile_linkedin">
          <FormInputField
            id="profile_linkedin"
            placeholder="https://www.linkedin.com/in/..."
            value={values.linkedinUrl}
            onChange={(event) => handleChange("linkedinUrl")(event.target.value)}
            errorMessage={errors.linkedinUrl}
            maxLength={PROFILE_ABOUT_LIMITS.link}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={disabled}
            maxWidth="450px"
          />
        </SettingsFormGroup>

        <SettingsFormGroup label="Site" htmlFor="profile_website" description="Página pessoal ou do grupo de pesquisa (https).">
          <FormInputField
            id="profile_website"
            placeholder="https://..."
            value={values.websiteUrl}
            onChange={(event) => handleChange("websiteUrl")(event.target.value)}
            errorMessage={errors.websiteUrl}
            maxLength={PROFILE_ABOUT_LIMITS.link}
            theme="settings"
            variant="flat"
            showTitle={false}
            disabled={disabled}
            maxWidth="450px"
          />
        </SettingsFormGroup>

        <Button
          type="submit"
          disabled={!hasChanges || disabled}
          loading={saving}
          loadingText="Salvando..."
          width="200px"
          className="mobile-full-width-control"
        >
          Salvar alterações
        </Button>
      </SettingsForm>
    </SettingsSectionContainer>
  );
};

export default ProfileAboutForm;
