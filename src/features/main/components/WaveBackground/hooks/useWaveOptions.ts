import { useEffect, useState } from 'react';

export const useWaveOptions = () => {
    const [width, setWidth] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 1024);

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (width < 480) {
        // Mobile
        return {
            wave1: { height: 50, amplitude: 15, speed: 0.15, points: 3 },
            wave2: { height: 40, amplitude: 18, speed: 0.2, points: 3 },
            wave3: { height: 30, amplitude: 20, speed: 0.25, points: 2 },
        };
    } else if (width < 900) {
        // Tablet
        return {
            wave1: { height: 70, amplitude: 20, speed: 0.15, points: 4 },
            wave2: { height: 50, amplitude: 22, speed: 0.2, points: 3 },
            wave3: { height: 40, amplitude: 25, speed: 0.25, points: 2 },
        };
    } else {
        // Laptop/Desktop
        return {
            wave1: { height: 100, amplitude: 25, speed: 0.15, points: 5 },
            wave2: { height: 60, amplitude: 30, speed: 0.2, points: 4 },
            wave3: { height: 40, amplitude: 40, speed: 0.25, points: 3 },
        };
    }
};