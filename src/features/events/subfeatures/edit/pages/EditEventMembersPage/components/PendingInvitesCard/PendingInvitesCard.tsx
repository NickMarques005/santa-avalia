import React from "react";
import styles from "./PendingInvitesCard.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import { getInitials } from "@/shared/utils/string/getInitials";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { LuArrowRight, LuMailCheck } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";
import { useListEventInvitations } from "@/features/events/services/useListEventInvitations.api";
import { useResendInvitation } from "@/features/events/services/useResendInvitation.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";

function generateColorFromName(name: string): string {
  const colors = [
    "#ef4444",
    "#f97316",
    "#f59e0b",
    "#84cc16",
    "#22c55e",
    "#06b6d4",
    "#3b82f6",
    "#8b5cf6",
  ];
  const hash = name
    .split("")
    .reduce((acc, c) => c.charCodeAt(0) + ((acc << 5) - acc), 0);
  return colors[Math.abs(hash) % colors.length];
}

const isExpiringSoon = (expiresAt: string): boolean => {
  const hoursLeft = (new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60);
  return hoursLeft <= 24;
};

const PendingInvitesCard: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { isClosed } = useCurrentEventPhase();
  const invitationsPath = eventId
    ? CompleteCurrentEventEditPaths.MEMBER_INVITATIONS.replace(
        ":id",
        encodeURIComponent(eventId),
      )
    : "#";
  const { success, error } = useRequestToast();

  const invitesQuery = useListEventInvitations({
    eventId,
    type: "entry_invite",
    limit: 5,
  });
  const invites = invitesQuery.data?.data ?? [];

  const resendInvitation = useResendInvitation();
  const handleResend = async (invitationId: string) => {
    if (!eventId) return;
    try {
      await resendInvitation.mutateAsync({ eventId, invitationId });
      success("Um novo e-mail de convite foi enviado", "Convite reenviado com sucesso");
    } catch (e) {
      error(e instanceof Error ? e.message : "Não foi possível reenviar o convite.");
    }
  };

  const headerRight = (
    <ButtonLink
      to={invitationsPath}
      variant="ghost"
      scheme="primary"
      size="sm"
      rightIcon={LuArrowRight}
    >
      Ver todos
    </ButtonLink>
  );

  return (
    <PageSectionCard title="Convites pendentes" headerRight={headerRight}>
      {invites.length === 0 ? (
        <EmptyStateFallback
          title="Nenhum convite pendente"
          description="Convites enviados aparecem aqui até serem aceitos ou recusados."
          icon={<LuMailCheck size={28} color="#cbd5e1" />}
          size="small"
          centered
        />
      ) : (
        <div className={styles.invitesList}>
          {invites.map((invite) => {
            const name = invite.target?.name ?? "Usuário";
            const color = generateColorFromName(name);
            const expiringSoon = isExpiringSoon(invite.expiresAt);
            return (
              <div key={invite.id} className={styles.inviteItem}>
                <div
                  className={styles.inviteAvatar}
                  style={{ background: `${color}18`, color }}
                >
                  {invite.target?.avatar ? (
                    <img src={invite.target.avatar} alt={name} />
                  ) : (
                    <span>{getInitials(name)}</span>
                  )}
                </div>

                <div className={styles.inviteInfo}>
                  <span className={styles.inviteName}>{name}</span>
                  <span
                    className={
                      expiringSoon ? styles.inviteDescDanger : styles.inviteDesc
                    }
                  >
                    {expiringSoon
                      ? "expira em breve"
                      : `convite enviado ${formatRelativeTimeFromNow(invite.createdAt)}`}
                  </span>
                </div>

                {!isClosed && (
                  <Button
                    variant="outline"
                    scheme="neutral"
                    size="xs"
                    loading={resendInvitation.isPending}
                    onClick={() => handleResend(invite.id)}
                  >
                    Reenviar
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <ButtonLink
        to={invitationsPath}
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
