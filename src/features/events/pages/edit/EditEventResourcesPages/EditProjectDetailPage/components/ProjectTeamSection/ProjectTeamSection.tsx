import React from "react";
import { LuUsers, LuPencil } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CollapsibleActionGroup from "@/shared/components/composition/action-bar/CollapsibleActionGroup";
import { ProjectGroupMember } from "@/features/projects/types/project.types";
import ProjectTeamMemberCard from "../ProjectTeamMemberCard";
import styles from "./ProjectTeamSection.module.scss";

interface ProjectTeamSectionProps {
  members?: ProjectGroupMember[];
  onEditTeam?: () => void;
}

const ProjectTeamSection: React.FC<ProjectTeamSectionProps> = ({
  members = [],
  onEditTeam,
}) => {
  return (
    <ContentSection
      title="Equipe"
      groupIcon={LuUsers}
      headerSmallContent={
        <CollapsibleActionGroup
          leading={
            <span className={styles.count}>
              {members.length} {members.length === 1 ? "membro" : "membros"}
            </span>
          }
          actions={[
            {
              value: "editTeam",
              label: "Editar equipe",
              icon: LuPencil,
              hidden: !onEditTeam,
              onClick: onEditTeam,
            },
          ]}
        />
      }
    >
      {members.length === 0 ? (
        <EmptyStateFallback size="compact" title="Sem membros cadastrados" />
      ) : (
        <div className={styles.list}>
          {members.map((member) => (
            <ProjectTeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </ContentSection>
  );
};

export default ProjectTeamSection;
