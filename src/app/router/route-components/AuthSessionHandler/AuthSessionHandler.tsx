import { useEffect } from "react";
import { useAuthSession } from "@/app/contexts/global/auth/AuthSessionContext";
import { authSession } from "@/resources/api/helper/authSessionClient";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { useIdleSessionChecker } from "@/shared/hooks/session/useIdleSessionChecker";

const AuthSessionHandler = () => {
  const { isSessionExpired, setSessionExpired, handleCheckSession, activateSessionExpiration } = useAuthSession();
  const { openModal, closeModal } = useModalManager();

  // Verificador de sessão durante inatividade
  useIdleSessionChecker({
    onSessionExpired: activateSessionExpiration,
    checkSession: handleCheckSession,
  });

  // Aciona modal de expiração de sessão
  const triggerModal = () => {
    openModal({
      type: "EXPIRE_SESSION",
      props: {
        // Permanece na página: o aviso volta na próxima falha de autenticação.
        onStay: () => {
          closeModal();
          setSessionExpired(false);
        },
      },
      options: { isBlocking: true }
    });
  };

  useEffect(() => {
    // Não limpa o usuário aqui: sem ele, as rotas protegidas mandam para "não autorizado" antes do modal,
    // e o "Entrar novamente" voltaria para a página de erro em vez da página atual.
    authSession.onSessionExpired(() => setSessionExpired(true));
  }, []);

  useEffect(() => {
    if (isSessionExpired) triggerModal();
  }, [isSessionExpired]);

  return null;
};

export default AuthSessionHandler;