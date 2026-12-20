import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { useInView } from "framer-motion";
import styles from "./CtaWaterSurface.module.scss";

const WaterCanvas = lazy(() => import("./WaterCanvas"));

// Movimento reduzido ou economia de dados: fica só o degradê estático
const prefersStatic = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData);
};

// Superfície do mar vista de baixo, no topo da CTA. O shader entra por cima de
// um degradê em CSS, que também é o fallback (sem WebGL2, context lost etc.)
const CtaWaterSurface = () => {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(surfaceRef, { once: true, margin: "100% 0px 100% 0px" });
  const [canAnimate] = useState(() => !prefersStatic());
  const [hasFailed, setHasFailed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const handleReady = useCallback(() => setIsReady(true), []);
  const handleFail = useCallback(() => setHasFailed(true), []);
  const showShader = canAnimate && !hasFailed;

  return (
    <div ref={surfaceRef} className={styles.surface} aria-hidden="true">
      <div className={styles.media} data-ready={showShader && isReady}>
        <div className={styles.fallback} />
        {showShader && isNear && (
          <Suspense fallback={null}>
            <WaterCanvas onReady={handleReady} onFail={handleFail} />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default CtaWaterSurface;
