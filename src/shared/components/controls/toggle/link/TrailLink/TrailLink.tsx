import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState } from 'react';
import styles from './TrailLink.module.scss';
import { TrailLinkProps } from './types';
import AnimatedChevronArrowIcon from '@/shared/components/primitives/icon/AnimatedChevronArrowIcon';

const TrailLink = ({
  href,
  children,
  fontSize = '0.94rem',
  lineThickness = '3px',
  external = false,
  className,
}: TrailLinkProps) => {
  const [hovered, setHovered] = useState(false);

  const rawX     = useMotionValue(0);
  const smoothX  = useSpring(rawX, { stiffness: 220, damping: 30 });
  const scaleX   = useMotionValue(0);
  const smoothScale = useSpring(scaleX, { stiffness: 200, damping: 26 });
  const underlineX  = useTransform(smoothX, [-0.5, 0.5], ['-6%', '6%']);

  const handleMouseEnter = () => { setHovered(true);  scaleX.set(1); };
  const handleMouseLeave = () => { setHovered(false); scaleX.set(0); rawX.set(0); };
  const handleMouseMove  = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
  };

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`${styles.link} ${className ?? ''}`}
      style={{ fontSize }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <span className={styles.content}>
        {children}
        <AnimatedChevronArrowIcon 
        hovered={hovered} 
        color={"rgba(255, 241, 246, 0.8)"}
        hoverColor={"rgb(255, 143, 163)"}
         />
      </span>

      <motion.span
        className={styles.underline}
        style={{ scaleX: smoothScale, x: underlineX, height: lineThickness }}
      />
    </a>
  );
};

export default TrailLink;