import React from 'react';
import styles from './BaseLoaderBox.module.scss';
import type { BaseLoaderBoxProps } from './types';
import videos from '@/shared/utils/ui/videos/videos';

const BaseLoaderBox: React.FC<BaseLoaderBoxProps> = ({
    showMessage = true,
    message = 'Carregando',
    size = 160,
    variant = 'default',
}) => {

    const loadingAnimation = videos.loading.loading_animation;

    return (
        <div className={styles.loaderContainer}>
            <div className={styles.circleWrapper} style={{ width: size, height: size }}>
                <div className={styles.glowBorder}></div>
                <div className={styles.circle}>
                    <div className={styles.innerContent}>
                        <video
                            className={styles.loadingAnimation}
                            autoPlay
                            muted
                            loop
                            playsInline
                        >
                            <source src={loadingAnimation} type="video/webm" />
                            Seu navegador não suporta vídeo.
                        </video>
                    </div>
                </div>
            </div>
            {showMessage && (
                <p className={`${styles.message} ${variant === 'white' ? styles.whiteMessage : ''}`}>
                    {message}
                    <span className={styles.dot}>.</span>
                    <span className={styles.dot}>.</span>
                    <span className={styles.dot}>.</span>
                </p>
            )}
        </div>
    );
};

export default BaseLoaderBox;