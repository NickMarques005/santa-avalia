import styles from "./ContactInfo.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import { LuBookOpen, LuCircleHelp } from "react-icons/lu";

const ContactInfo = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Antes de enviar</h3>
        <p className={styles.hint}>
          Talvez sua dúvida já esteja respondida em um desses recursos:
        </p>

        <ul className={styles.linkList}>
          <li>
            <ButtonLink
              href={CompleteDocumentationPaths.ROOT}
              variant="outline"
              scheme="neutral"
              size="sm"
              leftIcon={LuBookOpen}
            >
              Documentação completa
            </ButtonLink>
          </li>
          <li>
            <ButtonLink
              to={CompleteHelpPaths.FAQ}
              variant="outline"
              scheme="neutral"
              size="sm"
              leftIcon={LuCircleHelp}
            >
              Perguntas frequentes
            </ButtonLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ContactInfo;
