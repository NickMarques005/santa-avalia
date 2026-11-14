import React from "react";
import { LuTrash2, LuUserPlus } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import AddPresentationMembersFloatingPanel from "../AddPresentationMembersFloatingPanel";
import { usePresentationMemberActions } from "./hooks/usePresentationMemberActions";
import type { PresentationResourceMemberSectionProps } from "./types";
import styles from "./PresentationResourceMemberSection.module.scss";

// Membros da apresentação. Adicionar abre o painel de busca; remover só no rascunho.
const PresentationResourceMemberSection: React.FC<PresentationResourceMemberSectionProps> = ({
  presentation,
  canEdit,
  isDraft,
  id,
  className,
}) => {
  const participants = presentation.participants ?? [];
  const actions = usePresentationMemberActions(presentation.id);

  return (
    <CustomWrapper id={id} fullHeight={false} className={className}>
      <ContentSection
        title="Membros"
        description="Quem participa da apresentação. Gerentes e administradores adicionados também podem gerenciá-la."
        headerSmallContent={
          canEdit ? (
            <Button size="sm" variant="outline" scheme="neutral" leftIcon={LuUserPlus} onClick={actions.openAddPanel}>
              Adicionar membros
            </Button>
          ) : undefined
        }
      >
        <ul className={styles.list}>
          {participants.map((participant) => {
            const isCreator = participant.user.id === presentation.creatorId;
            return (
              <li key={participant.user.id} className={styles.member}>
                <ProfileAvatar avatarImage={participant.user.avatar} size={36} />
                <span className={styles.info}>
                  <span className={styles.name}>{participant.user.name}</span>
                  <span className={styles.role}>{participant.user.role}</span>
                </span>
                {isCreator ? (
                  <EventResourceStatusBadge label="Criador" variant="purple" />
                ) : participant.canManage ? (
                  <EventResourceStatusBadge label="Gerencia" variant="info" />
                ) : null}
                {canEdit && isDraft && !isCreator && (
                  <Button
                    size="sm"
                    variant="ghost"
                    scheme="neutral"
                    leftIcon={LuTrash2}
                    disabled={actions.isRemoving}
                    onClick={() => actions.removeMember(participant.user.id)}
                  >
                    Remover
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        {canEdit && !isDraft && (
          <p className={styles.note}>Depois de iniciar, membros podem ser adicionados, mas não removidos.</p>
        )}
      </ContentSection>

      <AddPresentationMembersFloatingPanel
        presentationId={presentation.id}
        participantIds={participants.map((p) => p.user.id)}
        isOpen={actions.isAddPanelOpen}
        onClose={actions.closeAddPanel}
      />
    </CustomWrapper>
  );
};

export default PresentationResourceMemberSection;
