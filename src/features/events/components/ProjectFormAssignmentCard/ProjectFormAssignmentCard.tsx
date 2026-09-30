import React, { useState } from "react";
import {
  LuEye,
  LuExternalLink,
  LuFileText,
  LuFolderOpen,
  LuPencilLine,
  LuTrash2,
} from "react-icons/lu";
import { FaRegFolderOpen } from "react-icons/fa6";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseCard from "@/shared/components/display/card/_base/BaseCard";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { ProjectFormAssignmentView } from "@/features/events/types/edit/project/edit-project.types";
import styles from "./ProjectFormAssignmentCard.module.scss";

type CardActionValue = "view" | "view-project" | "view-form" | "open-builder" | "remove";

interface ProjectFormAssignmentCardProps {
  view: ProjectFormAssignmentView;
  onOpen: (formId: string) => void;
  onEdit: () => void;
  onRemove: () => void;
  onViewDetails: () => void;
  actionsDisabled?: boolean;
  // Só informados na listagem event-wide (EditProjectFormLinksPage — página
  // /vinculos), onde o card não está mais dentro do escopo de 1 projeto só
  // (ProjectFormsSection) e precisa deixar claro de qual projeto é cada
  // vínculo.
  projectName?: string;
  projectAvatarUrl?: string;
  // Idem: só informado na listagem event-wide — dentro de ProjectFormsSection
  // o card já está no escopo do próprio projeto, então "Ver Projeto" não
  // faz sentido e a ação some do dropdown.
  onViewProject?: () => void;
}

const ProjectFormAssignmentCard: React.FC<ProjectFormAssignmentCardProps> = ({
  view,
  onOpen,
  onEdit,
  onRemove,
  onViewDetails,
  actionsDisabled = false,
  projectName,
  projectAvatarUrl,
  onViewProject,
}) => {
  const badge = getFormStatusBadge(view.formStatus);
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);
  const { currentEvent } = useCurrentEditEvent();
  const { canManageResources } = useEventManagementPermissions(currentEvent?.event);
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();

  const actions: ActionDropdownOption<CardActionValue>[] = [
    { value: "view", label: "Ver vinculação", icon: LuEye },
    ...(onViewProject
      ? [
          {
            value: "view-project" as CardActionValue,
            label: "Ver Projeto",
            icon: LuFolderOpen,
          },
        ]
      : []),
    {
      value: "view-form",
      label: "Ver Formulário",
      icon: LuFileText,
      hasBottomDivider: !canManageResources,
    },
    ...(canManageResources
      ? [
          {
            value: "open-builder" as CardActionValue,
            label: "Abrir no Construtor",
            icon: LuExternalLink,
            hasBottomDivider: true,
          },
        ]
      : []),
    {
      value: "remove",
      label: "Remover vinculação",
      icon: LuTrash2,
      variant: "danger",
      disabled: actionsDisabled,
    },
  ];

  const handleSelectAction = (value: CardActionValue) => {
    if (value === "view") onViewDetails();
    if (value === "view-project") onViewProject?.();
    if (value === "view-form") onOpen(view.formId);
    if (value === "open-builder") navigateToBuildFormRoot(view.formId);
    if (value === "remove") onRemove();
  };

  return (
    <HoverRevealWrapper
      className={styles.card}
      visible={actionsMenuOpen}
      reveal={
        <ActionDropdown<CardActionValue>
          iconOnly
          buttonVariant="filled"
          buttonScheme="white"
          buttonSize="xs"
          showChevron={false}
          actions={actions}
          onSelect={handleSelectAction}
          onOpenChange={setActionsMenuOpen}
          ariaLabel={`Ações de ${view.formTitle}`}
        />
      }
    >
      {/* BaseCard renderiza um botão-overlay sobre o card inteiro (capa, info e
          espaços vazios) que abre o formulário. O dropdown (HoverRevealWrapper,
          z-index 2) e o rodapé (.cardFooter) ficam acima dele, então continuam
          clicáveis sem disparar a navegação. */}
      <BaseCard
        as="button"
        ariaLabel={`Abrir formulário ${view.formTitle}`}
        onClick={() => onOpen(view.formId)}
        className={styles.clickable}
        bodyClassName={styles.clickableBody}
      >
        <div className={styles.coverWrap}>
          {view.formSnapshotUrl ? (
            <img src={view.formSnapshotUrl} alt="" className={styles.snapshot} />
          ) : (
            <div className={styles.snapshotFallback}>
              <LuFileText size={20} />
            </div>
          )}
        </div>
        <div className={styles.cardMain}>
          <div className={styles.infoWrapper}>
            {projectName && (
              <div className={styles.projectHeader}>
                <AvatarWrap
                  src={projectAvatarUrl}
                  alt={projectName}
                  icon={FaRegFolderOpen}
                  shape="rounded"
                  size={20}
                  fallbackIconSize={11}
                />
                <span className={styles.projectHeaderName}>{projectName}</span>
              </div>
            )}
            <h2 className={styles.title}>{view.formTitle}</h2>
            <div className={styles.badgesRow}>
              <EventResourceStatusBadge
                label={badge.label}
                variant={badge.variant}
                icon={badge.icon}
              />
              <span className={styles.metaItem}>
                {view.relativeWeight != null
                  ? `Peso ${view.relativeWeight}`
                  : "Sem peso definido"}
              </span>
              <span className={styles.metaItem}>
                {view.accessMode === "open" ? "Acesso aberto" : "Acesso restrito"}
              </span>
              {view.gradedEvaluatorsCount > 0 && (
                <AvatarGroup
                  members={view.gradedEvaluators.map((evaluator) => ({
                    id: evaluator.userId,
                    name: evaluator.name,
                    avatar: evaluator.avatarUrl,
                  }))}
                  count={view.gradedEvaluatorsCount}
                  maxVisible={3}
                  size={20}
                  hasLabel={false}
                />
              )}
            </div>
          </div>

          <div className={styles.cardFooter}>
            <Button
              variant="ghost"
              scheme="neutral"
              size="sm"
              leftIcon={LuPencilLine}
              onClick={onEdit}
              disabled={actionsDisabled}
              width="100%"
            >
              Editar Vinculação
            </Button>
          </div>
        </div>
      </BaseCard>
    </HoverRevealWrapper>
  );
};

export default ProjectFormAssignmentCard;
