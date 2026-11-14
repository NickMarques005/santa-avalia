import React from "react";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import PresentationGeneralPanel from "../PresentationGeneralPanel";
import type { PresentationGeneralParticipantsPanelProps } from "./types";
import styles from "./PresentationGeneralParticipantsPanel.module.scss";

// Lista lateral de participantes com o papel de cada um; "Gerenciar" leva para Recursos.
const PresentationGeneralParticipantsPanel: React.FC<PresentationGeneralParticipantsPanelProps> = ({
  participants,
  creatorId,
  onManage,
}) => (
  <PresentationGeneralPanel title="Participantes" action={onManage ? { label: "Gerenciar", onClick: onManage } : undefined}>
    <ul className={styles.list}>
      {participants.map((p) => {
        const isCreator = p.user.id === creatorId;
        return (
          <li key={p.user.id} className={styles.person}>
            <ProfileAvatar avatarImage={p.user.avatar} size={36} />
            <span className={styles.name} title={p.user.name}>
              {p.user.name}
            </span>
            <EventResourceStatusBadge
              label={isCreator ? "Criador" : p.canManage ? "Gerencia" : "Avaliador"}
              variant={isCreator ? "purple" : p.canManage ? "info" : "neutral"}
            />
          </li>
        );
      })}
    </ul>
  </PresentationGeneralPanel>
);

export default PresentationGeneralParticipantsPanel;
