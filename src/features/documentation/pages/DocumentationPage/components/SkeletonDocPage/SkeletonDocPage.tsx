import React from "react";
import styles from "./SkeletonDocPage.module.scss";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";
import SkeletonTextBlock from "@/shared/components/feedback/skeleton/text/SkeletonTextBlock";

const SkeletonToc: React.FC = () => (
  <aside className={styles.toc}>
    <SkeletonBox
      width="60px"
      height="10px"
      radius="4px"
      animationDelay="0.05s"
    />
    <div className={styles.tocList}>
      {[80, 110, 95, 70, 100, 85].map((w, i) => (
        <div key={i} className={styles.tocItem}>
          <SkeletonBox
            width={`${w}px`}
            height="11px"
            radius="4px"
            animationDelay={`${0.08 + i * 0.05}s`}
          />
        </div>
      ))}
    </div>
  </aside>
);

const SkeletonDocPage: React.FC = () => {
  return (
    <div className={styles.layout}>
      {/* Coluna principal */}
      <article className={styles.page}>
        {/* Header: breadcrumb + título */}
        <div className={styles.header}>
          <div className={styles.breadcrumb}>
            <SkeletonBadge width={80} height={14} animationDelay="0s" />
            <SkeletonBox
              width="6px"
              height="10px"
              radius="2px"
              animationDelay="0.03s"
            />
            <SkeletonBadge width={120} height={14} animationDelay="0.06s" />
            <SkeletonBox
              width="6px"
              height="10px"
              radius="2px"
              animationDelay="0.09s"
            />
            <SkeletonBadge width={100} height={14} animationDelay="0.12s" />
          </div>
          <SkeletonBox
            width="55%"
            height="36px"
            radius="8px"
            animationDelay="0.08s"
          />
        </div>

        {/* Seção 1: parágrafo introdutório */}
        <div className={styles.section}>
          <SkeletonTextBlock
            lines={[{ width: "100%" }, { width: "100%" }, { width: "78%" }]}
            lineHeight="15px"
            gap="0.55rem"
          />
        </div>

        {/* Seção 2: heading + parágrafo */}
        <div className={styles.section}>
          <SkeletonBox
            width="38%"
            height="22px"
            radius="6px"
            animationDelay="0.05s"
          />
          <SkeletonTextBlock
            lines={[
              { width: "100%" },
              { width: "95%" },
              { width: "100%" },
              { width: "60%" },
            ]}
            lineHeight="14px"
            gap="0.5rem"
          />
        </div>

        {/* Seção 3: tabela simulada */}
        <div className={styles.section}>
          <SkeletonBox
            width="30%"
            height="22px"
            radius="6px"
            animationDelay="0.04s"
          />
          <div className={styles.table}>
            <div className={styles.tableRow}>
              <SkeletonBox
                width="40%"
                height="13px"
                radius="4px"
                animationDelay="0.06s"
              />
              <SkeletonBox
                width="55%"
                height="13px"
                radius="4px"
                animationDelay="0.09s"
              />
            </div>
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className={styles.tableRow}>
                <SkeletonBox
                  width="35%"
                  height="12px"
                  radius="4px"
                  animationDelay={`${0.1 + i * 0.06}s`}
                />
                <SkeletonBox
                  width={`${65 - i * 5}%`}
                  height="12px"
                  radius="4px"
                  animationDelay={`${0.13 + i * 0.06}s`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Seção 4: lista */}
        <div className={styles.section}>
          <SkeletonBox
            width="42%"
            height="22px"
            radius="6px"
            animationDelay="0.04s"
          />
          <div className={styles.list}>
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className={styles.listItem}>
                <SkeletonBox
                  width="20px"
                  height="20px"
                  radius="50%"
                  animationDelay={`${i * 0.07}s`}
                />
                <SkeletonBox
                  width={`${85 - i * 6}%`}
                  height="13px"
                  radius="4px"
                  animationDelay={`${0.05 + i * 0.07}s`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Callout */}
        <div className={styles.callout}>
          <SkeletonTextBlock
            lines={[{ width: "90%" }, { width: "65%" }]}
            lineHeight="13px"
            gap="0.45rem"
          />
        </div>
      </article>

      {/* Coluna direita: TOC skeleton */}
      <SkeletonToc />
    </div>
  );
};

export default SkeletonDocPage;
