import React from "react";
import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { LuArrowDown, LuArrowRight, LuArrowUp, LuCircleAlert, LuRefreshCw } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import FallbackEventCard from "../FallbackEventCard";
import { useStackCarouselNavigation } from "./hooks/useStackCarouselNavigation";
import { getStackTransform } from "./helpers/stackTransform";
import styles from "./FallbackEventsCarousel.module.scss";
import type { FallbackEventsCarouselProps } from "./types";

const SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const;

/** Coluna lateral: pilha vertical navegável (2+), card único (1), skeleton ou aviso de erro. */
const FallbackEventsCarousel: React.FC<FallbackEventsCarouselProps> = ({
  title,
  viewAllTo,
  errorMessage,
  state,
}) => {
  const { items, status } = state;
  const count = items.length;
  const { isTabletDown } = useResponsive();
  const reduceMotion = useReducedMotion();
  const nav = useStackCarouselNavigation(count);

  const renderBody = () => {
    if (status === "loading" || status === "idle") {
      return (
        <div className={styles.skeleton} aria-busy="true">
          <SkeletonBox height={52} radius={16} className={styles.skeletonPeek} />
          <SkeletonBox height={116} radius={18} />
          <SkeletonBox height={52} radius={16} className={styles.skeletonPeek} />
        </div>
      );
    }

    if (status === "error") {
      return (
        <div className={styles.notice} role="status">
          <LuCircleAlert className={styles.noticeIcon} aria-hidden="true" />
          <span className={styles.noticeText}>{errorMessage}</span>
          <Button
            variant="ghost"
            scheme="primary"
            size="sm"
            radius="rounded"
            leftIcon={LuRefreshCw}
            loading={state.isRetrying}
            onClick={state.retry}
          >
            Tentar de novo
          </Button>
        </div>
      );
    }

    if (count === 1) {
      return (
        <div className={styles.single}>
          <FallbackEventCard item={items[0]} isActive />
        </div>
      );
    }

    return (
      <div className={styles.stack}>
        <div
          ref={nav.viewportRef}
          className={styles.viewport}
          tabIndex={0}
          role="group"
          aria-roledescription="carrossel"
          aria-label={`${title}: ${nav.index + 1} de ${count}`}
          onKeyDown={nav.onKeyDown}
        >
          {items.map((item, i) => {
            const offset = i - nav.index;
            const t = getStackTransform(offset, isTabletDown);
            const isActive = offset === 0;
            return (
              <motion.div
                key={item.id}
                className={styles.slot}
                initial={false}
                animate={{ y: t.y, z: t.z, scale: t.scale, rotateX: t.rotateX, opacity: t.opacity }}
                transition={reduceMotion ? { duration: 0 } : SPRING}
                style={{
                  zIndex: t.zIndex,
                  transformPerspective: 900,
                  pointerEvents: t.opacity === 0 ? "none" : "auto",
                }}
                aria-hidden={!isActive}
              >
                <FallbackEventCard
                  item={item}
                  isActive={isActive}
                  onSelect={isActive ? undefined : () => nav.goTo(i)}
                />
              </motion.div>
            );
          })}
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            onClick={nav.goPrev}
            disabled={!nav.canPrev}
            aria-label="Item anterior"
          >
            <LuArrowUp aria-hidden="true" />
          </button>
          <div className={styles.dots}>
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={clsx(styles.dot, i === nav.index && styles.dotActive)}
                onClick={() => nav.goTo(i)}
                aria-label={`Ir para ${item.title}`}
                aria-current={i === nav.index}
              />
            ))}
          </div>
          <button
            type="button"
            className={styles.arrow}
            onClick={nav.goNext}
            disabled={!nav.canNext}
            aria-label="Próximo item"
          >
            <LuArrowDown aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section className={styles.carousel} aria-label={title}>
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <ButtonLink
          to={viewAllTo}
          variant="glass"
          scheme="primary"
          size="sm"
          radius="pill"
          rightIcon={LuArrowRight}
          className={styles.viewAll}
        >
          Ver todos
        </ButtonLink>
      </header>
      {renderBody()}
    </section>
  );
};

export default FallbackEventsCarousel;
