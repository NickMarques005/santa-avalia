// eventPathAnimations.ts
import type { Variants } from 'framer-motion';

// ─── Phase A: intro stagger ───────────────────────────────────────────────────

export const CARD_STAGGER_MS       = 130;
export const CARD_SPRING_SETTLE_MS = 520;
export const INTRO_TOTAL_MS        = 3 * CARD_STAGGER_MS + CARD_SPRING_SETTLE_MS;

// ─── Phase B: power-on (overlaps A) ──────────────────────────────────────────

export const PHASE_B_OFFSET_MS = Math.round(INTRO_TOTAL_MS * 0.4);
export const POWER_ON_STEP_MS  = 340;
export const CONNECTOR_ANIM_MS = 320;

// ─── Phase C: wave loop ───────────────────────────────────────────────────────

export const WAVE_STEP_DELAY_MS  = 280;
export const WAVE_LOOP_PAUSE_MS  = 2400;
export const SPHERE_WAVE_RISE_S  = 0.30;
export const SPHERE_WAVE_DECAY_S = 1.10;
export const CONNECTOR_WAVE_MS   = WAVE_STEP_DELAY_MS + 60;

// ─── Sphere shadow tokens ─────────────────────────────────────────────────────

export const SPHERE_SHADOW_OFF =
    '0 0 0 1.5px rgba(255,47,68,0.15), 0 4px 20px rgba(0,0,0,0.60)';
export const SPHERE_SHADOW_IDLE =
    '0 0 0 1.5px rgba(255,47,68,0.50), 0 0 22px 5px rgba(255,47,68,0.38), 0 4px 24px rgba(0,0,0,0.50)';
export const SPHERE_SHADOW_PEAK =
    '0 0 0 2.5px rgba(244, 88, 109, 0.98), 0 0 52px 20px rgba(255,47,68,0.92), 0 0 96px 30px rgba(255,47,68,0.48), 0 4px 24px rgba(0,0,0,0.50)';

// ─── Sphere brightness tokens ─────────────────────────────────────────────────
// Animating CSS filter:brightness() is the correct way to brighten a sphere
// whose background is a radial-gradient (can't interpolate gradient colors
// directly). Framer Motion animates the filter property smoothly.

/** Normal powered-on state — no brightness boost */
export const SPHERE_BRIGHTNESS_IDLE = 'brightness(1)';
/** At wave peak — sphere surface visibly brightens/lights up */
export const SPHERE_BRIGHTNESS_PEAK = 'brightness(1.5)';
/** Before power-on — slightly dimmed */
export const SPHERE_BRIGHTNESS_OFF  = 'brightness(0.6)';

// ─── Ring shadow tokens ───────────────────────────────────────────────────────

export const RING_SHADOW_IDLE = '0 0 0px 0px rgba(255,47,68,0.00)';
export const RING_SHADOW_PEAK = '0 0 22px 9px rgba(255,47,68,0.80)';

// ─── Icon sizes ───────────────────────────────────────────────────────────────

export const ICON_SIZE_BASE = 28;
export const ICON_SIZE_PEAK = 32;

// ─── Framer variants ──────────────────────────────────────────────────────────

export const containerVariants: Variants = {
    hidden:  {},
    visible: {
        transition: {
            staggerChildren: CARD_STAGGER_MS / 1000,
            delayChildren:   0.06,
        },
    },
};

export const itemVariants: Variants = {
    hidden:  { opacity: 0, y: 44 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 300, damping: 17, mass: 0.85 },
    },
};