import React from "react";
import styles from "./EditMembersSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import { MdPeopleAlt, MdPerson, MdSupervisorAccount } from "react-icons/md";
import { FaUserGroup } from "react-icons/fa6";

interface EditMembersSectionProps {
  // Total de memberIds no evento
  memberCount?: number;
  // Total de organizerIds — subset dos membros com papel organizador
  organizerCount?: number;
}

const EditMembersSection: React.FC<EditMembersSectionProps> = ({
  memberCount = 0,
  organizerCount = 0,
}) => {
  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Membros Vinculados"
        groupIcon={FaUserGroup}
        groupIconSize={18}
        hasDivider={false}
      >
        <div className={styles.statsRow}>
          <div className={styles.statCard}>
            <div className={styles.statIconBox}>
              <MdPerson size={22} color="currentColor" />
            </div>
            <div className={styles.statBody}>
              <span className={styles.statValue}>{memberCount}</span>
              <span className={styles.statLabel}>Membros</span>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIconBox}>
              <MdSupervisorAccount size={22} color="currentColor" />
            </div>
            <div className={styles.statBody}>
              <span className={styles.statValue}>{organizerCount}</span>
              <span className={styles.statLabel}>Organizadores</span>
            </div>
          </div>

          <div className={styles.manageBtn}>
            <Button
              leftIcon={MdPeopleAlt}
              variant="outline"
              scheme="neutral"
              size="sm"
            >
              Gerenciar membros
            </Button>
          </div>
        </div>
      </ContentSection>
    </div>
  );
};

export default EditMembersSection;
