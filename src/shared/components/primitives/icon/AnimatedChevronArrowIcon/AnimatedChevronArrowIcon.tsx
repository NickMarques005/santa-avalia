import { motion } from 'framer-motion';
import { AnimatedChevronArrowIconProps } from './types';

// Geometria base — chevron ancorado na esquerda do viewBox
const CX_BASE = 3;   // x da base do chevron (abertura do V)
const CX_TIP  = 8;   // x da ponta direita do chevron
const CY_TOP  = 1;
const CY_MID  = 6;
const CY_BOT  = 11;
const SHIFT   = 6;   // deslocamento do chevron para a direita no hover

const SPRING = { type: 'spring' as const, stiffness: 320, damping: 28 };

const AnimatedChevronArrowIcon = ({
  hovered,
  color = 'currentColor',
  hoverColor,
  size = '1.25em',
  strokeWidth = 2.2,
  className,
}: AnimatedChevronArrowIconProps) => {
  const stroke = hovered && hoverColor ? hoverColor : color;
  const dx = hovered ? SHIFT : 0;

  // Stem ancora em CX_BASE e cresce junto com o chevron.
  const stemX2 = hovered ? CX_BASE + dx + 3 : CX_BASE;

  return (
    <motion.svg
      viewBox="0 0 20 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={className}
      style={{ width: size, height: 'auto', flexShrink: 0, overflow: 'visible' }}
    >
      {/* Stem: nasce fixo em CX_BASE e cresce para a direita junto ao chevron */}
      <motion.line
        x1={CX_BASE}
        y1={CY_MID}
        y2={CY_MID}
        strokeLinecap="round"
        stroke={stroke}
        strokeWidth={strokeWidth}
        initial={{ x2: CX_BASE, opacity: 0 }}
        animate={{
          x2: stemX2,
          opacity: hovered ? 1 : 0,
        }}
        transition={SPRING}
      />

      {/* Chevron superior */}
      <motion.line
        y1={CY_TOP}
        y2={CY_MID}
        strokeLinecap="round"
        stroke={stroke}
        strokeWidth={strokeWidth}
        initial={{ x1: CX_BASE, x2: CX_TIP }}
        animate={{
          x1: CX_BASE + dx,
          x2: CX_TIP + dx,
        }}
        transition={SPRING}
      />

      {/* Chevron inferior */}
      <motion.line
        y1={CY_BOT}
        y2={CY_MID}
        strokeLinecap="round"
        stroke={stroke}
        strokeWidth={strokeWidth}
        initial={{ x1: CX_BASE, x2: CX_TIP }}
        animate={{
          x1: CX_BASE + dx,
          x2: CX_TIP + dx,
        }}
        transition={SPRING}
      />
    </motion.svg>
  );
};

export default AnimatedChevronArrowIcon;