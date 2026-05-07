import { ReactNode } from "react";

export type AutoPlaySliderVariant = "default" | "neutral";

export interface SlideRenderProps {
    index: number;
    isAnimating: boolean;
}

export interface AutoPlaySliderProps {
    total: number;
    renderSlide: (props: SlideRenderProps) => ReactNode;
    autoPlayInterval?: number;
    variant?: AutoPlaySliderVariant;
    className?: string;
    prevAriaLabel?: string;
    nextAriaLabel?: string;
    onIndexChange?: (index: number) => void;
}