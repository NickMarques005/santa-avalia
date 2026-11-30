import React from "react";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import styles from "./AdminDashboardSkeleton.module.scss";

const Block: React.FC<{ height: number; delay: number }> = ({ height, delay }) => (
  <SkeletonBox height={height} radius="16px" animationDelay={`${delay * 0.05}s`} />
);

// Espelha o layout real do painel (stats → usuários/atividade → relatórios/sistema) para não haver salto ao montar.
const AdminDashboardSkeleton: React.FC = () => (
  <>
    <div className={styles.stats}>
      {Array.from({ length: 4 }, (_, i) => (
        <Block key={i} height={150} delay={i} />
      ))}
    </div>

    <div className={`${styles.row} ${styles.usersRow}`}>
      <div className={styles.col}>
        <Block height={440} delay={1} />
        <Block height={320} delay={2} />
      </div>
      <div className={styles.col}>
        <Block height={360} delay={1} />
        <div className={styles.miniRow}>
          <Block height={200} delay={2} />
          <Block height={200} delay={3} />
        </div>
        <Block height={180} delay={4} />
      </div>
    </div>

    <div className={`${styles.row} ${styles.insightsRow}`}>
      <div className={styles.col}>
        <Block height={200} delay={1} />
        <Block height={380} delay={2} />
      </div>
      <div className={styles.col}>
        <Block height={360} delay={1} />
        <Block height={220} delay={2} />
      </div>
    </div>
  </>
);

export default AdminDashboardSkeleton;
