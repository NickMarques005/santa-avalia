import { useEffect } from "react";

interface UseIdleSessionCheckerProps {
  onSessionExpired: () => void;
  onSessionActive?: () => void;
  checkSession: () => Promise<boolean>; // retorna true se sessão ainda for válida
}

const IDLE_TIMEOUT = 10 * 60 * 1000; // 10 minutos
const POLL_INTERVAL = 60 * 1000; // 1 minuto

export const useIdleSessionChecker = ({
  onSessionExpired,
  onSessionActive,
  checkSession,
}: UseIdleSessionCheckerProps) => {
  useEffect(() => {
    let idleTimeout: ReturnType<typeof setTimeout>;
    let pollingInterval: ReturnType<typeof setInterval>;

    const startPolling = () => {
      pollingInterval = setInterval(async () => {
        const isValid = await checkSession();
        if (!isValid) {
          onSessionExpired();
        } else {
          onSessionActive?.();
        }
      }, POLL_INTERVAL);
    };

    const resetTimer = () => {
      clearTimeout(idleTimeout);
      clearInterval(pollingInterval);
      idleTimeout = setTimeout(startPolling, IDLE_TIMEOUT);
    };

    const handleActivity = () => resetTimer();

    resetTimer();

    document.addEventListener("mousemove", handleActivity);
    document.addEventListener("keydown", handleActivity);
    document.addEventListener("click", handleActivity);
    document.addEventListener("scroll", handleActivity);

    return () => {
      document.removeEventListener("mousemove", handleActivity);
      document.removeEventListener("keydown", handleActivity);
      document.removeEventListener("click", handleActivity);
      document.removeEventListener("scroll", handleActivity);
      clearTimeout(idleTimeout);
      clearInterval(pollingInterval);
    };
  }, []);
};
