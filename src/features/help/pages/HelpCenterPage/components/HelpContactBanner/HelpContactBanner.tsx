import { LuExternalLink, LuMessageSquare } from "react-icons/lu";
import styles from "./HelpContactBanner.module.scss";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteDocumentationPaths } from "@/shared/constants/paths/main/documentationPaths";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";

const HelpContactBanner = () => {
  return (
    <section className={styles.banner}>
      <div className={styles.left}>
        <div className={styles.iconWrapper}>
          <LuMessageSquare size={24} />
        </div>
        <div>
          <h3 className={styles.title}>Ainda com dúvidas?</h3>
          <p className={styles.desc}>
            Não encontrou o que procurava? Nossa equipe está pronta para ajudar
            você.
          </p>
        </div>
      </div>

      <div className={styles.actions}>
        <ButtonLink
          to={CompleteDocumentationPaths.ROOT}
          variant="outline"
          scheme={"neutral"}
          size="sm"
          leftIcon={LuExternalLink}
        >
          Ver documentação
        </ButtonLink>
        <ButtonLink
          to={CompleteHelpPaths.CONTACT}
          variant="filled"
          scheme={"primary"}
          size="sm"
          leftIcon={LuMessageSquare}
        >
          Entre em contato
        </ButtonLink>
      </div>
    </section>
  );
};

export default HelpContactBanner;
