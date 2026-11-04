import { FC, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton";
import { useUpdateProfile } from "@/features/settings/services/profile";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { profileKeys } from "@/features/profile/services/profile.keys";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import styles from "./ProfilePrivacySection.module.scss";

const ProfilePrivacySection: FC = () => {
  const { user, updateUserFields } = useUser();
  const updateProfile = useUpdateProfile();
  const queryClient = useQueryClient();
  const { success, error } = useRequestToast();
  const [saving, setSaving] = useState(false);

  const isPrivate = Boolean(user?.isProfilePrivate);

  const handleChange = async (checked: boolean) => {
    setSaving(true);
    try {
      await updateProfile.mutateAsync({ isProfilePrivate: checked });
      updateUserFields({ isProfilePrivate: checked });
      // O perfil (e stats/eventos) em cache foi buscado com a regra antiga.
      await queryClient.invalidateQueries({ queryKey: [...profileKeys.all] });
      success(
        checked ? "Seu perfil agora é privado." : "Seu perfil agora é público.",
        "Privacidade atualizada",
      );
    } catch (err) {
      console.error("Erro ao atualizar privacidade do perfil:", err);
      error(isDefaultRequestError(err) ? err.message : "Não foi possível atualizar a privacidade do perfil.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <SettingsSectionContainer>
      <SettingsSectionHeader
        title="Privacidade do perfil"
        description="Controle o que outras pessoas veem quando abrem o seu perfil."
      />
      <div className={styles.row}>
        <div className={styles.info}>
          <h4 className={styles.title}>Perfil privado</h4>
          <p className={styles.description}>
            Com o perfil privado, outras pessoas veem apenas seu nome, @username e foto. Seu papel, o Sobre, os eventos de
            que participa e as estatísticas ficam ocultos. Você continua vendo tudo.
          </p>
        </div>
        <MuiSwitchButton
          checked={isPrivate}
          disabled={!user || saving}
          onChange={(event) => void handleChange(event.target.checked)}
          activeGradient="linear-gradient(135deg, #ef8a8a, #d10d0d)"
          size="medium"
        />
      </div>
    </SettingsSectionContainer>
  );
};

export default ProfilePrivacySection;
