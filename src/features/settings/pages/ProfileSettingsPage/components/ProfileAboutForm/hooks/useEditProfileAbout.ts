import { useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUpdateProfile } from "@/features/settings/services/profile";
import { settingsProfileAboutSchema } from "@/features/settings/constants/settingsProfileSchema";
import { useGetPublicProfile } from "@/features/profile/services/useProfileQueries.api";
import { profileKeys } from "@/features/profile/services/profile.keys";
import { normalizeProfileAbout } from "@/features/profile/helpers/profile.normalizers";
import { EMPTY_PROFILE_ABOUT, type ProfileAbout } from "@/features/profile/types/profile.types";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";

type AboutErrors = Partial<Record<keyof ProfileAbout, string>>;

const FIELDS = Object.keys(EMPTY_PROFILE_ABOUT) as (keyof ProfileAbout)[];

/** Estado do formulário "Sobre você": parte do que o servidor devolve no perfil e salva só o bloco `about`. */
export const useEditProfileAbout = (username: string) => {
  const updateProfile = useUpdateProfile();
  const queryClient = useQueryClient();
  const { success, error } = useRequestToast();

  const profileQuery = useGetPublicProfile(username);
  const saved = useMemo(() => normalizeProfileAbout(profileQuery.data?.data?.about), [profileQuery.data]);

  const [values, setValues] = useState<ProfileAbout>(saved);
  const [errors, setErrors] = useState<AboutErrors>({});
  const [saving, setSaving] = useState(false);

  // O perfil chegou (ou foi salvo e rebuscado): o formulário volta a refletir o que está no servidor.
  useEffect(() => {
    setValues(saved);
  }, [saved]);

  const hasChanges = useMemo(() => FIELDS.some((field) => values[field] !== saved[field]), [values, saved]);

  const handleChange = (field: keyof ProfileAbout) => (value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const result = settingsProfileAboutSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: AboutErrors = {};
      result.error.errors.forEach((issue) => {
        fieldErrors[issue.path[0] as keyof ProfileAbout] ??= issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setSaving(true);
    try {
      await updateProfile.mutateAsync({ about: result.data });
      await queryClient.invalidateQueries({ queryKey: [...profileKeys.all] });
      success("O Sobre do seu perfil foi atualizado.", "Perfil atualizado com sucesso");
    } catch (err) {
      console.error("Erro ao atualizar o Sobre do perfil:", err);
      error(isDefaultRequestError(err) ? err.message : "Não foi possível salvar o Sobre do perfil.");
    } finally {
      setSaving(false);
    }
  };

  return { values, errors, handleChange, handleSubmit, hasChanges, saving, loading: profileQuery.isPending };
};
