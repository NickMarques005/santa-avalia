import { motion } from "framer-motion";
import styles from "./HeroBackground.module.scss";

// Orbs de luz difusa — círculos com blur extremo, criam profundidade atmosférica
const LIGHT_ORBS = [
  {
    id: "o1",
    x: "10%",
    y: "15%",
    size: 380,
    color: "#8b1a2a",
    opacity: 0.28,
    delay: 0,
  },
  {
    id: "o2",
    x: "75%",
    y: "8%",
    size: 320,
    color: "#6b1560",
    opacity: 0.22,
    delay: 0.8,
  },
  {
    id: "o3",
    x: "45%",
    y: "35%",
    size: 260,
    color: "#a01828",
    opacity: 0.18,
    delay: 1.5,
  },
  {
    id: "o4",
    x: "20%",
    y: "60%",
    size: 200,
    color: "#4a1060",
    opacity: 0.15,
    delay: 2.2,
  },
];

const HeroBackground = () => {
  return (
    <div className={styles.root} aria-hidden>
      {/* Orbs de luz difusa — fundo atmosférico */}
      {LIGHT_ORBS.map((orb) => (
        <motion.div
          key={orb.id}
          className={styles.orb}
          style={{
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            opacity: 0,
          }}
          animate={{ opacity: orb.opacity }}
          transition={{ duration: 2.5, delay: orb.delay, ease: "easeOut" }}
        />
      ))}

      {/* Linha horizontal de brilho — divide visualmente o hero */}
      <motion.div
        className={styles.horizGlow}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.4, ease: [0.22, 0.9, 0.3, 1] }}
      />

      {/* Vinheta radial — escurece as bordas, foca o olhar no centro */}
      <div className={styles.vignette} />
    </div>
  );
};

export default HeroBackground;
