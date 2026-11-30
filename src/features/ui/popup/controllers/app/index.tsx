import React from "react";
import WelcomePopupController from "./WelcomePopupController";
import LegalAcceptanceController from "@/features/legal/components/LegalAcceptanceController";
import { useAppReady } from "@/shared/hooks/app/useAppReady";
import KickoffPopupController from "./KickoffPopupController";

const AppPopupControllerGroup: React.FC = () => {
  const appReady = useAppReady();

  // Nenhum popup renderiza antes do sistema estar 100% pronto
  if (!appReady) return null;

  return (
    <>
      <LegalAcceptanceController />
      <WelcomePopupController />
      <KickoffPopupController />
    </>
  );
};

export default AppPopupControllerGroup;
