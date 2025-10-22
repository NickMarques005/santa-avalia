
import { useDeleteProfilePicture, useUpdateProfile } from "@/resources/api/services/settings/profile";

export const useSettingsProfileService = () => {
  const updateProfile = useUpdateProfile();
  const deleteProfilePicture = useDeleteProfilePicture();

  return {
    updateProfile,
    deleteProfilePicture,
  };
};
