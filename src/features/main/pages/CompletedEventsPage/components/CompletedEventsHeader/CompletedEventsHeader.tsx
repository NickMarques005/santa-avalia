import React from 'react';
import styles from './CompletedEventsHeader.module.scss';
import { CompletedEventsHeaderProps } from './types';
import images from '@/shared/utils/ui/images/images';

const CompletedEventsHeader: React.FC<CompletedEventsHeaderProps> = ({
    title,
    subtitle,
    actions
}) => {
    return (
        <header className={styles.headerBackground}>
            <div className={styles.imgBackground} aria-hidden="true">
                <div className={styles.imgBackground__inner}>
                    <img src={images.main_images.illustration.public_next_event_background_illustration} loading="lazy" alt={"Imagem de fundo do header de eventos pendentes"} />
                </div>
            </div>

            <div className={styles.headerInner}>
                <div className={styles.headerInfoContainer}>
                    <div className={styles.header} role="region" aria-label={title}>
                        <div className={styles.textContent}>
                            <h1 className={styles.title}>{title}</h1>
                            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                        </div>

                        {actions && <div className={styles.actions}>{actions}</div>}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default CompletedEventsHeader;