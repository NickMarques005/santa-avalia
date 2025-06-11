import { useEffect, useState } from "react";

export const useProgressBarToast = () => {

    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev > 0 ? prev - 1 : 0));
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return {
        progress
    }
}