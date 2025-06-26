import { useEffect, useRef } from "react";
import { FloatingCirclesBackgroundProps, Particle } from "./types";

const themes = {
    red: {
        gradient: ["#2a0d24", "#471a3a"],
        colors: ["#701c4d", "#40133b", "#973c54", "#5c1c79", "#621652"],
    },
    blue: {
        gradient: ["#171C36", "#0F1B47"],
        colors: ["#7b265d", "#602d79", "#834ba3", "#292F70", "#6C7EDC"],
    },
};

const FloatingCirclesBackground = ({ theme = "red" }: FloatingCirclesBackgroundProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let width = canvas.parentElement?.clientWidth || window.innerWidth;
        let height = canvas.parentElement?.clientHeight || window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const { gradient: [gradStart, gradEnd], colors } = themes[theme];
        const particleCount = 10;
        particlesRef.current = [];

        for (let i = 0; i < particleCount; i++) {
            const size = 200 + Math.random() * 300;
            particlesRef.current.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size,
                color: colors[i % colors.length],
                opacity: 0.3 + Math.random() * 0.1,
                speedX: 0.1 + Math.random() * 0.02,
                speedY: 0.1 + Math.random() * 0.02,
                directionX: Math.random() < 0.5 ? 1 : -1,
                directionY: Math.random() < 0.5 ? 1 : -1,
                pulsePhase: Math.random() * Math.PI * 2,
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const gradient = ctx.createLinearGradient(0, 0, width, height);
            gradient.addColorStop(0, gradStart);
            gradient.addColorStop(1, gradEnd);
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            particlesRef.current.forEach((p) => {
                p.x += p.speedX * p.directionX;
                p.y += p.speedY * p.directionY;

                if (p.x < -p.size) p.x = width + p.size;
                else if (p.x > width + p.size) p.x = -p.size;

                if (p.y < -p.size) p.y = height + p.size;
                else if (p.y > height + p.size) p.y = -p.size;

                p.pulsePhase += 0.008;
                const pulseSize = p.size * (1 + 0.15 * Math.sin(p.pulsePhase));

                ctx.globalAlpha = p.opacity;
                ctx.beginPath();
                ctx.fillStyle = p.color;
                ctx.ellipse(p.x, p.y, pulseSize, pulseSize, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        const handleResize = () => {
            width = canvas.parentElement?.clientWidth || window.innerWidth;
            height = canvas.parentElement?.clientHeight || window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener("resize", handleResize);
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, [theme]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
};

export default FloatingCirclesBackground;
