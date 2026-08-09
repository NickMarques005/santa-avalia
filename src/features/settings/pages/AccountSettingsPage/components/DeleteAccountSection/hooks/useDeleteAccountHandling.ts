import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDeleteAccount as useDeleteAccountMutation } from "@/resources/api/services/settings/account";
import { isDefaultRequestError } from "@/shared/types/type-guards/isRequestError";
import { useFormValidation } from "@/features/form/hooks/useFormValidation";
import { settingsDeleteAccountSchema } from "@/shared/constants/validations/settings/settingsAccountSchema";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";

export const useDeleteAccountHandling = () => {
  const deleteAccount = useDeleteAccountMutation();
  const { user } = useUser();
  const { hardNavigateToSignUp } = useAuthAppNavigation();
  const { error } = useRequestToast();
  const { loading: deletingAccount, setLoading: setDeletingAccount } =
    useLoading(false);

  const { values, errors, handleChange, validateAll, clearValues } =
    useFormValidation({
      schema: settingsDeleteAccountSchema(user),
      initialValues: { usernameOrEmail: "" },
    });

  const handleDeleteAccount = async () => {
    const isValid = validateAll();
    if (!isValid) return;

    const typed = values.usernameOrEmail.trim().toLowerCase();
    const actualUsername = user?.username?.toLowerCase();
    const actualEmail = user?.email?.toLowerCase();

    if (typed !== actualUsername && typed !== actualEmail) {
      error("O nome de usuário ou email está incorreto.");
      return;
    }

    const confirmed = confirm(
      "Tem certeza que deseja excluir sua conta? Essa ação é permanente."
    );
    if (!confirmed) return;

    try {
      setDeletingAccount(true);
      await deleteAccount.mutateAsync();
      clearValues();
      hardNavigateToSignUp();
    } catch (err) {
      console.error("Erro ao deletar conta:", err);
      if (isDefaultRequestError(err)) error(err.message);
    } finally {
      setDeletingAccount(false);
    }
  };

  return {
    handleDeleteAccount,
    deletingAccount,
    errors,
    values,
    handleChange,
    validateAll,
    clearValues,
  };
};
