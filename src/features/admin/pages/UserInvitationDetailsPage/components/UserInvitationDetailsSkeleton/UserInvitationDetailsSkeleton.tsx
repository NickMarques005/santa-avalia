import React from "react";
import styles from "./UserInvitationDetailsSkeleton.module.scss";
import SkeletonCard from "@/shared/components/feedback/skeleton/card/SkeletonCard";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";

const UserInvitationDetailsSkeleton: React.FC = () => {
  return (
    <div className={styles.grid} aria-hidden>

      {/* Main column */}
      <div className={styles.mainColumn}>

        {/* Header card: avatar + nome/email + role badge + divider + tipo label + título + data */}
        <SkeletonCard padded>
          <SkeletonCard.Body gap="1rem">

            {/* Avatar + nome + email + badges de prioridade/status no canto */}
            <div className={styles.headerRow}>
              <div className={styles.avatarBlock}>
                <SkeletonBox width="48px" height="48px" radius="50px" />
                <div className={styles.nameBlock}>
                  <SkeletonBox width="140px" height="15px" radius="4px" />
                  <SkeletonBox width="200px" height="12px" radius="4px" animationDelay="0.05s" />
                </div>
              </div>
              <div className={styles.badgesBlock}>
                <SkeletonBox width="52px" height="24px" radius="20px" animationDelay="0.04s" />
                <SkeletonBox width="72px" height="24px" radius="20px" animationDelay="0.07s" />
              </div>
            </div>

            {/* Role badge (Analista) */}
            <SkeletonBox width="68px" height="24px" radius="6px" animationDelay="0.06s" />

            {/* Divider */}
            <SkeletonBox width="100%" height="1px" radius="0" animationDelay="0.08s" />

            {/* Tipo label (PERMISSÕES ADICIONAIS) */}
            <SkeletonBox width="140px" height="11px" radius="4px" animationDelay="0.09s" />

            {/* Título */}
            <SkeletonBox width="65%" height="22px" radius="6px" animationDelay="0.11s" />

            {/* Data */}
            <SkeletonBox width="220px" height="12px" radius="4px" animationDelay="0.13s" />

          </SkeletonCard.Body>
        </SkeletonCard>

        {/* Seção: Mensagem do solicitante */}
        <SkeletonCard padded>
          <SkeletonCard.Body gap="0.875rem">
            <SkeletonBox width="160px" height="11px" radius="4px" animationDelay="0.05s" />
            <SkeletonBox width="100%" height="13px" radius="4px" animationDelay="0.07s" />
            <SkeletonBox width="100%" height="13px" radius="4px" animationDelay="0.09s" />
            <SkeletonBox width="60%" height="13px" radius="4px" animationDelay="0.11s" />
          </SkeletonCard.Body>
        </SkeletonCard>

        {/* Seção: Detalhes da solicitação */}
        <SkeletonCard padded>
          <SkeletonCard.Body gap="0.875rem">
            <SkeletonBox width="180px" height="11px" radius="4px" animationDelay="0.05s" />
            <div className={styles.detailRow}>
              <SkeletonBox width="140px" height="13px" radius="4px" animationDelay="0.07s" />
              <div className={styles.tagsRow}>
                <SkeletonBox width="100px" height="26px" radius="20px" animationDelay="0.08s" />
                <SkeletonBox width="86px" height="26px" radius="20px" animationDelay="0.1s" />
                <SkeletonBox width="108px" height="26px" radius="20px" animationDelay="0.12s" />
              </div>
            </div>
          </SkeletonCard.Body>
        </SkeletonCard>

        {/* Seção: Justificativa */}
        <SkeletonCard padded>
          <SkeletonCard.Body gap="0.875rem">
            <SkeletonBox width="110px" height="11px" radius="4px" animationDelay="0.05s" />
            <SkeletonBox width="100%" height="13px" radius="4px" animationDelay="0.07s" />
            <SkeletonBox width="45%" height="13px" radius="4px" animationDelay="0.09s" />
          </SkeletonCard.Body>
        </SkeletonCard>

      </div>

      {/* Side column: card de ações com 2 botões */}
      <div className={styles.sideColumn}>
        <SkeletonCard padded>
          <SkeletonCard.Body gap="0.625rem">
            <SkeletonBox width="100%" height="42px" radius="50px" animationDelay="0.05s" />
            <SkeletonBox width="100%" height="42px" radius="50px" animationDelay="0.08s" />
          </SkeletonCard.Body>
        </SkeletonCard>
      </div>

    </div>
  );
};

export default UserInvitationDetailsSkeleton;