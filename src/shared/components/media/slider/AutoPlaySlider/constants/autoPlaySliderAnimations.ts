import { Variants, Transition } from "framer-motion";

export const slideMotionVariants: Variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? "100%" : "-100%",
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction > 0 ? "-100%" : "100%",
        opacity: 0,
    }),
};

export const slideMotionTransition: Transition = {
    x: { type: "spring", stiffness: 260, damping: 30 },
    opacity: { duration: 0.2 },
};