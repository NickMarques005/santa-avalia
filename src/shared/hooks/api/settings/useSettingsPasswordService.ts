import { useChangePassword } from "@/resources/api/services/settings/password";

export const useSettingsPasswordService = () => {
  const changePassword = useChangePassword();

  return { changePassword };
};