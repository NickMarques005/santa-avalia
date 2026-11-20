import { FC } from "react";
import { LuCookie, LuFileText, LuShieldCheck, LuTrash2 } from "react-icons/lu";
import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SettingsSectionContainer from "@/features/settings/components/SettingsSectionContainer/SettingsSectionContainer";
import SettingsSectionHeader from "@/features/settings/components/SettingsSectionContainer/components/SettingsSectionHeader";
import SettingsLinkRow from "@/features/settings/components/SettingsLinkRow";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useCookieConsentStore } from "@/app/stores/cookie-consent/cookieConsent.store";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { formatLegalDate, LEGAL_DOCUMENTS, LEGAL_PLACEHOLDERS } from "@/legal/legalDocuments.constants";
import styles from "./LegalSettingsPage.module.scss";

const { terms, privacy, cookies } = LEGAL_DOCUMENTS;

const describe = (doc: { version: string; effectiveDate: string }, text: string) =>
  `${text} Versão ${doc.version}, em vigor desde ${formatLegalDate(doc.effectiveDate)}.`;

const formatAcceptedAt = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })
    : null;

const LegalSettingsPage: FC = () => {
  const { user } = useUser();
  const openPreferences = useCookieConsentStore((s) => s.openPreferences);

  const legal = user?.legal;
  const acceptedAt = formatAcceptedAt(legal?.acceptedAt);
  const isUpToDate = legal?.termsVersion === terms.version && legal?.privacyVersion === privacy.version;

  return (
    <SettingsMainContainer
      title="Termos & Privacidade"
      description="Veja os documentos que regem o uso da plataforma, seu aceite e como cuidamos dos seus dados."
    >
      <SettingsSectionContainer>
        <SettingsSectionHeader title="Documentos" description="Textos públicos, acessíveis mesmo sem login." />
        <div className={styles.list}>
          <SettingsLinkRow
            icon={LuFileText}
            title={terms.title}
            description={describe(terms, "Regras de uso da plataforma.")}
            to={terms.path}
            actionLabel="Ler"
          />
          <SettingsLinkRow
            icon={LuShieldCheck}
            title={privacy.title}
            description={describe(privacy, "Quais dados tratamos, para quê e por quanto tempo.")}
            to={privacy.path}
            actionLabel="Ler"
          />
          <SettingsLinkRow
            icon={LuCookie}
            title={cookies.title}
            description={describe(cookies, "O que guardamos no seu navegador.")}
            to={cookies.path}
            actionLabel="Ler"
          />
        </div>
      </SettingsSectionContainer>

      <SettingsSectionContainer>
        <SettingsSectionHeader title="Seu aceite" description="Versões que você aceitou e quando." />
        {legal?.acceptedAt ? (
          <dl className={styles.summary}>
            <div>
              <dt>{terms.title}</dt>
              <dd>Versão {legal.termsVersion}</dd>
            </div>
            <div>
              <dt>{privacy.title}</dt>
              <dd>Versão {legal.privacyVersion}</dd>
            </div>
            <div>
              <dt>Aceito em</dt>
              <dd>{acceptedAt}</dd>
            </div>
          </dl>
        ) : (
          <InfoMessage dismissible={false} variant="warning" compact description="Nenhum aceite registrado ainda para esta conta." />
        )}
        {legal?.acceptedAt && !isUpToDate && (
          <InfoMessage dismissible={false}
            variant="warning"
            compact
            description="Há uma versão mais recente dos documentos. Você será convidado a aceitá-la."
          />
        )}
      </SettingsSectionContainer>

      <SettingsSectionContainer>
        <SettingsSectionHeader
          title="Cookies"
          description="Usamos somente cookies estritamente necessários. Veja o que são e para que servem."
        />
        <div className={styles.actions}>
          <Button variant="outline" scheme="neutral" size="md" leftIcon={LuCookie} onClick={openPreferences}>
            Gerenciar cookies
          </Button>
        </div>
      </SettingsSectionContainer>

      <SettingsSectionContainer>
        <SettingsSectionHeader
          title="Seus dados"
          description="Você pode pedir cópia, correção ou eliminação dos seus dados a qualquer momento."
        />
        <div className={styles.list}>
          <SettingsLinkRow
            icon={LuTrash2}
            title="Excluir minha conta"
            description="A conta fica reservada por 30 dias; depois, seus dados pessoais são anonimizados."
            to={CompleteSettingsPaths.ACCOUNT_MANAGEMENT}
            actionLabel="Ir para Conta"
          />
        </div>
        <p className={styles.contact}>
          Para pedir uma cópia dos seus dados ou tirar dúvidas de privacidade, fale conosco:{" "}
          <TextLink href={`mailto:${LEGAL_PLACEHOLDERS.contactEmail}`} variant="red" size="sm">
            {LEGAL_PLACEHOLDERS.contactEmail}
          </TextLink>{" "}
          ou pelo{" "}
          <TextLink to={`${CompleteHelpPaths.CONTACT}?categoria=privacidade`} variant="red" size="sm">
            formulário de contato
          </TextLink>
          .
        </p>
      </SettingsSectionContainer>
    </SettingsMainContainer>
  );
};

export default LegalSettingsPage;
