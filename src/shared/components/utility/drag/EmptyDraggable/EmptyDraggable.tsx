import React from "react";
import { motion } from "framer-motion";
import { LuMove } from "react-icons/lu";
import DropBackground from "../DropBackground";
import styles from "./EmptyDraggable.module.scss";
import { EmptyDraggableProps } from "./types";

// Placeholder pra um droppable vazio — composição em cima de DropBackground
// (fundo tracejado animado já genérico) em vez de reimplementar o visual.
const EmptyDraggable: React.FC<EmptyDraggableProps> = ({
  title = "Arraste itens aqui",
  description,
  icon: Icon = LuMove,
  color,
  size = "default",
  className,
}) => (
  <DropBackground size={size} color={color} className={className}>
    <div className={styles.hint}>
      <motion.div
        className={styles.iconWrap}
        whileHover={{ scale: 1.06 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Icon size={size === "large" ? 30 : 24} />
      </motion.div>
      <h2 className={styles.title}>{title}</h2>
      {description && <span className={styles.description}>{description}</span>}
    </div>
  </DropBackground>
);

export default EmptyDraggable;
