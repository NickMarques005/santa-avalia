import React from "react";
import styles from "./CollaboratorsSection.module.scss";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { CollaboratorsSectionProps } from "./types";

const CollaboratorsSection: React.FC<CollaboratorsSectionProps> = ({
  collaborators,
  maxVisible = 6,
  avatarSize = 40,
}) => {
  if (!collaborators || collaborators.length === 0) {
    return null;
  }

  return (
    <section className={styles.sectionCollaborators}>
      <h4 className={styles.sectionTitle}>
        Colaboradores participando ({collaborators.length})
      </h4>
      <div className={styles.collaborators}>
        <AvatarGroup
          members={collaborators}
          maxVisible={maxVisible}
          size={avatarSize}
        />
      </div>
    </section>
  );
};

export default CollaboratorsSection;
