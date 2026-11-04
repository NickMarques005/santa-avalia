import { Link } from "react-router-dom";
import { useCookieConsentStore } from "@/app/stores/cookie-consent/cookieConsent.store";
import { LEGAL_DOCUMENTS } from "@/legal/legalDocuments.constants";
import styles from "./FooterBottomSection.module.scss";
import { useFooterBottomSection } from "./hooks/useFooterBottomSection";

const FooterBottomSection: React.FC = () => {
  const { year } = useFooterBottomSection();
  const openCookiePreferences = useCookieConsentStore((s) => s.openPreferences);

  return (
    <div className={styles.bottomSection}>
      <p>© {year} Santa Avalia. Todos os direitos reservados.</p>
      <p>
        <Link to={LEGAL_DOCUMENTS.cookies.path}>Política de Cookies</Link> |{" "}
        <Link to={LEGAL_DOCUMENTS.privacy.path}>Política de Privacidade</Link> |{" "}
        <Link to={LEGAL_DOCUMENTS.terms.path}>Termos de Uso</Link> |{" "}
        <button type="button" onClick={openCookiePreferences}>
          Preferências de cookies
        </button>
      </p>
    </div>
  );
};

export default FooterBottomSection;
