import { CSSProperties } from "react";
import images from "@/shared/utils/ui/images/images";
import styles from "./LandingMascot.module.scss";

const MASCOT_SRC = images.main_images.illustration.landing_mascot_illustration;

interface LandingMascotProps {
  className?: string;
}

// Mascote com volume por CSS: sombras em cascata e brilho especular recortado
// pelo próprio ícone (mask-image), mais forte no canto superior esquerdo.
// A largura vem de quem usa (className)
const LandingMascot = ({ className }: LandingMascotProps) => (
  <span
    className={`${styles.mascot} ${className ?? ""}`}
    style={{ "--mascot-src": `url("${MASCOT_SRC}")` } as CSSProperties}
  >
    <img src={MASCOT_SRC} alt="" loading="lazy" decoding="async" draggable={false} />
  </span>
);

export default LandingMascot;
