import React from "react";
import clsx from "clsx";
import styles from "./CustomControlRow.module.scss";
import { CustomControlRowProps } from "./types";
import BaseDivider from "../../../primitives/divider/BaseDivider";

const CustomControlRow: React.FC<CustomControlRowProps> = ({
    id,
    label,
    description,
    control,
    className,
    compact = false,
    hasDivider = false
}) => {
    return (
        <>
            <div className={clsx(styles.row, className, compact && styles.compact)} data-row-id={id}>
                <div className={styles.left}>
                    <div className={styles.label} id={id ? `${id}-label` : undefined}>
                        {label}
                    </div>
                    {description && <div className={styles.description}>{description}</div>}
                </div>

                <div className={styles.right} aria-labelledby={id ? `${id}-label` : undefined}>
                    {control}
                </div>
            </div>
            {hasDivider && <BaseDivider margin={"0"} />}
        </>
    );
};

export default CustomControlRow;