import images from '@/shared/utils/ui/images/images';
import styles from './CTASection.module.scss';
import { CTASectionProps } from './types';
import { AnimatePresence, motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const CTASection = ({ handleStartApp }: CTASectionProps) => {
    const [typedText, setTypedText] = useState('');
    const [showOutline, setShowOutline] = useState(false);
    const [pulseKey, setPulseKey] = useState(0);

    const controls = useAnimation();
    const outlineControls = useAnimation();
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.4 });

    const fullText = 'Conecte, Avalie';

    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [isInView, controls]);

    // Typing effect sincronizado
    useEffect(() => {
        if (!isInView) {
            setTypedText('');
            return;
        }

        const initialDelay = 1000; // delay da máscara
        const baseTypingInterval = 80;
        const pauseAfterComma = 1000;

        let i = 0;
        let interval: ReturnType<typeof setInterval>;

        const timeout = setTimeout(() => {
            interval = setInterval(() => {
                const currentChar = fullText[i];
                i++;
                setTypedText(fullText.slice(0, i));

                if (currentChar === ',') {
                    clearInterval(interval);
                    setTimeout(() => {
                        if (i < fullText.length) {
                            interval = setInterval(() => {
                                i++;
                                setTypedText(fullText.slice(0, i));
                                if (i === fullText.length) {
                                    clearInterval(interval);
                                    setShowOutline(true);
                                }
                            }, baseTypingInterval);
                        }
                    }, pauseAfterComma);
                }

                if (i === fullText.length) {
                    clearInterval(interval);
                    setShowOutline(true);
                }
            }, baseTypingInterval);
        }, initialDelay);

        return () => {
            clearTimeout(timeout);
            if (interval) clearInterval(interval);
        };
    }, [isInView, fullText]);

    useEffect(() => {
        if (showOutline) {
            outlineControls.start({
                opacity: 0.4,
                y: 25, // leve descida animada
                x: -5,
                transition: { delay: 0.3, duration: 0.8, ease: 'easeOut' },
            });
        }
    }, [showOutline, outlineControls]);

    return (
        <motion.section
            ref={sectionRef}
            className={styles.container}
            initial="hidden"
            animate={controls}
        >
            <motion.div
                className={styles.backgroundContainer}
                variants={{
                    hidden: { x: '-100%' },
                    visible: {
                        x: 0,
                        transition: { duration: 0.8, ease: 'easeOut' },
                    },
                }}
            >
                <AnimatePresence>
                    <motion.div
                        key={pulseKey}
                        className={styles.pulseEffect}
                        initial={{ scale: 0.3, opacity: 0.15 }}
                        animate={{ scale: 8, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                    />
                </AnimatePresence>
                <motion.div
                    className={styles.glowTop}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 2.2,
                        duration: 1.5,
                        ease: 'easeOut',
                    }}
                />
                {/* Outline animado */}
                <motion.h2
                    className={styles.outlineText}
                    animate={outlineControls}
                    initial={{ opacity: 0, y: 0 }}
                >
                    {typedText}
                </motion.h2>

                {/* Texto preenchido + cursor */}
                <h2 className={styles.backgroundText}>
                    {typedText}
                    <span className={styles.cursor}>|</span>
                </h2>
            </motion.div>

            <div className={styles.wrapper}>
                <motion.img
                    src={images.main_images.illustration.main_page_cta_illustration}
                    alt="imagem-santa-avalia-cta"
                    className={styles.image}
                    variants={{
                        hidden: { opacity: 0, scale: 0.95 },
                        visible: {
                            opacity: 1,
                            scale: 1,
                            transition: {
                                delay: 2.2, // após mask + metade do typing
                                duration: 1,
                                ease: 'easeOut',
                            },
                        },
                    }}
                />

                <motion.button
                    className={styles.ctaButton}
                    onClick={handleStartApp}
                    variants={{
                        hidden: { 
                            opacity: 0,
                            pointerEvents: "none"
                         },
                        visible: {
                            opacity: 1,
                            pointerEvents: "auto",
                            transition: {
                                delay: 3.8,
                                duration: 0.8,
                                ease: 'easeOut',
                            },
                        },
                    }}
                    onHoverStart={() => setPulseKey(prev => prev + 1)}
                    whileHover={{
                        scale: 1.04,
                        borderRadius: '40px',
                        boxShadow: '0 5px 60px rgba(255, 0, 0, 0.2)',
                        transition: { type: 'spring', stiffness: 200, damping: 18 },
                    }}
                    whileTap={{ scale: 0.98 }}
                >
                    Começar Agora
                </motion.button>
            </div>
        </motion.section>
    );
};

export default CTASection;
