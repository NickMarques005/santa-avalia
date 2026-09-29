import { useEffect, useMemo, useState } from "react";
import { useUpdateProfile } from "@/features/settings/services/profile";
import { settingsProfileValidationSchema } from "@/features/settings/constants/settingsProfileSchema";
import { EditProfileValues } from "@/features/settings/types/settingsProfile.types";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { UserData } from "@/features/user/types/user.types";

type EditProfileErrors = Partial<Record<keyof EditProfileValues, string>>;

interface UseEditProfileParams {
  user: UserData;
  avatar: string;
  avatarId: string | null;
  clearTempAndPreviousIds?: (newId?: string | null) => void;
}

export const useEditProfile = ({
  user,
  avatar,
  avatarId,
  clearTempAndPreviousIds,
}: UseEditProfileParams) => {
  const updateProfile = useUpdateProfile();
  const { updateUserFields } = useUser();
  const { error, success } = useRequestToast();
  const { loading: updatingProfile, setLoading: setUpdatingProfile } = useLoading(false);

  const [values, setValues] = useState<EditProfileValues>({
    name: user.name,
    avatar,
    avatarId,
  });
  const [errors, setErrors] = useState<EditProfileErrors>({});

  // ✅ Sincroniza quando imagem muda externamente
  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      avatar,
      avatarId,
    }));
  }, [avatar, avatarId]);

  const hasChanges = useMemo(
    () =>
      values.name !== user.name ||
      values.avatar !== user.avatar ||
      values.avatarId !== user.avatarId,
    [values, user]
  );

  const handleChange = (field: keyof EditProfileValues) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent, onSuccess?: () => void) => {
    e.preventDefault();
    setUpdatingProfile(true);
    setErrors({});

    const result = settingsProfileValidationSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: EditProfileErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof EditProfileValues;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      setUpdatingProfile(false);
      return;
    }

    try {
      const res = await updateProfile.mutateAsync(values);
      if (res?.data) {
        // Atualiza os dados de imagem temporária do perfil e remove imagens do cloudinary substituídas ou excluidas
        if (clearTempAndPreviousIds) {

          await clearTempAndPreviousIds(res.data.avatarId);
        }

        updateUserFields(res.data);
        setValues((prev) => ({ ...prev, ...res.data }));
        success(res.message || "Seu perfil foi atualizado.", "Perfil atualizado com sucesso");
        onSuccess?.();
      }
    } catch (err) {
      console.error("Erro ao atualizar perfil do usuário:", err);
      if (isDefaultRequestError(err)) error(err.message);
    } finally {
      setUpdatingProfile(false);
    }
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    updatingProfile,
    hasChanges,
  };
};
