import { useAuth } from "@/app/contexts/global/auth/AuthContext";
import { useAuthAppNavigation } from "../navigation/nav-types/useAuthAppNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";

// Hook central para deeslogar usuário
export const useSignOut = () => {
    const { logoutUser } = useAuth();
    const { clearUser } = useUser();
    const { hardNavigateToSignIn } = useAuthAppNavigation();

    const isLogoutSuccess = () => {
      hardNavigateToSignIn();
      clearUser();
    }

    const handleLogout = async () => {
        try{
          await logoutUser(isLogoutSuccess);
        }
        catch (err)
        {
          console.error("Houve um erro ao deslogar: ", err);
        }
      }

    return {
        handleLogout
    }
}