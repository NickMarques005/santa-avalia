import { FC } from "react";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import SkeletonBadge from "@/shared/components/feedback/skeleton/badge/SkeletonBadge";
import styles from "./FormBuilderDraftCardSkeleton.module.scss";

/** Placeholder de carregamento para `FormBuilderDraftCard` — mesmas proporções
 * (badge + título + meta à esquerda, "papel" flutuante à direita), sem os
 * estados interativos. Usado como `loadingComponent` do `CustomAnimatedSlider`
 * em `FormBuilderDraftSlider` enquanto os rascunhos ainda carregam. */
const FormBuilderDraftCardSkeleton: FC = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.info}>
      <SkeletonBadge width={78} height={22} />
      <SkeletonBox height={16} width="92%" animationDelay="0.05s" />
      <SkeletonBox height={16} width="60%" animationDelay="0.08s" />
      <div className={styles.metaRow}>
        <SkeletonBox height={12} width={64} animationDelay="0.11s" />
        <SkeletonBox height={12} width={64} animationDelay="0.14s" />
      </div>
      <SkeletonBox height={14} width={110} animationDelay="0.17s" />
    </div>

    <div className={styles.paperWrap}>
      <SkeletonBox height="100%" width="100%" radius={18} variant="surface" animationDelay="0.04s" />
    </div>
  </div>
);

export default FormBuilderDraftCardSkeleton;
