import styles from "./GenericLoader.module.scss";
import { motion } from "framer-motion";

export default function GenericLoader() {
  return <motion.div
      className={styles.loader}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    />;
}