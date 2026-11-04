import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { AutoPlaySliderProps } from "./types";
import { useAutoPlaySlider } from "./hooks/useAutoPlaySlider";
import { slideMotionVariants, slideMotionTransition } from "./constants/autoPlaySliderAnimations";
import styles from "./AutoPlaySlider.module.scss";

const variantClass: Record<NonNullable<AutoPlaySliderProps["variant"]>, string> = {
    default: styles.variantDefault,
    neutral: styles.variantNeutral,
};

const AutoPlaySlider: React.FC<AutoPlaySliderProps> = ({
    total,
    renderSlide,
    autoPlayInterval = 16000,
    variant = "default",
    controlsPlacement = "below",
    className,
    prevAriaLabel = "Previous slide",
    nextAriaLabel = "Next slide",
    onIndexChange,
}) => {
    const { index, direction, isAnimating, goNext, goPrev, goTo, resetTimer } =
        useAutoPlaySlider({ total, autoPlayInterval, onIndexChange });

    const handleNav = (fn: () => void) => {
        fn();
        resetTimer();
    };

    const cssVars = {
        "--slider-progress-duration": `${autoPlayInterval / 1000}s`,
    } as React.CSSProperties;

    return (
        <div
            className={`${styles.wrapper} ${variantClass[variant]} ${controlsPlacement === "overlay" ? styles.controlsOverlay : ""} ${className ?? ""}`}
            style={cssVars}
        >
            {/* Viewport */}
            <div className={styles.sliderViewport}>
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                    {/*
                     * This motion.div owns ALL slide movement (enter/exit transitions).
                     * Cards rendered via renderSlide are responsible only for their own
                     * internal animations (content stagger, scale, etc.).
                     */}
                    <motion.div
                        key={index}
                        custom={direction}
                        variants={slideMotionVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={slideMotionTransition}
                        style={{ width: "100%", height: "100%" }}
                    >
                        {renderSlide({ index, isAnimating })}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls — only rendered when more than 1 slide */}
            {total > 1 && (
                <div className={styles.controls}>
                    <div className={styles.arrowBtnsContainer}>
                        <button
                            className={styles.arrowBtn}
                            onClick={() => handleNav(goPrev)}
                            aria-label={prevAriaLabel}
                            disabled={isAnimating}
                        >
                            <MdChevronLeft size={20} />
                        </button>

                        <div className={styles.dots}>
                            {Array.from({ length: total }).map((_, i) => (
                                <button
                                    key={i}
                                    className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                                    onClick={() => {
                                        goTo(i);
                                        resetTimer();
                                    }}
                                    aria-label={`Go to slide ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            className={styles.arrowBtn}
                            onClick={() => handleNav(goNext)}
                            aria-label={nextAriaLabel}
                            disabled={isAnimating}
                        >
                            <MdChevronRight size={20} />
                        </button>
                    </div>

                    <div className={styles.progressBar} key={`${index}-bar`}>
                        <div className={styles.progressFill} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AutoPlaySlider;