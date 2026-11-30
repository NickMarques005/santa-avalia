import React from "react";
import SkeletonContainer from "@/shared/components/feedback/skeleton/container/BaseSkeletonContainer";
import styles from "../../CurrentEventEditHeader.module.scss";

const CurrentEventEditHeaderSkeleton = () => {
  const metaItems = [
    { key: "local", width: 100 },
    { key: "periodo", width: 120 },
    { key: "horarios", width: 110 },
  ];

  // mesmo clamp / aspect-ratio do .imageContainer real
  const imageWrapperStyle: React.CSSProperties = {
    width: "clamp(160px, 28%, 300px)",
    aspectRatio: "4 / 2.6",
    display: "block",
    overflow: "hidden",
  };

  return (
    <div className={styles.media} aria-hidden>
      {/* imagem skeleton: o wrapper do skeleton agora tem o mesmo width + aspectRatio do imageContainer */}
      <SkeletonContainer
        loading
        variant="shimmer"
        opacity={0.4}
        borderRadius="18px"
        display="block"
        style={imageWrapperStyle}
      />

      {/* info skeleton (título, subtítulo, meta) */}
      <div className={styles.info}>
        <SkeletonContainer
          loading
          variant="shimmer"
          opacity={0.3}
          borderRadius="6px"
          display="block"
          style={{ width: "70%", height: "2.4rem" }}
        >
          <div style={{ height: "100%" }} />
        </SkeletonContainer>

        <SkeletonContainer
          loading
          variant="shimmer"
          opacity={0.28}
          borderRadius="6px"
          display="block"
          style={{ marginTop: 8, width: "60%", height: "1.6rem" }}
        >
          <div style={{ height: "100%" }} />
        </SkeletonContainer>

        <div className={styles.metaRow}>
          {metaItems.map((m) => (
            <div key={m.key} className={styles.metaItem}>
              <SkeletonContainer
                loading
                variant="shimmer"
                opacity={0.25}
                borderRadius="4px"
                display="block"
                style={{ marginBottom: 6, width: `${m.width}px`, height: 12 }}
              >
                <div style={{ height: 12 }} />
              </SkeletonContainer>

              <SkeletonContainer
                loading
                variant="shimmer"
                opacity={0.25}
                borderRadius="4px"
                display="inline-block"
                style={{ width: `${m.width + 20}px`, height: 16 }}
              >
                <div style={{ height: 16 }} />
              </SkeletonContainer>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrentEventEditHeaderSkeleton;
