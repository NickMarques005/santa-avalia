// Evento mostrado nas fileiras; `slug` null = mock (card não clicável)
export interface ShowcaseEvent {
  id: string;
  name: string;
  imageUrl: string | null;
  slug: string | null;
}

export type ShowcaseSlot =
  | { kind: "event"; key: string; event: ShowcaseEvent; tone: number }
  | { kind: "ghost"; key: string };

export type MarqueeDirection = "left" | "right";

export interface EventMarqueeProps {
  onStart: () => void;
}

export interface EventMarqueeRowProps {
  slots: ShowcaseSlot[];
  direction: MarqueeDirection;
  index: number;
  onStart: () => void;
}

export interface ShowcaseCardProps {
  event: ShowcaseEvent;
  tone: number;
  focusable: boolean;
}

export interface GhostCardProps {
  focusable: boolean;
  onStart: () => void;
}
