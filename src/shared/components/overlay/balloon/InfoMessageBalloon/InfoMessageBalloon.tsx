import React, { useRef, useState, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./InfoMessageBalloon.module.scss";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useFloatingPosition } from "@/shared/hooks/ui/useFloatingPosition";
import { InfoMessageBalloonProps } from "./types";
import { LuInfo } from "react-icons/lu";

const InfoMessageBalloon: React.FC<InfoMessageBalloonProps> = ({
  message,
  icon: Icon = LuInfo,
  iconSize = 18,
  buttonSize = 32,
  placement = "bottom-end",
  offsetDistance = 8,
  maxWidth = 350,
  variant = "default",
  ariaLabel = "Informação",
  className,
  buttonClassName,
  balloonClassName,
  toggleContent,
  children
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMultiline, setIsMultiline] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const balloonRef = useRef<HTMLDivElement | null>(null);
  const messageRef = useRef<HTMLParagraphElement | null>(null);
  const {
    x,
    y,
    strategy,
    refs
  } = useFloatingPosition({
    triggerRef,
    placement,
    offsetDistance,
    autoPosition: true
  });
  useClickOutsideComponent({
    componentRef: balloonRef,
    triggerRef,
    onClickOutside: () => setIsOpen(false)
  });
  const toggleOpen = () => setIsOpen(s => !s);
  const getBalloonIconVariant = () => {
    switch (variant) {
      case "red":
        return styles.balloonIconRed;
      case "blue":
        return styles.balloonIconBlue;
      default:
        return styles.balloonIconDefault;
    }
  };
  const checkMultiline = useCallback(() => {
    const el = messageRef.current;
    if (!el) {
      setIsMultiline(false);
      return;
    }
    // Se scrollHeight > clientHeight então houve quebra de linha
    const multiline = Math.round(el.scrollHeight) > Math.round(el.clientHeight) + 0.5;
    setIsMultiline(multiline);
  }, []);
  useEffect(() => {
    if (!isOpen) {
      setIsMultiline(false);
      return;
    }
    checkMultiline();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(checkMultiline);
      if (messageRef.current) ro.observe(messageRef.current);
      if (balloonRef.current) ro.observe(balloonRef.current);
      window.addEventListener("resize", checkMultiline);
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", checkMultiline);
      };
    }

    // fallback simples
    window.addEventListener("resize", checkMultiline);
    return () => window.removeEventListener("resize", checkMultiline);
  }, [isOpen, message, checkMultiline]);
  return <div className={clsx(styles.container, !toggleContent && styles.containerInline, className)}>
      <button ref={triggerRef} className={clsx(styles.triggerButton, styles[variant], buttonClassName)} onClick={toggleOpen} aria-label={ariaLabel} aria-expanded={isOpen} aria-haspopup="dialog" type="button" style={!toggleContent ? {
      width: buttonSize,
      height: buttonSize,
      minWidth: buttonSize,
      minHeight: buttonSize
    } : undefined}>
        {toggleContent ? toggleContent : <span className={styles.iconContainer}>
            {Icon && <Icon size={iconSize} color="currentColor" />}
          </span>}
      </button>

      {children}

      {ReactDOM.createPortal(<AnimatePresence>
          {isOpen && <motion.div ref={node => {
        balloonRef.current = node;
        refs.setFloating(node);
      }} className={clsx(styles.balloon, styles[`balloon_${variant}`], balloonClassName)} style={{
        position: strategy,
        top: y ?? 0,
        left: x ?? 0,
        maxWidth
      }} initial={{
        opacity: 0,
        scale: 0.92,
        y: -8
      }} animate={{
        opacity: 1,
        scale: 1,
        y: 0
      }} exit={{
        opacity: 0,
        scale: 0.92,
        y: -8
      }} transition={{
        duration: 0.16,
        ease: "easeOut"
      }} role="dialog" aria-label={ariaLabel}>
              <div className={clsx(styles.balloonContent, isMultiline && styles.multiline)}>
                <span className={clsx(styles.balloonIcon, getBalloonIconVariant())}>
                  {Icon && <Icon size={20} color="currentColor" />}
                </span>

                <p ref={messageRef} className={styles.message}>
                  {message}
                </p>
              </div>
            </motion.div>}
        </AnimatePresence>, document.body)}
    </div>;
};
export default InfoMessageBalloon;