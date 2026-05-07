import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BaseViewNavigationProps,
  MotionVariantsShape,
  AnimationPreset,
} from "./types";
import styles from "./BaseViewNavigation.module.scss";
import BackNavigationBar from "@/shared/components/navigation/nav-bar/BackNavigationBar";
import { useInternalNavigation } from "@/app/contexts/navigation/InternalNavigationContext/useInternalNavigation";

const getAnimationVariants = (
  preset: AnimationPreset,
  isForward: boolean
): MotionVariantsShape => {
  const direction = isForward ? 1 : -1;

  const baseSlide = {
    initial: { x: 100 * direction, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -100 * direction, opacity: 0 },
    transition: { duration: 0.28, ease: "easeInOut" },
  };
  const baseFade = {
    initial: { opacity: 0, scale: 0.99 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.99 },
    transition: { duration: 0.22, ease: "easeInOut" },
  };
  const baseScale = {
    initial: { scale: 0.98, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.98, opacity: 0 },
    transition: { duration: 0.24, ease: "easeOut" },
  };
  const baseStack = {
    initial: { x: 20 * direction, y: 12, scale: 0.995, opacity: 0 },
    animate: { x: 0, y: 0, scale: 1, opacity: 1 },
    exit: { x: -20 * direction, y: -12, scale: 0.995, opacity: 0 },
    transition: { duration: 0.26, ease: "easeInOut" },
  };
  const chatStyle = {
    initial: { x: 120 * direction, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -120 * direction, opacity: 0 },
    transition: { type: "spring", stiffness: 300, damping: 30, mass: 0.6 },
  };

  switch (preset) {
    case "fade":
      return baseFade;
    case "scale":
      return baseScale;
    case "stack":
      return baseStack;
    case "chat":
      return chatStyle;
    case "slide":
    default:
      return baseSlide;
  }
};

const BaseViewNavigation = <VT extends string>({
  currentView,
  renderView,
  isNavigatingForward = true,
  navAnimation = "wait",
  animationPreset = "slide",
  customAnimation,
  className,
  containerStyle,
  wrapperStyle,
  showBackBar,
  onBack,
  backLabel,
  enableOverflowHidden = true,
  useAbsolutePositioning = true,
}: BaseViewNavigationProps<VT>) => {
  const internalNav = useInternalNavigation<VT>();

  const resolvedIsForward =
    internalNav?.isNavigatingForward ?? isNavigatingForward;

  const variants = useMemo(() => {
    if (customAnimation) return customAnimation;
    return getAnimationVariants(animationPreset, resolvedIsForward);
  }, [animationPreset, customAnimation, resolvedIsForward]);

  const shouldShowBackBar =
    typeof showBackBar !== "undefined"
      ? showBackBar
      : internalNav?.canGoBack?.() ?? false;

  const handleBack = () => {
    if (internalNav && internalNav.canGoBack && internalNav.canGoBack()) {
      internalNav.goBack();
      return;
    }
    if (typeof onBack === "function") {
      onBack();
    }
  };

  // currentView prioriza contexto (se houver), caso contrário usa a prop
  const resolvedCurrentView = internalNav?.currentView ?? currentView;

  return (
    <div
      className={`${styles.viewNavigation} ${className ?? ""}`}
      style={{
        ...containerStyle,
        overflow: enableOverflowHidden ? 'hidden' : 'visible',
      }}
    >
      <AnimatePresence mode={navAnimation} initial={false}>
        <motion.div
          key={String(resolvedCurrentView)}
          initial={variants.initial}
          animate={variants.animate}
          exit={variants.exit}
          transition={variants.transition}
          className={styles.viewNavWrapper}
          style={{
            ...(useAbsolutePositioning && {
              position: "absolute",
              width: "100%",
              height: "100%",
              top: 0,
              left: 0,
            }),
            ...wrapperStyle,
          }}
        >
          {shouldShowBackBar && (
            <BackNavigationBar
              backLabel={backLabel}
              title={internalNav?.currentViewMeta?.title}
              description={internalNav?.currentViewMeta?.description}
              onBack={handleBack}
              className={styles.backBar}
            />
          )}

          {renderView(resolvedCurrentView)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default BaseViewNavigation;