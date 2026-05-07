import { useNavigationProgress } from "@/app/contexts/local/navigation/NavigationProgressContext";
import { useEffect, useRef } from "react";

export const useNavigationProgressBar = () => {
    const { isLoading } = useNavigationProgress();
    const progressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const progress = progressRef.current;
        if (!progress) return;

        if (isLoading) {
            progress.style.opacity = "1";
            progress.style.width = "0%";
            requestAnimationFrame(() => {
                progress.style.width = "80%";
            });
        } else {
            progress.style.width = "100%";
            setTimeout(() => {
                progress.style.opacity = "0";
                progress.style.width = "0%";
            }, 300);
        }
    }, [isLoading]);

    return { progressRef };
};