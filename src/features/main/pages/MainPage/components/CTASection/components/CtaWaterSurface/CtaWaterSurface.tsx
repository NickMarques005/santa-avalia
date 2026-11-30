import { lazy, Suspense, useCallback, useMemo, useRef, useState, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import styles from "./CtaWaterSurface.module.scss";
import { WATER_DEFAULTS } from "./constants";
import type { CtaWaterSurfaceProps } from "./types";

const WaterCanvas = lazy(() => import("./WaterCanvas"));

// Movimento reduzido ou economia de dados: fica só o degradê estático
const prefersStatic = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData);
};

// Superfície do mar vista de baixo, no topo da CTA. O shader entra por cima de
// um degradê em CSS, que também é o fallback (sem WebGL2, context lost etc.)
const CtaWaterSurface = ({ tuning, layout, frozenTime }: CtaWaterSurfaceProps) => {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const isNear = useInView(surfaceRef, { once: true, margin: "100% 0px 100% 0px" });
  const [canAnimate] = useState(() => !prefersStatic());
  const [hasFailed, setHasFailed] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const handleReady = useCallback(() => setIsReady(true), []);
  const handleFail = useCallback(() => setHasFailed(true), []);
  const waterTuning = useMemo(() => ({ ...WATER_DEFAULTS, ...tuning }), [tuning]);
  const showShader = canAnimate && !hasFailed;
  const layoutStyle = {
    ...(layout?.bleedTop !== undefined && { "--surface-bleed-top": `${layout.bleedTop}px` }),
    ...(layout?.maxWidth !== undefined && { "--surface-max-width": `${layout.maxWidth}px` }),
  } as CSSProperties;

  return (
    <div
      ref={surfaceRef}
      className={styles.surface}
      style={layoutStyle}
      data-outline={Boolean(layout?.outline)}
      aria-hidden="true"
    >
      <div className={styles.media} data-ready={showShader && isReady}>
        <div className={styles.fallback} />
        {showShader && isNear && (
          <Suspense fallback={null}>
            <WaterCanvas
              tuning={waterTuning}
              frozenTime={frozenTime}
              fadeX={layout?.fadeX}
              onReady={handleReady}
              onFail={handleFail}
            />
          </Suspense>
        )}
      </div>
    </div>
  );
};

export default CtaWaterSurface;
