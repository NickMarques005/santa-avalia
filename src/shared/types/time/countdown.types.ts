export type CountdownResult = {
  totalMs?: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
};

export type CountdownMode = "untilStart" | "untilEnd" | "finished" | "none";
