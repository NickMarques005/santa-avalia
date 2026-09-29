import React, { useState } from "react";
import { FaBook } from "react-icons/fa6";
import { LuSparkles, LuUnlink, LuFolderPlus } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { AcademicResponsible } from "@/features/disciplines/types/discipline.types";
import styles from "./DisciplinePillCard.module.scss";
import { FaUser } from "react-icons/fa";

export interface DisciplinePillCardProps {
  name: string;
  avatarUrl?: string;
  isTemplate?: boolean;
  academicResponsibles?: AcademicResponsible[];
  onClick?: () => void;
  // Ambas opcionais e independentes — o dropdown de ações só aparece
  // quando pelo menos uma está presente (ex: FormLinkedProjectSection
  // ainda não tem essas ações implementadas).
  onUnlink?: () => void;
  onAttachToOtherProject?: () => void;
}

const MAX_VISIBLE_RESPONSIBLES = 3;

type DisciplinePillCardActionValue = "unlink" | "attachToProject";

const DisciplinePillCard: React.FC<DisciplinePillCardProps> = ({
  name,
  avatarUrl,
  isTemplate,
  academicResponsibles = [],
  onClick,
  onUnlink,
  onAttachToOtherProject,
}) => {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const visibleResponsibles = academicResponsibles.slice(
    0,
    MAX_VISIBLE_RESPONSIBLES,
  );
  const hiddenCount = academicResponsibles.length - visibleResponsibles.length;

  const actions: ActionDropdownOption<DisciplinePillCardActionValue>[] = [];
  if (onAttachToOtherProject) {
    actions.push({
      label: "Anexar em outro projeto",
      value: "attachToProject",
      icon: LuFolderPlus,
      hasBottomDivider: !!onUnlink,
    });
  }
  if (onUnlink) {
    actions.push({
      label: "Desvincular disciplina",
      value: "unlink",
      icon: LuUnlink,
      variant: "danger",
    });
  }

  const handleSelectAction = (value: DisciplinePillCardActionValue) => {
    if (value === "unlink") onUnlink?.();
    if (value === "attachToProject") onAttachToOtherProject?.();
  };

  return (
    <HoverRevealWrapper
      className={styles.card}
      visible={actionsMenuOpen}
      reveal={
        actions.length > 0 && (
          <ActionDropdown
            iconOnly
            buttonVariant="filled"
            buttonScheme="white"
            buttonSize="xs"
            showChevron={false}
            actions={actions}
            onSelect={handleSelectAction}
            onOpenChange={setActionsMenuOpen}
            dropdownMaxWidth={250}
            ariaLabel={`Ações de ${name}`}
          />
        )
      }
    >
      <div onClick={onClick} role="button" tabIndex={0} className={styles.cardBody}>
        <div className={styles.cover}>
          {avatarUrl && (
            <div
              className={styles.coverImage}
              style={{ backgroundImage: `url(${avatarUrl})` }}
            />
          )}

          {isTemplate && (
            <div className={styles.coverTop}>
              <span className={styles.templateBadge}>
                <LuSparkles size={12} />
                Template
              </span>
            </div>
          )}

          <AvatarWrap
            src={avatarUrl}
            alt={name}
            icon={FaBook}
            shape="rounded"
            size={44}
            className={styles.avatar}
          />
        </div>

        <div className={styles.body}>
          <h2 className={styles.name}>{name}</h2>

          {visibleResponsibles.length > 0 ? (
            <div className={styles.responsibles}>
              <div className={styles.responsiblesAvatars}>
                {visibleResponsibles.map((responsible, index) => (
                  <AvatarWrap
                    key={responsible.id ?? `${responsible.name}-${index}`}
                    src={responsible.avatarUrl}
                    alt={responsible.name}
                    icon={FaUser}
                    fallbackIconSize={11}
                    size={22}
                    shape="circle"
                    className={styles.responsibleAvatar}
                    style={{ zIndex: visibleResponsibles.length - index }}
                  />
                ))}
                {hiddenCount > 0 && (
                  <span className={styles.responsibleOverflow}>
                    +{hiddenCount}
                  </span>
                )}
              </div>
              <span className={styles.responsiblesLabel}>
                {visibleResponsibles.length === 1 && hiddenCount === 0
                  ? visibleResponsibles[0].name
                  : `${academicResponsibles.length} responsáve${
                      academicResponsibles.length > 1 ? "is" : "l"
                    }`}
              </span>
            </div>
          ) : (
            <span className={styles.noResponsible}>Sem responsável</span>
          )}
        </div>
      </div>
    </HoverRevealWrapper>
  );
};

export default DisciplinePillCard;
