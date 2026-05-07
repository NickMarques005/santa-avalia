import FeatureCard from "../FeatureCard/FeatureCard";
import styles from "./FeaturesSection.module.scss";
import { LuCalendar, LuFileText, LuFolderCog, LuUsers } from "react-icons/lu";

const FeaturesSection = () => {
  const features = [
    {
      icon: LuCalendar,
      title: "Crie Eventos",
      description:
        "Configure eventos completos com datas, locais, participantes e todos os detalhes necessários em poucos cliques.",
    },
    {
      icon: LuFolderCog,
      title: "Gerencie Projetos",
      description:
        "Organize projetos de alunos associados a cada evento, acompanhe o progresso e facilite a colaboração.",
    },
    {
      icon: LuFileText,
      title: "Avalie com Formulários",
      description:
        "Crie formulários personalizados para cada projeto e avalie o desempenho dos alunos durante os eventos.",
    },
    {
      icon: LuUsers,
      title: "Colabore em Rede",
      description:
        "Conecte-se com outras universidades e compartilhe boas práticas na organização de eventos acadêmicos.",
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className={styles.sectionContent}>
        <div className={styles.headingContainer}>
          <span className={styles.eyebrow}>
            Plataforma completa para gestão acadêmica
          </span>
          <h2 className={styles.sectionTitle}>
            <span className={styles.sectionTitleText}>Como Funciona?</span> 🤔
          </h2>
          <p className={styles.subtitle}>
            Da criação do evento à avaliação final dos projetos — tudo em um só
            lugar, pensado para simplificar o trabalho de professores e
            coordenadores da Unisanta.
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
