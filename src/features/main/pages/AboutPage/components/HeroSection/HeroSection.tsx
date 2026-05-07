import images from "@/shared/utils/ui/images/images";
import styles from "./HeroSection.module.scss";

const HeroSection = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.backgroundContainer}>
        <img src={images.main_images.illustration.about_page_hero_background_illustration} alt="Imagem de background abstrato" className={styles.backgroundImage} aria-hidden />
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.leftContainer}>
          <div className={styles.imageWrapper}>
            <img
              src={images.main_images.illustration.main_about_hero_section_illustration}
              alt="Ilustração representativa da plataforma"
              className={styles.heroImage}
            />
          </div>
        </div>

        <div className={styles.rightContainer}>
          <h1 className={styles.heroTitle}>
            Gerenciamento de Eventos Acadêmicos
          </h1>
          <p className={styles.heroSubtitle}>
            Plataforma unificada para administrar eventos e projetos acadêmicos da Unisanta,
            com ferramentas inteligentes que facilitam a organização e a avaliação.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;