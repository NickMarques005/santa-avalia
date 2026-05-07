import React from "react";
import styles from "./SkeletonPublicProjectDetailsLayout.module.scss";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonCircle from "@/shared/components/feedback/skeleton/circle/SkeletonCircle";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonAvatarRow from "@/shared/components/feedback/skeleton/row/SkeletonAvatarRow";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";

const SkeletonPublicProjectDetailsLayout: React.FC = () => {
  return (
    <div className={styles.page}>
      {/* Top bar */}
      <div className={styles.topBar}>
        <SkeletonBox width="140px" height="32px" radius="8px" />
      </div>

      {/* Media container */}
      <div className={styles.mediaContainer}>
        {/* Imagem principal */}
        <div className={styles.projectImage}>
          <SkeletonBadge
            width={90}
            height={26}
            style={{ position: "absolute", top: 14, left: 14, zIndex: 2 }}
            animationDelay="0.1s"
          />
        </div>

        {/* Grid 2x2 de disciplinas */}
        <div className={styles.disciplinesWrapper}>
          {/* Header */}
          <div className={styles.discHeader}>
            <SkeletonBox
              width="72px"
              height="10px"
              radius="4px"
              style={{ background: "rgba(255,255,255,0.14)" }}
            />
            <div className={styles.discControls}>
              <SkeletonBox
                width="22px"
                height="22px"
                radius="6px"
                style={{ background: "rgba(255,255,255,0.12)" }}
              />
              <SkeletonBox
                width="24px"
                height="10px"
                radius="4px"
                style={{ background: "rgba(255,255,255,0.08)" }}
              />
              <SkeletonBox
                width="22px"
                height="22px"
                radius="6px"
                style={{ background: "rgba(255,255,255,0.12)" }}
              />
            </div>
          </div>

          {/* Grid 2×2 */}
          <div className={styles.discGrid}>
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={i}
                className={styles.discCard}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <SkeletonBox
                  width="65%"
                  height="9px"
                  radius="4px"
                  style={{
                    position: "absolute",
                    bottom: 8,
                    left: 8,
                    background: "rgba(255,255,255,0.18)",
                    animation: "none",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content container */}
      <div className={styles.contentContainer}>
        {/* Coluna principal */}
        <div className={styles.mainColumn}>
          {/* Bloco de título */}
          <div className={styles.titleBlock}>
            <div className={styles.titleLeft}>
              <SkeletonBox
                width="70%"
                height="32px"
                radius="8px"
                animationDelay="0.04s"
              />
              <SkeletonBadge width={180} height={28} animationDelay="0.08s" />
            </div>
            <SkeletonCircle size={84} animationDelay="0.06s" />
          </div>

          {/* Seção de descrição */}
          <SkeletonSection titleWidth="120px">
            <SkeletonTextBlock
              lines={[
                { width: "100%" },
                { width: "100%" },
                { width: "82%" },
                { width: "60%", height: "14px" },
                { width: "100%" },
                { width: "75%" },
              ]}
              lineHeight="12px"
              gap="0.6rem"
            />
          </SkeletonSection>

          <div className={styles.loaderContainer}>
            {/* Seção de avaliações */}
            <BaseLoader color="#bebebe" size={36} />
          </div>
        </div>

        {/* Coluna lateral — equipe */}
        <div className={styles.sideColumn}>
          <SkeletonSection titleWidth="80px" showBadge badgeWidth={60}>
            {Array.from({ length: 3 }, (_, i) => (
              <SkeletonAvatarRow
                key={i}
                avatarSize={44}
                lines={[
                  { width: "120px", height: "13px" },
                  { width: "80px", height: "10px" },
                ]}
                style={{
                  paddingBottom: i < 2 ? "0.75rem" : 0,
                  borderBottom: i < 2 ? "1px solid #f3f3f3" : "none",
                  animationDelay: `${i * 0.08}s`,
                }}
              />
            ))}
          </SkeletonSection>
        </div>
      </div>
    </div>
  );
};

export default SkeletonPublicProjectDetailsLayout;
