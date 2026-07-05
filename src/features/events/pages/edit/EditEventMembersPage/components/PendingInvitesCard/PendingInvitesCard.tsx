import React from "react";
import styles from "./PendingInvitesCard.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import { getInitials } from "@/shared/utils/string/getInitials";
import { LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

interface PendingInvite {
  id: string;
  name: string;
  avatar?: string;
  description: string;
  isExpiringSoon?: boolean;
}

const MOCK_INVITES: PendingInvite[] = [
  { id: "1", name: "Mariana Costa", description: "convite enviado há 2 dias" },
  { id: "2", name: "Pedro Lima", description: "aguardando aceite" },
  {
    id: "3",
    name: "Júlia Rocha",
    description: "expira hoje",
    isExpiringSoon: true,
  },
];

function generateColorFromName(name: string): string {
  const colors = [
    "#ef4444",
    "#f97316",
    "#3b82f6",
    "#8b5cf6",
    "#22c55e",
    "#06b6d4",
  ];
  const hash = name
    .split("")
    .reduce((acc, c) => c.charCodeAt(0) + ((acc << 5) - acc), 0);
  return colors[Math.abs(hash) % colors.length];
}

const PendingInvitesCard: React.FC = () => {
  const handleResend = (id: string) => console.log("reenviar convite", id);

  const headerRight = (
    <ButtonLink
      href="#"
      variant="ghost"
      scheme="primary"
      size="sm"
      rightIcon={LuArrowRight}
    >
      Ver todos
    </ButtonLink>
  );

  return (
    <PageSectionCard
      title="Convites pendentes"
      headerRight={headerRight}
    >
      <div className={styles.invitesList}>
        {MOCK_INVITES.map((invite) => {
          const color = generateColorFromName(invite.name);
          return (
            <div key={invite.id} className={styles.inviteItem}>
              <div
                className={styles.inviteAvatar}
                style={{ background: `${color}18`, color }}
              >
                {invite.avatar ? (
                  <img src={invite.avatar} alt={invite.name} />
                ) : (
                  <span>{getInitials(invite.name)}</span>
                )}
              </div>

              <div className={styles.inviteInfo}>
                <span className={styles.inviteName}>{invite.name}</span>
                <span
                  className={
                    invite.isExpiringSoon
                      ? styles.inviteDescDanger
                      : styles.inviteDesc
                  }
                >
                  {invite.description}
                </span>
              </div>

              <Button
                variant="outline"
                scheme={"neutral"}
                size={"xs"}
                onClick={() => handleResend(invite.id)}
              >
                Reenviar
              </Button>
            </div>
          );
        })}
      </div>

      <ButtonLink
        href="#"
        variant="outline"
        scheme="primary"
        rightIcon={LuArrowRight}
        className={styles.seeAllLink}
      >
        Ver todos os convites
      </ButtonLink>
    </PageSectionCard>
  );
};

export default PendingInvitesCard;
