import images from "@/shared/utils/ui/images/images";
import styles from "./MissionSection.module.scss";
import { TbTargetArrow } from "react-icons/tb";

const MissionSection = () => {
  return (
    <section className={styles.missionSection}>
      <div className={styles.sectionContent}>
        <div className={styles.missionGlow} aria-hidden />
        <div className={styles.missionGrid}>
          <div className={styles.missionText}>
            <div className={styles.titleContainer}>
              <h1 className={styles.sectionTitle}>Nossa Missão</h1>
              {/* Gradient via CSS mask-image — IconType não suporta gradient, aplicamos via wrapper */}
              <span
                className={styles.gradientIcon}
                style={{
                  display: "inline-flex",
                  background: "linear-gradient(135deg, #fd91a3ff 0%, #fba9e6ff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <TbTargetArrow size={30} color="currentColor" />
              </span>
            </div>
            <p className={styles.missionDescription}>
              Simplificar a gestão de eventos acadêmicos, conectando professores,
              coordenadores e alunos em uma plataforma que torna cada evento uma
              oportunidade de aprendizado e crescimento.
            </p>
            <p className={styles.missionDescription}>
              Acreditamos que eventos bem organizados são fundamentais para a
              experiência universitária. Por isso, desenvolvemos ferramentas que
              eliminam a burocracia e maximizam o impacto educacional.
            </p>
          </div>
          <div className={styles.missionVisual}>
            <div className={styles.imageContainer}>
              <div className={styles.imageInner}>
                <img
                  className={styles.eventIllustration}
                  src={images.main_images.illustration.about_page_event_illustration}
                  alt={"Ilustração de pessoas colaborando em eventos acadêmicos"}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;