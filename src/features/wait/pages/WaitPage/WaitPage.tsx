import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppLoaderBox from "@/shared/components/feedback/loader/AppLoaderBox";
import styles from "./WaitPage.module.scss";
import { useUserRouteVerification } from "@/app/contexts/global/user/UserRouteVerificationContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const WaitPage = () => {
  const { isMobileLargeDown } = useResponsive();
  const { variant, message, status } = useUserRouteVerification();
  const isAdmin = variant === "admin";

  const prevVariantRef = useRef(variant);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const prev = prevVariantRef.current;

    if (prev !== variant) {
      if (prev === "default" && variant === "admin") {
        setIsTransitioning(true);
        // Duração total da transição: 1.2s
        const timer = setTimeout(() => setIsTransitioning(false), 1200);
        prevVariantRef.current = variant;
        return () => clearTimeout(timer);
      }
      prevVariantRef.current = variant;
    }
  }, [variant]);

  const loaderSize = isMobileLargeDown ? 200 : 280;

  return (
    <div className={styles.waitContainer}>
      {/* Background default */}
      <motion.div
        className={styles.backgroundLayer}
        initial={{ opacity: isAdmin ? 0 : 1 }}
        animate={{ opacity: isAdmin ? 0 : 1 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at center, #46151b, #2c111c 60%, #1a0c13 100%)",
        }}
      />

      {/* Background admin */}
      <motion.div
        className={styles.backgroundLayer}
        initial={{ opacity: isAdmin ? 1 : 0 }}
        animate={{ opacity: isAdmin ? 1 : 0 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle at center, #0a1929, #0d2340 60%, #071525 100%)",
        }}
      />

      {/* Flash de transição: breve pulso de luz ao trocar para admin */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className={styles.transitionFlash}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.18, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, times: [0, 0.3, 1], ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      {/* Loader com scale suave ao entrar em admin */}
      <motion.div
        className={styles.waitIconWrapper}
        animate={
          isTransitioning
            ? {
                scale: [1, 0.88, 1.04, 1],
                filter: ["brightness(1)", "brightness(1.6)", "brightness(1)"],
              }
            : { scale: 1, filter: "brightness(1)" }
        }
        transition={
          isTransitioning
            ? { duration: 1.0, times: [0, 0.35, 0.7, 1], ease: "easeInOut" }
            : { duration: 0.4 }
        }
      >
        <AppLoaderBox size={loaderSize} variant={variant} />
      </motion.div>

      <AnimatePresence mode="wait">
        {status === "verifying" && (
          <motion.p
            key={variant}
            className={`${styles.message} ${isAdmin ? styles.adminMessage : ""}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {message}
            <span className={styles.dot}>.</span>
            <span className={styles.dot}>.</span>
            <span className={styles.dot}>.</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WaitPage;
