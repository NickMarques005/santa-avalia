import { FC, useState } from "react";
import { LuScrollText } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import styles from "./LegalAcceptanceController.module.scss";

const { terms, privacy } = LEGAL_DOCUMENTS;

interface LegalAcceptancePanelProps {
  /** Já aceitou uma versão anterior: o texto fala em "atualizamos". */
  isUpdate: boolean;
  isPending?: boolean;
  onAccept: () => void;
  onLogout: () => void;
}

/** Painel do aceite dos Termos/Privacidade — só a parte visual; quem decide quando abrir é o controller. */
const LegalAcceptancePanel: FC<LegalAcceptancePanelProps> = ({ isUpdate, isPending = false, onAccept, onLogout }) => {
  const [agreed, setAgreed] = useState(false);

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
          <Button size="md" disabled={!agreed} loading={isPending} onClick={onAccept}>
            Aceitar e continuar
          </Button>
          <Button variant="ghost" scheme="neutral" size="sm" disabled={isPending} onClick={onLogout}>
            Sair da conta
          </Button>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default LegalAcceptancePanel;
