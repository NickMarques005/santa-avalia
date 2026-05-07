import styles from './AppCoin.module.scss';
import images from '@/shared/utils/ui/images/images';

interface AppCoinProps {
  size: number;
}

const AppCoin = ({ size }: AppCoinProps) => (
  <div
    className={styles.coin}
    aria-label="SantaAvalia"
    style={{ '--coin-size': `${size}px` } as React.CSSProperties}
  >
    {/* face principal */}
    <div className={styles.coinFace}>
      <div className={styles.coinHighlight} />
      <div className={styles.coinHighlightSecondary} />
      <div className={styles.coinReflection} />
      <div className={styles.coinIcon}>
        <img
          src={images.generic_images.logo.santaavalia_icon_outline_white}
          alt="SantaAvalia"
          className={styles.coinImg}
          style={{ width: `${size * 0.44}px`, height: `${size * 0.44}px` }}
        />
      </div>
    </div>
  </div>
);

export default AppCoin;