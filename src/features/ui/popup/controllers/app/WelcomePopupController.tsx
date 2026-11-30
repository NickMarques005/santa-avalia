import React, { lazy, useCallback, useState } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useWelcomePopupBehavior } from "../../components/WelcomeUserPopup/hooks/useWelcomePopupBehavior";
import MountWhenOpened from "@/shared/components/utility/lazy/MountWhenOpened";

const WelcomeUserPopup = lazy(() => import("../../components/WelcomeUserPopup/WelcomeUserPopup"));

const WelcomePopupController: React.FC = () => {
  const { user } = useUser();
  const { shouldShow, markAsCompleted } = useWelcomePopupBehavior();

  const [isOpen, setIsOpen] = useState(false);

  // Abre assim que os dados do usuário resolverem e welcome não estiver completo
  React.useEffect(() => {
    if (shouldShow) setIsOpen(true);
  }, [shouldShow]);

  const handleClose = useCallback(() => {
    // Fechar via X — não persiste nada, reabre no próximo acesso
    setIsOpen(false);
  }, []);

  const handleComplete = useCallback(async () => {
    setIsOpen(false);
    await markAsCompleted();
  }, [markAsCompleted]);

  return (
    <MountWhenOpened isOpen={isOpen}>
      <WelcomeUserPopup
        isOpen={isOpen}
        onClose={handleClose}
        onComplete={handleComplete}
        userRole={user?.role ?? null}
      />
    </MountWhenOpened>
  );
};

export default WelcomePopupController;
