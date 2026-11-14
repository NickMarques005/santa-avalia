import React from "react";
import styles from "./OpenAssignmentsSection.module.scss";
import OpenAssignmentEvaluationListItem from "./components/OpenAssignmentEvaluationListItem";
import { useGetOpenAssignments } from "@/features/evaluations/services/useGetOpenAssignments.api";

interface OpenAssignmentsSectionProps {
  eventId: string;
}

// Vínculos "abertos": qualquer avaliador do evento pode criar a própria avaliação escolhendo o formulário do projeto.
// Não renderiza nada quando não há o que avaliar (sem canGrade, evento fora de andamento, sem vínculo aberto).
const OpenAssignmentsSection: React.FC<OpenAssignmentsSectionProps> = ({ eventId }) => {
  const { projects } = useGetOpenAssignments(eventId);

  if (projects.length === 0) return null;

  return (
    <section className={styles.section} aria-label="Disponíveis para avaliar">
      <div className={styles.header}>
        <h2 className={styles.title}>Disponíveis para avaliar</h2>
        <p className={styles.subtitle}>
          Projetos abertos a qualquer avaliador do evento — escolha o formulário e comece quando quiser.
        </p>
      </div>

      {projects.map((project) => (
        <OpenAssignmentEvaluationListItem key={project.projectId} eventId={eventId} project={project} />
      ))}
    </section>
  );
};

export default OpenAssignmentsSection;
