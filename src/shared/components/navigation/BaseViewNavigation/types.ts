import { CSSProperties } from "react";
import type { TargetAndTransition, Transition } from "framer-motion";

export type AnimationPreset = "slide" | "fade" | "scale" | "stack";

export interface MotionVariantsShape {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
  transition: Transition;
}

export interface BaseViewNavigationProps<VT extends string> {
  currentView: VT;
  renderView: (view: VT) => React.ReactNode;
  isNavigatingForward?: boolean;
  navAnimation?: "wait" | "sync" | "popLayout";
  animationPreset?: AnimationPreset;
  customAnimation?: MotionVariantsShape;
  className?: string;
  containerStyle?: CSSProperties;
  wrapperStyle?: CSSProperties;
  showBackBar?: boolean;
  onBack?: () => void;
  backLabel?: string;
  enableOverflowHidden?: boolean;
  useAbsolutePositioning?: boolean;
  /** Chamado quando a view que saiu termina a animação de saída. */
  onExitComplete?: () => void;
}