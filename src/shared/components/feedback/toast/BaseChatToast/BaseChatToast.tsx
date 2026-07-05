import { motion } from "framer-motion";
import React from "react";
import styles from "./BaseChatToast.module.scss";
import clsx from "clsx";
import { BaseChatToastProps } from "./types";

const BaseChatToast: React.FC<BaseChatToastProps> = ({ visible, children, onClick }) => {
    return (
        <motion.div
            className={clsx(styles.chatToastContainer, { [styles.hidden]: !visible })}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            role="alert"
            aria-live="polite"
            onClick={onClick}
        >
            {children}
        </motion.div>
    );
};

export default BaseChatToast;
