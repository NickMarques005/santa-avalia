import React from 'react';
import styles from './NextEventsHeader.module.scss';
import { NextEventsHeaderProps } from './types';

const NextEventsHeader: React.FC<NextEventsHeaderProps> = ({ title, subtitle, actions }) => {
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

export default NextEventsHeader;