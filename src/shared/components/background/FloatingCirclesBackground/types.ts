export interface FloatingCirclesBackgroundProps {
    theme?: "red" | "blue";
}

export interface Particle {
    x: number;
    y: number;
    size: number;
    color: string;
    opacity: number;
    speedX: number;
    speedY: number;
    directionX: 1 | -1;
    directionY: 1 | -1;
    pulsePhase: number;
}