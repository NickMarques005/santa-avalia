import { useChangeUsername, useDeleteAccount } from "@/features/settings/services/account";

export const useSettingsAccountService = () => {
  const changeUsername = useChangeUsername();
  const deleteAccount = useDeleteAccount();

  return { changeUsername, deleteAccount };
};
