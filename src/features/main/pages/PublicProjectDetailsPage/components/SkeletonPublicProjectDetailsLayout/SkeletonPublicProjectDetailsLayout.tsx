import React from "react";
import styles from "./SkeletonPublicProjectDetailsLayout.module.scss";
import pageStyles from "../../PublicProjectDetailsPage.module.scss";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";
import SkeletonSection from "@/shared/components/feedback/skeleton/section/SkeletonSection";
import SkeletonAvatarRow from "@/shared/components/feedback/skeleton/row/SkeletonAvatarRow";

const SkeletonPublicProjectDetailsLayout: React.FC = () => {
  return (
    <div className={pageStyles.page}>
      <SkeletonBox width="140px" height="32px" radius="8px" />

      <div className={pageStyles.contentContainer}>
        <div className={pageStyles.mainColumn}>
          <div className={styles.projectImage} />

          <div className={pageStyles.titleLeft}>
            <SkeletonBox width="70%" height="32px" radius="8px" />
            <SkeletonBadge width={180} height={28} animationDelay="0.08s" />
          </div>

          <SkeletonSection titleWidth="120px">
            <SkeletonTextBlock
              lines={[{ width: "100%" }, { width: "100%" }, { width: "60%" }]}
              lineHeight="12px"
              gap="0.6rem"
            />
          </SkeletonSection>
        </div>

        <div className={pageStyles.sideColumn}>
          {[
            { title: "90px", avatarSize: 32 },
            { title: "70px", avatarSize: 40 },
          ].map(({ title, avatarSize }) => (
            <SkeletonSection key={title} titleWidth={title} showBadge badgeWidth={28}>
              {Array.from({ length: 3 }, (_, i) => (
                <SkeletonAvatarRow
                  key={i}
                  avatarSize={avatarSize}
                  lines={[
                    { width: "120px", height: "13px" },
                    { width: "80px", height: "10px" },
                  ]}
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </SkeletonSection>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkeletonPublicProjectDetailsLayout;
