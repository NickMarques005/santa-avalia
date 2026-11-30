import React from "react";
import styles from "./SkeletonFeaturedSlider.module.scss";
import { SkeletonBox, SkeletonCircle } from "@/shared/components/feedback/skeleton";

const SkeletonFeaturedSlider: React.FC = () => (
  <div className={styles.wrapper}>
    <div className={styles.sliderViewport}>
      <div className={styles.arrowPrev}>
        <SkeletonCircle size={36} />
      </div>

      <div className={styles.track}>
        {/* Card ativo */}
        <div className={styles.cardActive}>
          <div className={styles.topRow}>
            <div className={styles.badges}>
              <SkeletonBox
                width={88}
                height={22}
                radius={999}
                animationDelay="0.05s"
              />
              <SkeletonBox
                width={112}
                height={22}
                radius={999}
                animationDelay="0.1s"
              />
            </div>
            <SkeletonBox
              width={46}
              height={56}
              radius={8}
              animationDelay="0.08s"
            />
          </div>
          <div className={styles.content}>
            <SkeletonBox
              height={26}
              width="72%"
              radius={6}
              animationDelay="0.12s"
            />
            <SkeletonBox
              height={13}
              width="50%"
              radius={4}
              animationDelay="0.16s"
            />
            <SkeletonBox
              height={12}
              width="36%"
              radius={4}
              animationDelay="0.2s"
            />
            <div className={styles.statsRow}>
              <SkeletonBox
                width={78}
                height={13}
                radius={4}
                animationDelay="0.22s"
              />
              <SkeletonBox
                width={68}
                height={13}
                radius={4}
                animationDelay="0.26s"
              />
            </div>
            <div className={styles.actionsRow}>
              <SkeletonBox
                width={130}
                height={32}
                radius={999}
                animationDelay="0.3s"
              />
              <SkeletonBox
                width={100}
                height={32}
                radius={999}
                animationDelay="0.34s"
              />
            </div>
          </div>
        </div>

        {/* Next 1 */}
        <div className={styles.cardNext1}>
          <div className={styles.miniTopRow}>
            <SkeletonBox
              width={68}
              height={20}
              radius={999}
              animationDelay="0.1s"
            />
            <SkeletonBox
              width={30}
              height={42}
              radius={6}
              animationDelay="0.12s"
            />
          </div>
          <div className={styles.miniContent}>
            <SkeletonBox
              height={14}
              width="88%"
              radius={4}
              animationDelay="0.14s"
            />
            <SkeletonBox
              height={12}
              width="65%"
              radius={4}
              animationDelay="0.18s"
            />
            <SkeletonBox
              height={11}
              width="50%"
              radius={4}
              animationDelay="0.22s"
            />
          </div>
        </div>

        {/* Next 2 */}
        <div className={styles.cardNext2}>
          <div className={styles.miniTopRow}>
            <SkeletonBox
              width={50}
              height={20}
              radius={999}
              animationDelay="0.15s"
            />
          </div>
          <div className={styles.miniContent}>
            <SkeletonBox
              height={13}
              width="80%"
              radius={4}
              animationDelay="0.18s"
            />
            <SkeletonBox
              height={11}
              width="55%"
              radius={4}
              animationDelay="0.22s"
            />
          </div>
        </div>

        {/* Next 3 — só visível em telas >= 1600px */}
        <div className={styles.cardNext3}>
          <div className={styles.miniTopRow}>
            <SkeletonBox
              width={50}
              height={20}
              radius={999}
              animationDelay="0.2s"
            />
          </div>
          <div className={styles.miniContent}>
            <SkeletonBox
              height={13}
              width="80%"
              radius={4}
              animationDelay="0.24s"
            />
          </div>
        </div>
      </div>

      <div className={styles.arrowNext}>
        <SkeletonCircle size={36} />
      </div>
    </div>

    <div className={styles.dotsRow}>
      {[22, 8, 8, 8].map((w, i) => (
        <SkeletonBox
          key={i}
          width={w}
          height={8}
          radius={999}
          animationDelay={`${i * 0.06}s`}
        />
      ))}
    </div>
  </div>
);

export default SkeletonFeaturedSlider;
