import React from "react";
import WelcomePopupController from "./WelcomePopupController";
import { useAppReady } from "@/shared/hooks/app/useAppReady";

const AppPopupControllerGroup: React.FC = () => {
  const appReady = useAppReady();

  // Nenhum popup renderiza antes do sistema estar 100% pronto
  if (!appReady) return null;

  return (
    <>
      <WelcomePopupController />
    </>
  );
};

export default AppPopupControllerGroup;
