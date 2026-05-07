import React from "react";
import { TooltipEntry } from "@/shared/types/components/tooltip.types";
import { ChartTooltipProps } from "./types";
import styles from "./ChartTooltip.module.scss";

const ChartTooltip: React.FC<ChartTooltipProps> = ({
    active,
    payload,
    label,
    formatEntry,
}) => {
    if (!active || !payload?.length) return null;

    const entries: TooltipEntry[] = payload.map((p) =>
        formatEntry
            ? formatEntry(p)
            : { label: p.name, value: p.value, color: p.color ?? p.fill }
    );

    return (
        <div className={styles.chartTooltipContainer}>
            {label && (
                <p style={{ margin: "0 0 4px", color: "#6b7280", fontWeight: 500 }}>
                    {label}
                </p>
            )}
            {entries.map((entry, i) => (
                <p
                    key={i}
                    style={{ margin: "2px 0 0", display: "flex", alignItems: "center", gap: 6 }}
                >
                    {entry.color && (
                        <span
                            style={{
                                display: "inline-block",
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: entry.color,
                                flexShrink: 0,
                            }}
                        />
                    )}
                    <span style={{ color: "#374151", fontWeight: 700 }}>{entry.value}</span>
                    <span style={{ color: "#9ca3af", fontWeight: 400 }}>{entry.label}</span>
                </p>
            ))}
        </div>
    );
};

export default ChartTooltip;