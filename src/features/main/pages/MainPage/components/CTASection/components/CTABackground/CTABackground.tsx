import styles from './CTABackground.module.scss';
import { BUBBLES } from '../../constants/bubbles';

// Fundo da CTA, de trás para frente: degradê de profundidade + grão e
// microbolhas na metade de baixo
const CTABackground = () => {
  return (
    <div className={styles.background} aria-hidden="true">
      <div className={styles.bubbles}>
        {BUBBLES.map((style, index) => (
          <span key={index} className={styles.bubble} style={style} />
        ))}
      </div>
    </div>
  );
};

export default CTABackground;
