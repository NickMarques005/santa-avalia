import { FC, useId } from "react";
import { LuCookie } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import { useCookieConsentStore } from "@/app/stores/cookie-consent/cookieConsent.store";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import styles from "./CookieNotice.module.scss";

const COOKIES = LEGAL_DOCUMENTS.cookies;

/** Aviso informativo de cookies (todos são necessários) + diálogo de preferências, abrível de qualquer lugar. */
const CookieNotice: FC = () => {
  const titleId = useId();
  const acknowledgedVersion = useCookieConsentStore((s) => s.acknowledgedVersion);
  const isPreferencesOpen = useCookieConsentStore((s) => s.isPreferencesOpen);
  const acknowledge = useCookieConsentStore((s) => s.acknowledge);
  const openPreferences = useCookieConsentStore((s) => s.openPreferences);
  const closePreferences = useCookieConsentStore((s) => s.closePreferences);

  const showBanner = acknowledgedVersion !== COOKIES.version;
  const handleAcknowledge = () => acknowledge(COOKIES.version);

  return (
    <>
      {showBanner && (
        <aside className={styles.banner} role="region" aria-label="Aviso de cookies">
          <span className={styles.icon} aria-hidden>
            <LuCookie size={20} />
          </span>
          <p className={styles.text}>
            Usamos apenas cookies essenciais para login e funcionamento — sem publicidade nem rastreamento.{" "}
            <TextLink to={COOKIES.path} variant="red" size="sm">
              Saiba mais
            </TextLink>
          </p>
          <div className={styles.actions}>
            <Button variant="ghost" scheme="neutral" size="sm" onClick={openPreferences}>
              Detalhes
            </Button>
            <Button variant="filled" size="sm" onClick={handleAcknowledge}>
              Entendi
            </Button>
          </div>
        </aside>
      )}

      <BaseFloatingPanel isOpen={isPreferencesOpen} onClose={closePreferences} size="sm" ariaLabelledBy={titleId}>
        <FloatingPanelHeader title="Preferências de cookies" titleId={titleId} onClose={closePreferences} />
        <FloatingPanelContent>
          <div className={styles.dialogBody}>
            <section className={styles.category}>
              <div className={styles.categoryHead}>
                <strong>Estritamente necessários</strong>
                <span className={styles.always}>Sempre ativos</span>
              </div>
              <p>
                Mantêm você conectado, protegem a sessão e lembram preferências da interface (filtros, opções de
                impressão). Sem eles o site não funciona, por isso não podem ser desativados.
              </p>
            </section>
            <section className={styles.category}>
              <div className={styles.categoryHead}>
                <strong>Análise e publicidade</strong>
                <span className={styles.never}>Não utilizados</span>
              </div>
              <p>Não usamos cookies de análise de audiência, publicidade ou rastreamento entre sites.</p>
            </section>
            <span onClick={closePreferences}>
              <TextLink to={COOKIES.path} variant="red" size="md">
                Ver a lista completa de cookies
              </TextLink>
            </span>
          </div>
        </FloatingPanelContent>
        <FloatingPanelFooter>
          <Button variant="filled" size="md" onClick={handleAcknowledge}>
            Entendi
          </Button>
        </FloatingPanelFooter>
      </BaseFloatingPanel>
    </>
  );
};

export default CookieNotice;
