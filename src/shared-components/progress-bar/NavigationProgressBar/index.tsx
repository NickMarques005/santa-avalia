import { useEffect, useRef } from 'react';
import styles from './navigationProgressBar.module.css';
import { useNavigationProgress } from '@/providers/navigation/NavigationProgressProbider';

const NavigationProgressBar = () => {
    const { isLoading } = useNavigationProgress();  // Utilizado apenas dentro do contexto de navegação
    const progressRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const progress = progressRef.current;
        if (!progress) return;

        if (isLoading) {
            progress.style.opacity = '1';
            progress.style.width = '0%';
            requestAnimationFrame(() => {
                progress.style.width = '80%';
            });
        } else {
            progress.style.width = '100%';
            setTimeout(() => {
                progress.style.opacity = '0';
                progress.style.width = '0%';
            }, 300);
        }
    }, [isLoading]);

    return <div className={styles.progressBar} ref={progressRef} />;
};

export default NavigationProgressBar;
