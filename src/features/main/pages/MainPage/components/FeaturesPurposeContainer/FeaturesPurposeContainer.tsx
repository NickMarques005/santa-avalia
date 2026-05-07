import EventPurposeWrapper from "./components/event/EventPurposeWrapper";
import FormBuilderPurposeWrapper from "./components/form-builder/FormBuilderPurposeWrapper";
import styles from "./FeaturesPurposeContainer.module.scss";
import { motion } from "framer-motion";

const FeaturesPurposeContainer = () => {
  return (
    <section className={styles.container}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true, margin: "-80px" }}
      >
        <span className={styles.eyebrow}>Plataforma Completa</span>
        <h2 className={styles.title}>
          Tudo que você precisa para{" "}
          <span className={styles.titleAccent}>avaliar com precisão</span>
        </h2>
        <p className={styles.subtitle}>
          Do cadastro de projetos à consolidação de notas — gerencie eventos
          acadêmicos e crie formulários de avaliação inteligentes em um só
          lugar.
        </p>
      </motion.div>

      <div className={styles.sectionsWrapper}>
        <EventPurposeWrapper />
        <div className={styles.sectionDivider} />
        <FormBuilderPurposeWrapper />
      </div>
    </section>
  );
};

export default FeaturesPurposeContainer;
