
import { useEffect } from "react";
import { useAuthSession } from "@/app/contexts/global/auth/AuthSessionContext";
import { authSession } from "@/resources/api/helper/authSessionClient";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { useAuthAppNavigation } from "@/shared/hooks/navigation/nav-types/useAuthAppNavigation";

const AuthSessionHandler = () => {
  const { isSessionExpired, setSessionExpired } = useAuthSession();
  const { clearUser } = useUser();
  const { hardNavigateToSignIn } = useAuthAppNavigation();
  const { openModal, closeModal } = useModalManager();

  const triggerModal = () => {
    openModal({
      type: "EXPIRE_SESSION",
      props: {
        onClose: () => {
          closeModal();
          hardNavigateToSignIn();
        }
      },
      options: { isBlocking: true, priority: 10 }
    }
    );
  };

  useEffect(() => {
    authSession.onSessionExpired(() => {
      clearUser();
      setSessionExpired(true);
    });
  }, []);

  useEffect(() => {
    if (isSessionExpired) triggerModal();
  }, [isSessionExpired]);

  return null;
};

export default AuthSessionHandler;
