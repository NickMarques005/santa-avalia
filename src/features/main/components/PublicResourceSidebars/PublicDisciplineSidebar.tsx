import React from "react";
import { LuEye } from "react-icons/lu";
import { MdSchool } from "react-icons/md";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import styles from "./PublicResourceSidebars.module.scss";

interface PublicDisciplineSidebarProps {
  discipline: DisciplineItem | null;
  onClose: () => void;
}

/** Só leitura: a disciplina pública já vem completa na lista (nome, descrição e avatar). */
const PublicDisciplineSidebar: React.FC<PublicDisciplineSidebarProps> = ({ discipline, onClose }) => (
  <RetractableSidebar
    open={!!discipline}
    onClose={onClose}
    size="sm"
    title={discipline?.name ?? "Detalhes da disciplina"}
    subtitle="Informações da disciplina"
    icon={LuEye}
  >
    {discipline && (
      <div className={styles.content}>
        <div className={styles.header}>
          <AvatarWrap src={discipline.avatarUrl} alt={discipline.name} icon={MdSchool} shape="rounded" size={88} />
          <h2 className={styles.name}>{discipline.name}</h2>
        </div>
        <section className={styles.section}>
          <span className={styles.sectionLabel}>Descrição</span>
          {discipline.description ? (
            <p className={styles.description}>{discipline.description}</p>
          ) : (
            <span className={styles.muted}>Esta disciplina não tem descrição.</span>
          )}
        </section>
      </div>
    )}
  </RetractableSidebar>
);

export default PublicDisciplineSidebar;
