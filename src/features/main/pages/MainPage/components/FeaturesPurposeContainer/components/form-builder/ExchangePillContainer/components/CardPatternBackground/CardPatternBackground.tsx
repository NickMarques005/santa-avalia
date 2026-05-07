import styles from './CardPatternBackground.module.scss';
import { CardPatternBackgroundProps } from './types';

const CardPatternBackground = ({ patternId = 'card-pattern' }: CardPatternBackgroundProps) => {
  const dotId   = `${patternId}-dots`;
  const fadeId  = `${patternId}-fade`;

  return (
    <div className={styles.bg} aria-hidden>
      <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* grid de pontos roxos */}
          <pattern id={dotId} x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="rgba(139,0,255,0.18)" />
          </pattern>
          {/* fade horizontal: branco opaco na esq → transparente na dir */}
          <linearGradient id={fadeId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="white" stopOpacity="0.95" />
            <stop offset="35%"  stopColor="white" stopOpacity="0.5" />
            <stop offset="65%"  stopColor="white" stopOpacity="0.1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* camada de dots */}
        <rect width="100%" height="100%" fill={`url(#${dotId})`} />
        {/* máscara de fade sobre os dots */}
        <rect width="100%" height="100%" fill={`url(#${fadeId})`} />
      </svg>
      {/* glow radial roxo no canto superior direito */}
      <div className={styles.glow} />
    </div>
  );
};

export default CardPatternBackground;