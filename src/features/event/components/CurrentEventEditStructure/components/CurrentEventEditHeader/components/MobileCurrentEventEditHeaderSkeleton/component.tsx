import React from "react";
import { motion } from "framer-motion";
import SkeletonContainer from "@/shared/components/skeleton/container/BaseSkeletonContainer";
import styles from "./MobileCurrentEventEditHeaderSkeleton.module.scss";
import { MobileCurrentEventEditHeaderSkeletonProps } from "./types";
import {
  MOBILE_HEADER_COLLAPSED_IMAGE_SIZE,
  MOBILE_HEADER_EXPANDED_IMAGE_SIZE,
} from "../../hooks/useMobileCurrentEventHeaderAnimation";

/**
 * Skeleton para header mobile.
 * - anima apenas a largura (px) do contêiner de imagem
 * - a altura é determinada pelo CSS via aspect-ratio: 4 / 2.6
 */

const MobileCurrentEventEditHeaderSkeleton: React.FC<
  MobileCurrentEventEditHeaderSkeletonProps
> = ({ expanded = false }) => {
  const imageSize = expanded
    ? MOBILE_HEADER_EXPANDED_IMAGE_SIZE
    : MOBILE_HEADER_COLLAPSED_IMAGE_SIZE;

  return (
    <div className={styles.skeletonWrapper} aria-hidden>
      {/* Image Skeleton: animamos apenas a largura; altura pela aspect-ratio */}
      <motion.div
        className={styles.skeletonImageContainer}
        animate={{
          width: `${imageSize}px`,
        }}
        initial={{ width: `${MOBILE_HEADER_COLLAPSED_IMAGE_SIZE}px` }}
        transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
        style={{ maxWidth: "100%" }}
      >
        <SkeletonContainer
          loading
          variant="shimmer"
          opacity={0.35}
          borderRadius="16px"
          display="block"
          style={{ width: "100%", height: "100%" }}
        >
          <div style={{ height: "100%", width: "100%" }} />
        </SkeletonContainer>
      </motion.div>

      {/* Title Skeleton (aparece apenas quando expanded) */}
      {expanded && (
        <motion.div
          className={styles.skeletonTitleContainer}
          initial={{ opacity: 0, scale: 0.98, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 6 }}
          transition={{ duration: 0.22 }}
        >
          <SkeletonContainer
            loading
            variant="shimmer"
            opacity={0.4}
            borderRadius="8px"
            display="block"
            style={{ width: "80%", height: "1.4rem", marginBottom: "0.5rem" }}
          >
            <div style={{ height: "100%" }} />
          </SkeletonContainer>

          <SkeletonContainer
            loading
            variant="shimmer"
            opacity={0.35}
            borderRadius="6px"
            display="block"
            style={{ width: "60%", height: "1.1rem" }}
          >
            <div style={{ height: "100%" }} />
          </SkeletonContainer>
        </motion.div>
      )}
    </div>
  );
};

export default MobileCurrentEventEditHeaderSkeleton;
