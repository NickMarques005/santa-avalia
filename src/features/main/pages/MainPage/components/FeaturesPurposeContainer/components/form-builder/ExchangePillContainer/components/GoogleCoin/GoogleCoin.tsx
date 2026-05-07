import { FcGoogle } from 'react-icons/fc';
import styles from './GoogleCoin.module.scss';

interface GoogleCoinProps {
  size: number;
}

const GoogleCoin = ({ size }: GoogleCoinProps) => (
  <div
    className={styles.coin}
    aria-label="Google Forms"
    style={{ '--coin-size': `${size}px` } as React.CSSProperties}
  >
    {/* face principal */}
    <div className={styles.coinFace}>
      <div className={styles.coinHighlight} />
      <div className={styles.coinHighlightSecondary} />
      <div className={styles.coinReflection} />
      <div className={styles.coinIcon}>
        <FcGoogle style={{ width: `${size * 0.42}px`, height: `${size * 0.42}px` }} />
      </div>
    </div>
  </div>
);

export default GoogleCoin;