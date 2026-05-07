import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './CarouselControls.module.scss';
import { LuCheck, LuChevronDown } from "react-icons/lu";
interface CarouselControlsProps {
  labels: string[];
  selectedIndex: number;
  dotColors: string[];
  disabled: boolean;
  onSelect: (i: number) => void;
}
const CarouselControls = ({
  labels,
  selectedIndex,
  dotColors,
  disabled,
  onSelect
}: CarouselControlsProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);
  const pick = (i: number) => {
    onSelect(i);
    setOpen(false);
  };
  return <div className={styles.root}>
      {/* ── Pílula: tablet-small+ ── */}
      <div className={styles.pill}>
        {labels.map((label, i) => <button key={i} className={`${styles.pillBtn} ${i === selectedIndex ? styles.pillBtnActive : ''}`} onClick={() => onSelect(i)} disabled={disabled} style={i === selectedIndex ? {
        '--dot-color': dotColors[i]
      } as React.CSSProperties : undefined}>
            {label}
          </button>)}
      </div>

      {/* ── Dropdown: mobile-large-down ── */}
      <div className={styles.dropdown} ref={ref}>
        <button className={styles.trigger} onClick={() => !disabled && setOpen(p => !p)} disabled={disabled} aria-haspopup="listbox" aria-expanded={open}>
          <span className={styles.triggerLeft}>
            {labels[selectedIndex]}
          </span>

          {/* Chevron com rotação via Framer Motion */}
          <motion.span className={styles.chevronWrapper} animate={{
          rotate: open ? 180 : 0
        }} transition={{
          duration: 0.25,
          ease: 'easeInOut'
        }}>
            <LuChevronDown size={16} color="rgba(255,255,255,0.65)" />
          </motion.span>
        </button>

        {open && <motion.div className={styles.menu} role="listbox" initial={{
        opacity: 0,
        y: 5
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.17,
        ease: 'easeOut'
      }}>
            {labels.map((label, i) => <button key={i} className={`${styles.option} ${i === selectedIndex ? styles.optionActive : ''}`} onClick={() => pick(i)} role="option" aria-selected={i === selectedIndex} style={i === selectedIndex ? {
          '--dot-color': dotColors[i]
        } as React.CSSProperties : undefined}>
                {label}
                {i === selectedIndex && <span className={styles.checkWrapper}>
                    <LuCheck size={13} color={dotColors[i]} />
                  </span>}
              </button>)}
          </motion.div>}
      </div>
    </div>;
};
export default CarouselControls;