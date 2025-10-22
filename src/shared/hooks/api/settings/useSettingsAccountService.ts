import { useChangeUsername, useDeleteAccount } from "@/resources/api/services/settings/account";

export const useSettingsAccountService = () => {
  const changeUsername = useChangeUsername();
  const deleteAccount = useDeleteAccount();

  return { changeUsername, deleteAccount };
};
