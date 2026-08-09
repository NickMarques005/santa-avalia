import { useState } from "react";
import { useFormValidation } from "@/features/form/hooks/useFormValidation";
import { changePasswordSchema } from "@/shared/constants/validations/settings/settingsPasswordSchema";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { firebaseAuthService } from "@/resources/firebase/services/FirebaseAuthService";
import { useSettingsPasswordService } from "@/shared/hooks/api/settings/useSettingsPasswordService";
import { isFirebaseError } from "@/shared/types/type-guards/isFirebaseError";
import { useUserService } from "@/shared/hooks/api/user/useUserService";

export const useChangePasswordHandling = () => {
  const { success, error } = useRequestToast();
  const { user } = useUser();
  const { changePassword } = useSettingsPasswordService();
  const { checkCurrentUserSession } = useUserService();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const { values, errors, handleChange, validateAll, resetForm, hasChanges } =
    useFormValidation({
      schema: changePasswordSchema,
      initialValues: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      },
    });

  const handleSubmit = async (e: React.FormEvent, onSuccess?: () => void) => {
    e.preventDefault();
    const isValid = validateAll();

    if (!isValid || !user) return;

    setIsSubmitting(true);

    try {
      if (values.currentPassword === values.newPassword)
        return error("A nova senha deve ser diferente da anterior.");

      // Etapa 1: Reautenticar usando email + senha atual
      await firebaseAuthService.loginWithEmailPassword(
        user.email,
        values.currentPassword
      );

      // Etapa 2: Enviar nova senha para o backend
      await changePassword.mutateAsync({
        newPassword: values.newPassword,
      });

      success("Sua senha foi alterada. Por segurança, você será desconectado.");
      // Etapa 3: Reinicia sessão
      await checkCurrentUserSession();
      resetForm();
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);

      if (isFirebaseError(err)) {
        const isWrongPassword =
          err?.code === "auth/invalid-credential" ||
          err?.message?.includes("invalid-credential");

        if (isWrongPassword) {
          error("Senha atual incorreta.");
          return;
        }
      }

      error("Houve um erro ao alterar a senha.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    isSubmitting,
    hasChanges,
  };
};
