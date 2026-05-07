import { motion } from "framer-motion";
import styles from "./CardGlowOverlay.module.scss";
import clsx from "clsx";

type CardGlowOverlayProps = {
  side?: "left" | "right";
};

const CardGlowOverlay = ({ side = "left" }: CardGlowOverlayProps) => {
  return (
    <motion.div
      className={clsx(styles.glow, {
        [styles.left]: side === "left",
        [styles.right]: side === "right",
      })}
      animate={{
        opacity: [0.4, 0.85, 0.4],
        scale: [1, 1, 1],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
};

export default CardGlowOverlay;
