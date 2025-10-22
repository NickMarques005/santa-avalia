import React from "react";
import styles from "./FormCustomWrapper.module.scss";
import { FormCustomWrapperProps } from "./types";

const FormCustomWrapper: React.FC<FormCustomWrapperProps> = ({ children, className = "", padding }) => {
    const style = padding ? { padding } : undefined;

    return (
        <div className={`${styles.formCustomWrapper} ${className}`} style={style}>
            {children}
        </div>
    );
};


export default FormCustomWrapper;