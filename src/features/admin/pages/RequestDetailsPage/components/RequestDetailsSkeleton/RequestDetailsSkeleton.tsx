import React from "react";
import styles from "./RequestDetailsSkeleton.module.scss";
import SkeletonCard from "@/shared/components/feedback/skeleton/card/SkeletonCard";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";

const RequestDetailsSkeleton: React.FC = () => {
  return (
    <div className={styles.contentGrid} aria-hidden>
      {/* Main column */}
      <div className={styles.mainColumn}>
        {/* RequestDetailsHeader */}
        <SkeletonCard padded>
          <SkeletonCard.Body gap="1rem">
            {/* titleRow: typeBadge + título + data */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <SkeletonBox
                width="110px"
                height="22px"
                radius="20px"
                animationDelay="0.02s"
              />
              <SkeletonBox
                width="58%"
                height="26px"
                radius="6px"
                animationDelay="0.04s"
              />
              <SkeletonBox
                width="210px"
                height="12px"
                radius="4px"
                animationDelay="0.06s"
              />
            </div>

            {/* requesterRow: avatar + nome/email/role + badges */}
            <div className={styles.headerRow}>
              <div className={styles.avatarBlock}>
                <SkeletonBox
                  width="44px"
                  height="44px"
                  radius="50%"
                  animationDelay="0.07s"
                />
                <div className={styles.nameBlock}>
                  <SkeletonBox
                    width="136px"
                    height="14px"
                    radius="4px"
                    animationDelay="0.08s"
                  />
                  <SkeletonBox
                    width="196px"
                    height="11px"
                    radius="4px"
                    animationDelay="0.09s"
                  />
                  <SkeletonBox
                    width="66px"
                    height="22px"
                    radius="6px"
                    animationDelay="0.1s"
                  />
                </div>
              </div>
              <div className={styles.badgesBlock}>
                <SkeletonBox
                  width="112px"
                  height="26px"
                  radius="20px"
                  animationDelay="0.1s"
                />
                <SkeletonBox
                  width="86px"
                  height="26px"
                  radius="20px"
                  animationDelay="0.12s"
                />
              </div>
            </div>
          </SkeletonCard.Body>
        </SkeletonCard>

        {/* RequestDetailsBody — body wrapper + emailCard centralizado */}
        <div className={styles.body}>
          <div className={styles.emailCard}>
            {/* emailHeader colorido (cor neutra no skeleton) */}
            <SkeletonBox
              width="100%"
              height="86px"
              radius="0"
              animationDelay="0.05s"
              style={{ borderRadius: "12px 12px 0 0", flexShrink: 0 }}
            />

            {/* emailBody: mensagem */}
            <div
              style={{
                padding: "1.375rem 1.5rem 0.75rem",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "0.625rem",
              }}
            >
              <SkeletonBox
                width="100%"
                height="13px"
                radius="4px"
                animationDelay="0.07s"
              />
              <SkeletonBox
                width="100%"
                height="13px"
                radius="4px"
                animationDelay="0.09s"
              />
              <SkeletonBox
                width="55%"
                height="13px"
                radius="4px"
                animationDelay="0.11s"
              />
            </div>

            {/* emailBodyFooter: "Enviado em HH:MM" à direita */}
            <div
              style={{
                padding: "0 1.5rem 1.25rem",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <SkeletonBox
                width="108px"
                height="11px"
                radius="4px"
                animationDelay="0.12s"
              />
            </div>

            {/* emailFooter: toggle "Detalhes da solicitação" + detailItem */}
            <div
              style={{
                borderTop: "1px solid #e5e9ed",
                padding: "0 1.5rem 1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.75rem 0 0.625rem",
                }}
              >
                <SkeletonBox
                  width="170px"
                  height="10px"
                  radius="4px"
                  animationDelay="0.1s"
                />
              </div>
              <div className={styles.detailRow}>
                <SkeletonBox
                  width="100px"
                  height="12px"
                  radius="4px"
                  animationDelay="0.11s"
                />
                <SkeletonBox
                  width="100px"
                  height="13px"
                  radius="4px"
                  animationDelay="0.12s"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side column: actionsCard */}
      <aside className={styles.sideColumn}>
        <div className={styles.actionsCard}>
          {/* Botões Aprovar / Rejeitar */}
          <SkeletonBox
            width="100%"
            height="42px"
            radius="50px"
            animationDelay="0.04s"
          />
          <SkeletonBox
            width="100%"
            height="42px"
            radius="50px"
            animationDelay="0.07s"
          />

          {/* expiresContainer */}
          <div className={styles.expiresBlock}>
            <SkeletonBox
              width="34px"
              height="34px"
              radius="50%"
              animationDelay="0.09s"
            />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.3rem",
              }}
            >
              <SkeletonBox
                width="56px"
                height="9px"
                radius="4px"
                animationDelay="0.1s"
              />
              <SkeletonBox
                width="116px"
                height="15px"
                radius="4px"
                animationDelay="0.11s"
              />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default RequestDetailsSkeleton;
