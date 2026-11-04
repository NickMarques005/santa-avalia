import React, { useState } from "react";
import { AnimatePresence, motion, type Transition } from "framer-motion";

interface LiveHeaderCollapseProps {
  show: boolean;
  axis: "width" | "height" | "both";
  transition: Transition;
  className?: string;
  children: React.ReactNode;
}

// Aparece/some colapsando a largura ou a altura (+ fade). O overflow só é
// cortado durante a animação — em repouso fica visível pra não clipar a
// sombra/blur da cápsula de ações.
const LiveHeaderCollapse: React.FC<LiveHeaderCollapseProps> = ({
  show,
  axis,
  transition,
  className,
  children,
}) => {
  const [clip, setClip] = useState(false);
  const axes = axis === "both" ? (["width", "height"] as const) : [axis];
  const collapsed = { ...Object.fromEntries(axes.map((a) => [a, 0])), opacity: 0 };
  const open = { ...Object.fromEntries(axes.map((a) => [a, "auto"])), opacity: 1 };

  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          className={className}
          style={{ overflow: clip ? "hidden" : "visible" }}
          initial={collapsed}
          animate={open}
          exit={collapsed}
          transition={transition}
          onAnimationStart={() => setClip(true)}
          onAnimationComplete={() => setClip(false)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LiveHeaderCollapse;
