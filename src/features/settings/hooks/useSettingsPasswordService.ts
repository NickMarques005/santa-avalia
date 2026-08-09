import { useChangePassword } from "@/features/settings/services/password";

export const useSettingsPasswordService = () => {
  const changePassword = useChangePassword();

  return { changePassword };
};