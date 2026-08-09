
import { useDeleteProfilePicture, useUpdateProfile } from "@/features/settings/services/profile";

export const useSettingsProfileService = () => {
  const updateProfile = useUpdateProfile();
  const deleteProfilePicture = useDeleteProfilePicture();

  return {
    updateProfile,
    deleteProfilePicture,
  };
};
