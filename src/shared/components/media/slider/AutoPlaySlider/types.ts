import { ReactNode } from "react";

export type AutoPlaySliderVariant = "default" | "neutral";

// "below": setas + bolinhas + barra abaixo do slide. "overlay": setas nas laterais e bolinhas sobre o slide.
export type AutoPlaySliderControlsPlacement = "below" | "overlay";

export interface SlideRenderProps {
    index: number;
    isAnimating: boolean;
}

export interface AutoPlaySliderProps {
    total: number;
    renderSlide: (props: SlideRenderProps) => ReactNode;
    autoPlayInterval?: number;
    variant?: AutoPlaySliderVariant;
    controlsPlacement?: AutoPlaySliderControlsPlacement;
    className?: string;
    prevAriaLabel?: string;
    nextAriaLabel?: string;
    onIndexChange?: (index: number) => void;
}