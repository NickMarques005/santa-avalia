import React from "react";
import styles from "./ProjectTeamSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import SectionCountChip from "../SectionCountChip";
import type { PublicGroupMember } from "@/features/projects/types/project.public.types";
import PublicGroupMemberCard from "@/features/projects/components/_cards/PublicGroupMemberCard";

interface ProjectTeamSectionProps {
  members: PublicGroupMember[];
}

const ProjectTeamSection: React.FC<ProjectTeamSectionProps> = ({ members }) => (
  <PageSectionCard
    title="Equipe"
    headerRight={<SectionCountChip count={members.length} />}
  >
    <ul className={styles.list}>
      {members.map((member) => (
        <li key={member.id} className={styles.item}>
          <PublicGroupMemberCard member={member} />
        </li>
      ))}
    </ul>
  </PageSectionCard>
);
export default ProjectTeamSection;
