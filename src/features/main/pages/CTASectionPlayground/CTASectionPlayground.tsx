import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
// Mesmo layout dos outros playgrounds (todos só existem em DEV)
import styles from "../FormsIllustrationPlayground/FormsIllustrationPlayground.module.scss";
import CTASection from "@/features/main/pages/MainPage/components/CTASection";
import { WATER_DEFAULTS } from "@/features/main/pages/MainPage/components/CTASection/components/CtaWaterSurface/constants";
import type { WaterLayout, WaterTuning } from "@/features/main/pages/MainPage/components/CTASection/components/CtaWaterSurface";

// Referência opcional: coloque a mockup em public/__dev para sobrepor (não versionar)
const REFERENCE_SRC = "/__dev/cta-mockup.png";

// Sliders numéricos da superfície do mar
const WATER_SLIDERS: { key: Exclude<keyof WaterTuning, "color">; label: string; min: number; max: number; step: number }[] = [
  { key: "speed", label: "Velocidade", min: 0, max: 2, step: 0.05 },
  { key: "scale", label: "Escala", min: 0.3, max: 3, step: 0.05 },
  { key: "intensity", label: "Intensidade", min: 0, max: 2, step: 0.05 },
];

// Sliders do layout da superfície (px); valores iniciais = padrões em 1882px
const LAYOUT_SLIDERS: { key: "bleedTop" | "fadeX" | "maxWidth"; label: string; min: number; max: number }[] = [
  { key: "bleedTop", label: "Sangria topo", min: 0, max: 400 },
  { key: "fadeX", label: "Fade lateral", min: 100, max: 700 },
  { key: "maxWidth", label: "Largura máx.", min: 1600, max: 3200 },
];
const LAYOUT_DEFAULTS = { bleedTop: 240, fadeX: 376, maxWidth: 2800, outline: false };

// Playground da CTA (só em DEV): mockup por cima em opacidade ajustável e
// controles do shader da superfície.
// Query: ?overlay=0..1&t=2.5 (congela as animações)&bare=1
const CTASectionPlayground = () => {
  const [params] = useSearchParams();
  const [overlay, setOverlay] = useState(Number(params.get("overlay") ?? 0));
  const [water, setWater] = useState<WaterTuning>(WATER_DEFAULTS);
  // Só vira override depois que o slider é mexido (até lá, padrões do CSS)
  const [waterLayout, setWaterLayout] = useState<WaterLayout>({});
  const isBare = params.get("bare") === "1";
  const frozenParam = params.get("t");
  const frozenTime = frozenParam === null ? undefined : Number(frozenParam);

  const tuning = useMemo(() => ({ frozenTime, water, waterLayout }), [frozenTime, water, waterLayout]);

  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <CTASection handleStartApp={() => undefined} tuning={tuning} />
        {overlay > 0 && (
          <img className={styles.reference} src={REFERENCE_SRC} alt="" style={{ opacity: overlay }} />
        )}
      </div>

      {!isBare && (
        <aside className={styles.controls}>
          <label className={styles.row}>
            Referência {overlay.toFixed(2)}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={overlay}
              onChange={(event) => setOverlay(Number(event.target.value))}
            />
          </label>
          {WATER_SLIDERS.map(({ key, label, min, max, step }) => (
            <label key={key} className={styles.row}>
              {label} {water[key].toFixed(2)}
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={water[key]}
                onChange={(event) => setWater((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
              />
            </label>
          ))}
          <label className={styles.row}>
            Cor
            <input
              type="color"
              value={water.color}
              onChange={(event) => setWater((prev) => ({ ...prev, color: event.target.value }))}
            />
          </label>
          {LAYOUT_SLIDERS.map(({ key, label, min, max }) => {
            const value = waterLayout[key] ?? LAYOUT_DEFAULTS[key];
            return (
              <label key={key} className={styles.row}>
                {label} {waterLayout[key] === undefined ? "auto" : `${value}px`}
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={10}
                  value={value}
                  onChange={(event) => setWaterLayout((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
                />
              </label>
            );
          })}
          <label className={styles.row}>
            Contorno do canvas
            <input
              type="checkbox"
              checked={Boolean(waterLayout.outline)}
              onChange={(event) => setWaterLayout((prev) => ({ ...prev, outline: event.target.checked }))}
            />
          </label>
        </aside>
      )}
    </div>
  );
};

export default CTASectionPlayground;
