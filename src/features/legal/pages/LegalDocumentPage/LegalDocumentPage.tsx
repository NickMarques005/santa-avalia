import { FC } from "react";
import { LuCookie } from "react-icons/lu";
import DocumentationRenderer from "@/features/documentation/components/DocumentationRenderer";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import { useCookieConsentStore } from "@/app/stores/cookie-consent/cookieConsent.store";
import {
  formatLegalDate,
  LEGAL_DOCUMENTS,
  LEGAL_IS_DRAFT,
  type LegalDocumentKey,
} from "@/legal/legalDocuments.constants";
import { getLegalContent } from "../../helpers/legalContent";
import styles from "./LegalDocumentPage.module.scss";

const LegalDocumentPage: FC<{ documentKey: LegalDocumentKey }> = ({ documentKey }) => {
  const doc = LEGAL_DOCUMENTS[documentKey];
  const openPreferences = useCookieConsentStore((s) => s.openPreferences);
  const others = Object.values(LEGAL_DOCUMENTS).filter((d) => d.key !== documentKey);

  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Documentos legais</span>
          <h1 className={styles.title}>{doc.title}</h1>
          <p className={styles.meta}>
            Versão {doc.version} · em vigor desde {formatLegalDate(doc.effectiveDate)}
          </p>
          {LEGAL_IS_DRAFT && (
            <InfoMessage dismissible={false}
              variant="warning"
              compact
              title="Versão preliminar"
              description="Este texto ainda está em revisão jurídica e pode mudar. Quando isso acontecer, avisaremos e pediremos um novo aceite."
            />
          )}
        </header>

        <DocumentationRenderer content={getLegalContent(documentKey)} />

        {documentKey === "cookies" && (
          <Button variant="outline" scheme="neutral" size="md" leftIcon={LuCookie} onClick={openPreferences}>
            Preferências de cookies
          </Button>
        )}

        <nav className={styles.others} aria-label="Outros documentos">
          {others.map((other) => (
            <TextLink key={other.key} to={other.path} variant="red" size="md">
              {other.title}
            </TextLink>
          ))}
        </nav>
      </article>
    </div>
  );
};

export default LegalDocumentPage;
