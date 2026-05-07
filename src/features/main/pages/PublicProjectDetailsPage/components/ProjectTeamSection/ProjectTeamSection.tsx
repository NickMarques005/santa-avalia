import React from "react";
import styles from "./ProjectTeamSection.module.scss";
import MidSection from "@/shared/components/composition/section/MidSection";
import BaseList from "@/shared/components/display/list/BaseList";
import { ProjectGroupMember } from "@/shared/types/features/project/project.types";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import PublicGroupMemberCard from "@/shared/components/display/card/group-member/PublicGroupMemberCard";
import { LuUsers } from "react-icons/lu";
interface ProjectTeamSectionProps {
  members: ProjectGroupMember[];
}
const ProjectTeamSection: React.FC<ProjectTeamSectionProps> = ({ members }) => {
  return (
    <MidSection
      title="Equipe"
      rightContent={
        members.length > 0 ? (
          <span className={styles.countBadge}>
            {members.length} membro{members.length !== 1 ? "s" : ""}
          </span>
        ) : undefined
      }
    >
      <div className={styles.body}>
        <BaseList
          items={members}
          renderItem={(member) => <PublicGroupMemberCard member={member} />}
          isEmpty={members.length === 0}
          gap={8}
          emptyComponent={
            <EmptyStateFallback
              title="Nenhum membro cadastrado"
              icon={<LuUsers size={32} color="#d1d5db" />}
              showCircularBackground
            />
          }
          listClassName={styles.memberList}
        />
      </div>
    </MidSection>
  );
};
export default ProjectTeamSection;
