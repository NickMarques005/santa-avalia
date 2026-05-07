import styles from "./HelpContactPage.module.scss";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import { CompleteHelpPaths } from "@/shared/constants/paths/main/helpPaths";
import { useContactForm } from "./hooks/useContactForm";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import { LuArrowLeft } from "react-icons/lu";

const HelpContactPage = () => {
  const { methods, submitted, isSubmitting, errors, onSubmit, resetForm } =
    useContactForm();
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <TextLink
          to={CompleteHelpPaths.ROOT}
          variant={"muted"}
          underline={"hover"}
          size={"md"}
          iconLeft={<LuArrowLeft color="currentColor" />}
          className={styles.backLink}
        >
          Central de Ajuda
        </TextLink>

        <div className={styles.pageHeader}>
          <span className={styles.eyebrow}>Suporte</span>
          <h1 className={styles.title}>Entre em contato</h1>
          <p className={styles.subtitle}>
            Descreva sua dúvida ou problema e nossa equipe retornará em breve.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={styles.formCol}>
            <ContactForm
              methods={methods}
              submitted={submitted}
              isSubmitting={isSubmitting}
              errors={errors}
              onSubmit={onSubmit}
              onReset={resetForm}
            />
          </div>
          <aside className={styles.infoCol}>
            <ContactInfo />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default HelpContactPage;
