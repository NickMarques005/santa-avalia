import { FC } from "react";
import { useLocation } from "react-router-dom";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import { useAcceptLegal } from "../../services/useAcceptLegal.api";
import LegalAcceptancePanel from "./LegalAcceptancePanel";

const { terms, privacy, cookies } = LEGAL_DOCUMENTS;
const LEGAL_PATHS = [terms.path, privacy.path, cookies.path];

/**
 * Bloqueia o app até o usuário aceitar a versão vigente dos Termos e da Política de Privacidade.
 * Cobre cadastro novo, login por SSO e nova versão dos textos com o mesmo mecanismo.
 */
const LegalAcceptanceController: FC = () => {
  const { user } = useUser();
  const { pathname } = useLocation();
  const { handleLogout } = useSignOut();
  const { error } = useRequestToast();
  const accept = useAcceptLegal();

  const legal = user?.legal;
  const isUpToDate = legal?.termsVersion === terms.version && legal?.privacyVersion === privacy.version;
  // Quem abriu um documento (nova aba, link do rodapé) precisa conseguir lê-lo antes de aceitar.
  const isReadingLegal = LEGAL_PATHS.includes(pathname);

  if (!user || isUpToDate || isReadingLegal) return null;

  return (
    <LegalAcceptancePanel
      isUpdate={Boolean(legal?.acceptedAt)}
      isPending={accept.isPending}
      onAccept={() => accept.mutate(undefined, { onError: (err) => error(err.message) })}
      onLogout={handleLogout}
    />
  );
};

export default LegalAcceptanceController;
