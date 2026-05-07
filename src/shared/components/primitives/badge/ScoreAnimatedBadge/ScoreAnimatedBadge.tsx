import React, { useState, useEffect, useRef } from "react";
import clsx from "clsx";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import styles from "./ScoreAnimatedBadge.module.scss";
import { ScoreAnimatedBadgeProps } from "./types";

const ScoreAnimatedBadge: React.FC<ScoreAnimatedBadgeProps> = ({
    score,
    maxScore = 10,
    size = 88,
    strokeWidth = 8,
    color = "#e53e3e",
    duration = 1400,
    delay = 400,
    className,
}) => {
    const [animatedScore, setAnimatedScore] = useState(0);
    const [chartPercentage, setChartPercentage] = useState(0);
    const rafRef = useRef<number | null>(null);
    const startTimeRef = useRef<number | null>(null);

    const targetPercentage = Math.min((score / maxScore) * 100, 100);

    const scoreStr = score.toFixed(2);
    const maxStr = maxScore.toFixed(0);
    const totalChars = scoreStr.length + maxStr.length + 1;
    const valueFontSize = Math.max(
        size * 0.16,
        Math.min(size * 0.22, (size * 1.1) / totalChars)
    );
    const maxFontSize = Math.max(size * 0.09, valueFontSize * 0.7);

    useEffect(() => {
        const timeout = setTimeout(() => {
            startTimeRef.current = null;

            const animate = (timestamp: number) => {
                if (!startTimeRef.current) startTimeRef.current = timestamp;
                const elapsed = timestamp - startTimeRef.current;
                const rawT = Math.min(elapsed / duration, 1);

                // easeOutExpo — desaceleração natural
                const eased = rawT === 1 ? 1 : 1 - Math.pow(2, -10 * rawT);

                setAnimatedScore(eased * score);
                setChartPercentage(eased * targetPercentage);

                if (rawT < 1) {
                    rafRef.current = requestAnimationFrame(animate);
                } else {
                    setAnimatedScore(score);
                    setChartPercentage(targetPercentage);
                }
            };

            rafRef.current = requestAnimationFrame(animate);
        }, delay);

        return () => {
            clearTimeout(timeout);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            startTimeRef.current = null;
        };
    }, [score, maxScore, duration, delay, targetPercentage]);

    const data = [{ value: chartPercentage }];

    return (
        <div
            className={clsx(styles.badgeWrapper, className)}
            style={{ width: size, height: size }}
        >
            <RadialBarChart
                width={size}
                height={size}
                cx={size / 2}
                cy={size / 2}
                innerRadius={(size / 2) - strokeWidth - 4}
                outerRadius={(size / 2) - 4}
                startAngle={90}
                endAngle={-270}
                data={data}
                margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                className={styles.chart}
            >
                <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                    axisLine={false}
                />
                <RadialBar
                    background={{ fill: "rgba(0,0,0,0.07)" }}
                    dataKey="value"
                    fill={color}
                    cornerRadius={strokeWidth / 2}
                    isAnimationActive={false}
                    angleAxisId={0}
                />
            </RadialBarChart>

            <div className={styles.valueContainer}>
                <span className={styles.value} style={{ color, fontSize: valueFontSize }}>
                    {animatedScore.toFixed(2)}
                </span>
                <span className={styles.maxScore} style={{ fontSize: maxFontSize }}>
                    /{maxStr}
                </span>
            </div>
        </div>
    );
};

export default ScoreAnimatedBadge;