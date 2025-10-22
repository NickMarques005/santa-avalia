import { FC } from "react";
import styles from "./SkeletonSection.module.scss";
import SkeletonBox from "../../box/SkeletonBox";
import SkeletonStack from "../../stack/SkeletonStack";

const SkeletonSection: FC = () => {
  return (
    <div className={styles.container}>
      <SkeletonBox height="60px" width="30%" />
      <SkeletonBox height="40px" width="60%" style={{ marginBottom: "1.5rem" }} />
      <SkeletonStack lines={4} height="50px" gap="0.75rem" />
    </div>
  );
};

export default SkeletonSection;
