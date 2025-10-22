import React from 'react';
import styles from './CompletedEventsHeader.module.scss';
import { CompletedEventsHeaderProps } from './types';

const CompletedEventsHeader: React.FC<CompletedEventsHeaderProps> = ({
    title,
    subtitle,
    actions
}) => {
    return (
        <div className={styles.header} role="region" aria-label={title}>
            <div className={styles.textContent}>
                <h1 className={styles.title}>{title}</h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>

            {actions && <div className={styles.actions}>{actions}</div>}
        </div>
    );
};

export default CompletedEventsHeader;