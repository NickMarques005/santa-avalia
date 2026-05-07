import React from "react";
import { motion } from "framer-motion";
import AnimatedSeahorse from "@/shared/components/feedback/animated/AnimatedSeahorse";
import styles from "./AnimatedSparklingSeahorse.module.scss";
import { AnimatedSparklingSeahorseProps } from "./types";
import { sparkPath } from "./paths";

const AnimatedSparklingSeahorse: React.FC<AnimatedSparklingSeahorseProps> = ({ size = 150 }) => {
  const sparkSizes = [
    Math.max(8, Math.round(size * 0.12)), // medium
    Math.max(6, Math.round(size * 0.08)), // small
    Math.max(10, Math.round(size * 0.14)), // large
    Math.max(9, Math.round(size * 0.10)), // medium-small
  ];

  const positions = [
    { left: "13%", top: "80%" }, // bottom-left-ish
    { left: "6%", top: "12%" },  // top-left
    { left: "72%", top: "60%" }, // right-tail
    { left: "80%", top: "5%" }, // top-right
  ];

  const delays = [0.15, 0.55, 0.95, 0.35];

  return (
    <div
      className={styles.container}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div className={styles.seahorseWrap}>
        <AnimatedSeahorse size={size} />
      </div>

      <div className={styles.sparksWrap} aria-hidden>
        {positions.map((pos, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 16 16"
            width={sparkSizes[i] ?? Math.max(6, Math.round(size * 0.08))}
            height={sparkSizes[i] ?? Math.max(6, Math.round(size * 0.08))}
            className={styles.spark}
            style={{ position: "absolute", pointerEvents: "none", ...pos }}
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1.08, 0.9], rotate: [0, 14, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.6 + i * 0.28,
              delay: delays[i],
              repeatDelay: 1.4 + i * 0.2,
              ease: "easeInOut",
            }}
          >
            <path d={sparkPath} fill="rgba(220,80,110,0.95)" />
          </motion.svg>
        ))}
      </div>
    </div>
  );
};

export default AnimatedSparklingSeahorse;