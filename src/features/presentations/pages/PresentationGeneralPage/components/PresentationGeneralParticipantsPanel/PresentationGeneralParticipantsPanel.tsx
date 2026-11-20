import React from "react";
import { LuUsers } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getPresentationMemberRoleDisplay } from "@/features/presentations/helpers/presentationMemberRoleDisplay";
import type { PresentationGeneralParticipantsPanelProps } from "./types";
import styles from "./PresentationGeneralParticipantsPanel.module.scss";

// Lista lateral de participantes com o papel de cada um; "Gerenciar" leva para Recursos.
const PresentationGeneralParticipantsPanel: React.FC<PresentationGeneralParticipantsPanelProps> = ({
  participants,
  creatorId,
  onManage,
}) => (
  <CustomWrapper variant="outlined">
    <ContentSection
      title="Participantes"
      description={`${participants.length} ${participants.length === 1 ? "pessoa" : "pessoas"} na apresentação`}
      groupIcon={LuUsers}
      groupIconSize={20}
      headerSmallContent={
        onManage && (
          <Button size="sm" variant="outline" scheme="neutral" radius="pill" onClick={onManage}>
            Gerenciar
          </Button>
        )
      }
    >
      <ul className={styles.list}>
        {participants.map((p) => (
          <li key={p.user.id} className={styles.person}>
            <ProfileAvatar avatarImage={p.user.avatar} size={34} />
            <span className={styles.name} title={p.user.name}>
              {p.user.name}
            </span>
            <EventResourceStatusBadge {...getPresentationMemberRoleDisplay(p, creatorId)} />
          </li>
        ))}
      </ul>
    </ContentSection>
  </CustomWrapper>
);

export default PresentationGeneralParticipantsPanel;
