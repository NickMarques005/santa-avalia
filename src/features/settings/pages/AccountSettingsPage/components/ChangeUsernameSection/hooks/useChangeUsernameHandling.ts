import { useState, useMemo } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { settingsAccountValidationSchema } from "@/features/settings/constants/settingsAccountSchema";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useChangeUsername } from "@/features/settings/services/account";
import { UserData } from "@/features/user/types/user.types";

type Values = { username: string };
type Errors = Partial<Record<keyof Values, string>>;

interface Params {
  user: UserData;
}

export const useChangeUsernameHandling = ({ user }: Params) => {
  const [values, setValues] = useState<Values>({ username: user.username });
  const [errors, setErrors] = useState<Errors>({});
  const updateUsername = useChangeUsername();
  const { updateUserFields } = useUser();
  const { success, error } = useRequestToast();
  const { loading: isSubmitting, setLoading: setIsSubmitting } =
    useLoading(false);

  const hasChanges = useMemo(
    () => values.username !== user.username,
    [values.username, user.username]
  );

  const handleChange =
    (field: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const validation = settingsAccountValidationSchema.safeParse(values);
    if (!validation.success) {
      const fieldErrors: Errors = {};
      validation.error.errors.forEach((err) => {
        const field = err.path[0] as keyof Values;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await updateUsername.mutateAsync(values);
      if (res.data) {
        updateUserFields(res.data);
        success(res.message || "Nome de usuário atualizado com sucesso.", "Nome de usuário atualizado com sucesso");
      }
    } catch (err) {
      console.error("Erro ao atualizar username:", err);
      if (isDefaultRequestError(err)) error(err.message);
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
