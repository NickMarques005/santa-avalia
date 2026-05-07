import { motion }          from 'framer-motion';
import { LuArrowLeftRight } from 'react-icons/lu';
import styles              from './ExchangePillContainer.module.scss';
import GoogleCoin          from './components/GoogleCoin';
import AppCoin             from './components/AppCoin';
import { useExchangeCoins } from './hooks/useExchangeCoins';
import { ExchangePillContainerProps } from './types';

const ExchangePillContainer = ({ coinSize = 92 }: ExchangePillContainerProps) => {
    const {
        swapped,
        googleTargetX,
        appTargetX,
        trackWidth,
        spring,
    } = useExchangeCoins({ coinSize });

    return (
        <div
            className={styles.pill}
            style={{
                '--coin-size':   `${coinSize}px`,
                '--track-width': `${trackWidth}px`,
            } as React.CSSProperties}
        >
            <div className={styles.track}>
                <motion.div
                    className={styles.coinSlot}
                    animate={{ x: googleTargetX }}
                    transition={spring}
                    style={{ zIndex: swapped ? 1 : 2 }}
                >
                    <GoogleCoin size={coinSize} />
                </motion.div>

                <div className={styles.exchangeCenter}>
                    <div className={styles.exchangeIcon}>
                        <LuArrowLeftRight strokeWidth={2.5} />
                    </div>
                </div>

                <motion.div
                    className={styles.coinSlot}
                    animate={{ x: appTargetX }}
                    transition={spring}
                    style={{ zIndex: swapped ? 2 : 1 }}
                >
                    <AppCoin size={coinSize} />
                </motion.div>
            </div>
        </div>
    );
};

export default ExchangePillContainer;