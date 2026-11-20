import React from "react";
import WelcomePopupController from "./WelcomePopupController";
import LegalAcceptanceController from "@/features/legal/components/LegalAcceptanceController";
import { useAppReady } from "@/shared/hooks/app/useAppReady";
// TEMPORÁRIO (F2): botões de teste dos popups — remover quando os popups estiverem prontos.
import PopupTestLauncher from "../../dev/PopupTestLauncher";

const AppPopupControllerGroup: React.FC = () => {
  const appReady = useAppReady();

  // Nenhum popup renderiza antes do sistema estar 100% pronto
  if (!appReady) return null;

  return (
    <>
      <LegalAcceptanceController />
      <WelcomePopupController />
      {import.meta.env.DEV && <PopupTestLauncher />}
    </>
  );
};

export default AppPopupControllerGroup;
