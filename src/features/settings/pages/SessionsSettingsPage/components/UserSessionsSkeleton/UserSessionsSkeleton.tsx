import { FC } from "react";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import styles from "./UserSessionsSkeleton.module.scss";

// Mesma forma da lista: título da seção + container com 3 linhas.
const UserSessionsSkeleton: FC = () => (
  <div className={styles.wrapper} aria-hidden>
    <SkeletonBox width="140px" height="16px" />
    <div className={styles.card}>
      {[0, 1, 2].map((index) => (
        <div key={index} className={styles.row}>
          <SkeletonBox width="40px" height="40px" radius="8px" animationDelay={`${index * 0.08}s`} />
          <div className={styles.info}>
            <SkeletonBox width="45%" height="14px" animationDelay={`${index * 0.08}s`} />
            <SkeletonBox width="75%" height="12px" animationDelay={`${index * 0.08}s`} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default UserSessionsSkeleton;
