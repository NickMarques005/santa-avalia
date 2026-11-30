import type { WaterLayout, WaterTuning } from "./components/CtaWaterSurface";

// Ajustes do playground /dev/cta-section; fora dele fica tudo no padrão
export interface CTATuning {
    // Congela as animações CSS e o shader da superfície (screenshots)
    frozenTime?: number;
    water?: Partial<WaterTuning>;
    waterLayout?: WaterLayout;
}

export interface CTASectionProps {
    handleStartApp: () => void;
    tuning?: CTATuning;
}
