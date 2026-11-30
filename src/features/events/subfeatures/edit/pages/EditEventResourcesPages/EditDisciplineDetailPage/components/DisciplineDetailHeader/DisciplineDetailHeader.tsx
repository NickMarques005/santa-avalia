import React from "react";
import { LuPencilLine, LuTrash2, LuFolderOpen } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import {
  getDisciplineTypeLabel,
  getDisciplineTypeIcon,
} from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditDisciplineResourcePage/constants/disciplineBadge.config";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { EditDisciplineDetail } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import {
  DisciplineDetailActionValue,
  getDisciplineDetailActions,
} from "../../constants/disciplineDetailActions";
import styles from "./DisciplineDetailHeader.module.scss";
import { GiBookmark } from "react-icons/gi";

type DisciplineDetailDropdownValue = DisciplineDetailActionValue | "delete";

interface DisciplineDetailHeaderProps {
  discipline: EditDisciplineDetail;
  onEdit: () => void;
  onDelete: () => void;
  onSelectMoreAction: (value: DisciplineDetailActionValue) => void;
}

const DisciplineDetailHeader: React.FC<DisciplineDetailHeaderProps> = ({
  discipline,
  onEdit,
  onDelete,
  onSelectMoreAction,
}) => {
  const { isMobileLargeDown } = useResponsive();

  const baseDropdownActions = getDisciplineDetailActions(
    discipline.linkedProjects.length > 0,
  );
  const dropdownActions: ActionDropdownOption<DisciplineDetailDropdownValue>[] = [
    ...baseDropdownActions.map((action, index) =>
      index === baseDropdownActions.length - 1
        ? { ...action, hasBottomDivider: true }
        : action,
    ),
    { label: "Excluir", value: "delete" as const, icon: LuTrash2, variant: "danger" as const },
  ];

  const handleSelectAction = (value: DisciplineDetailDropdownValue) => {
    if (value === "delete") {
      onDelete();
      return;
    }
    onSelectMoreAction(value);
  };

  return (
    <div className={styles.wrap}>
      <AvatarWrap
        src={discipline.avatarUrl}
        alt={discipline.name}
        icon={GiBookmark}
        shape="rounded"
        size={92}
        fallbackIconSize={32}
        scheme="sunset"
      />

      <div className={styles.info}>
        <h1 className={styles.title}>{discipline.name}</h1>

        <div className={styles.badgesRow}>
          <EventResourceStatusBadge
            label={getDisciplineTypeLabel(discipline.isTemplate)}
            variant={discipline.isTemplate ? "success" : "neutral"}
            icon={getDisciplineTypeIcon(discipline.isTemplate)}
          />
          <EventResourceStatusBadge
            label={`${discipline.projectsCount} ${discipline.projectsCount === 1 ? "projeto" : "projetos"}`}
            variant="neutral"
            icon={LuFolderOpen}
          />
        </div>

        {(discipline.fullDescription ?? discipline.description) && (
          <p className={styles.description}>
            {discipline.fullDescription ?? discipline.description}
          </p>
        )}

        <EventPermissionGate require="canManageResources">
          <div className={styles.actionsRow}>
            <div className={styles.actionsLeft}>
              <ControlTooltipWrapper title="Editar">
                <Button
                  leftIcon={LuPencilLine}
                  variant="outline"
                  scheme="neutral"
                  iconOnly={isMobileLargeDown}
                  aria-label="Editar"
                  onClick={onEdit}
                >
                  Editar
                </Button>
              </ControlTooltipWrapper>
              <ActionDropdown<DisciplineDetailDropdownValue>
                iconOnly
                label="Mais ações"
                buttonVariant="outline"
                buttonScheme="neutral"
                dropdownVariant="light"
                showChevron={false}
                actions={dropdownActions}
                onSelect={handleSelectAction}
                dropdownMaxWidth={380}
              />
            </div>
          </div>
        </EventPermissionGate>
      </div>
    </div>
  );
};

export default DisciplineDetailHeader;
