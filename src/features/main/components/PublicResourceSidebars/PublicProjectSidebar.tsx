import React from "react";
import { Link } from "react-router-dom";
import { LuEye } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";
import { RiFolderOpenFill } from "react-icons/ri";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { useGetPublicProject } from "@/features/projects/services/public";
import type { PublicProjectItem } from "@/features/projects/types/project.public.types";
import { projectViewPath } from "@/features/main/constants/publicProjectPaths";
import styles from "./PublicResourceSidebars.module.scss";

interface PublicProjectSidebarProps {
  project: PublicProjectItem | null;
  onClose: () => void;
}

/** Resumo do projeto: o que já veio na lista aparece na hora; equipe e disciplinas chegam do detalhe público. */
const PublicProjectSidebar: React.FC<PublicProjectSidebarProps> = ({ project, onClose }) => {
  const details = useGetPublicProject({ slug: project?.slug, enabled: !!project });
  const members = details.data?.groupMembers ?? [];
  const disciplines = details.data?.disciplines ?? [];

  return (
    <RetractableSidebar
      open={!!project}
      onClose={onClose}
      size="sm"
      title={project?.name ?? "Detalhes do projeto"}
      subtitle="Informações do projeto"
      icon={LuEye}
      footer={
        project && (
          <Link to={projectViewPath(project.slug)} className={styles.openLink}>
            Ver página do projeto
          </Link>
        )
      }
    >
      {project && (
        <div className={styles.content}>
          <div className={styles.header}>
            <AvatarWrap src={project.avatarUrl} alt={project.name} icon={RiFolderOpenFill} shape="rounded" size={88} />
            <h2 className={styles.name}>{project.name}</h2>
            {project.avgGrade != null && (
              <span className={styles.gradeChip}>
                <FaStar size={12} color="#f59e0b" />
                {project.avgGrade.toFixed(1)}
                {project.maxScore != null ? ` / ${project.maxScore}` : ""}
              </span>
            )}
          </div>

          {project.description && (
            <section className={styles.section}>
              <span className={styles.sectionLabel}>Descrição</span>
              <p className={styles.description}>{project.description}</p>
            </section>
          )}

          <section className={styles.section}>
            <span className={styles.sectionLabel}>Equipe</span>
            {details.isPending ? (
              <span className={styles.muted}>Carregando...</span>
            ) : members.length === 0 ? (
              <span className={styles.muted}>Equipe não informada.</span>
            ) : (
              <div className={styles.memberList}>
                {members.map((member) => (
                  <div key={member.id} className={styles.memberItem}>
                    <AvatarWrap src={member.avatarUrl} alt={member.name} icon={FaRegUser} shape="circle" size={28} />
                    <span>{member.name}</span>
                    {member.isLeader && <span className={styles.leaderTag}>Líder</span>}
                  </div>
                ))}
              </div>
            )}
          </section>

          {disciplines.length > 0 && (
            <section className={styles.section}>
              <span className={styles.sectionLabel}>Disciplinas</span>
              <div className={styles.chipList}>
                {disciplines.map((discipline) => (
                  <span key={discipline.id} className={styles.chip}>
                    {discipline.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </RetractableSidebar>
  );
};

export default PublicProjectSidebar;
