import React from 'react';
import styles from './SessionLoader.module.scss';
import images from '@/shared/utils/ui/images/images';
import { SessionLoaderProps } from './types';

const SessionLoader: React.FC<SessionLoaderProps> = ({
  size = 160,
  message = 'Verificando sessão',
  showMessage = true,
}) => {
  const logoSrc = images.generic_images.logo.santaavalia_icon_outline_white;

  return (
    <div className={styles.mainWrapper}>
      <div
        className={styles.circleWrapper}
        style={{ width: size, height: size }}
      >
        <div className={styles.glowBorder}></div>
        <div className={styles.circle}>
          <div className={styles.innerContent}>
            <img
              src={logoSrc}
              alt="Santa Avalia Logo"
              className={styles.logoImage}
            />
          </div>
        </div>
      </div>

      {showMessage && (
        <p className={styles.message}>
          {message}
          <span className={styles.dot}>.</span>
          <span className={styles.dot}>.</span>
          <span className={styles.dot}>.</span>
        </p>
      )}
    </div>
  );
};

export default SessionLoader;
