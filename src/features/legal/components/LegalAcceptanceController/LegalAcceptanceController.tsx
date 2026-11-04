import { FC, useState } from "react";
import { useLocation } from "react-router-dom";
import { LuScrollText } from "react-icons/lu";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import { useAcceptLegal } from "../../services/useAcceptLegal.api";
import styles from "./LegalAcceptanceController.module.scss";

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
  const [agreed, setAgreed] = useState(false);

  const legal = user?.legal;
  const isUpToDate = legal?.termsVersion === terms.version && legal?.privacyVersion === privacy.version;
  // Quem abriu um documento (nova aba, link do rodapé) precisa conseguir lê-lo antes de aceitar.
  const isReadingLegal = LEGAL_PATHS.includes(pathname);

  if (!user || isUpToDate || isReadingLegal) return null;

  const isUpdate = Boolean(legal?.acceptedAt);

  const handleAccept = () => accept.mutate(undefined, { onError: (err) => error(err.message) });

  return (
    <BaseFloatingPanel isOpen size="xs" hasOverlay overlayDismissible={false} contentClassName={styles.panel}>
      <div className={styles.body}>
        <span className={styles.icon} aria-hidden>
          <LuScrollText size={26} />
        </span>
        <h2 className={styles.title}>{isUpdate ? "Atualizamos nossos termos" : "Antes de continuar"}</h2>
        <p className={styles.text}>
          {isUpdate
            ? "Os Termos de Uso e a Política de Privacidade mudaram. Leia a nova versão e aceite para seguir usando o Santa Avalia."
            : "Para usar o Santa Avalia, leia e aceite os Termos de Uso e a Política de Privacidade."}
        </p>

        <label className={styles.agree}>
          <DefaultCheckbox checked={agreed} onChange={setAgreed} size={20} color="#e54646" ariaLabel="Aceitar os termos" />
          <span>
            Li e aceito os{" "}
            <TextLink href={terms.path} target="_blank" rel="noopener noreferrer" variant="red" size="sm">
              Termos de Uso
            </TextLink>{" "}
            e a{" "}
            <TextLink href={privacy.path} target="_blank" rel="noopener noreferrer" variant="red" size="sm">
              Política de Privacidade
            </TextLink>
            .
          </span>
        </label>

        <div className={styles.actions}>
          <Button size="md" disabled={!agreed} loading={accept.isPending} onClick={handleAccept}>
            Aceitar e continuar
          </Button>
          <Button variant="ghost" scheme="neutral" size="sm" disabled={accept.isPending} onClick={handleLogout}>
            Sair da conta
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default LegalAcceptanceController;
