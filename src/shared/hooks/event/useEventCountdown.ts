import useCountdown from "@/shared/hooks/time/countdown/useCountdown";
import { CountdownMode, CountdownResult } from "@/shared/types/time/countdown.types";

export type EventCountdownResult = {
  mode: CountdownMode;
  countdown?: CountdownResult;
};

export default function useEventCountdown(
  startDate?: string | Date | null,
  endDate?: string | Date | null
): EventCountdownResult {
  const startMs = startDate
    ? (typeof startDate === "string" ? Date.parse(startDate) : (startDate as Date).getTime())
    : null;
  const endMs = endDate
    ? (typeof endDate === "string" ? Date.parse(endDate) : (endDate as Date).getTime())
    : null;

  const now = Date.now();

  const targetForStart = startMs && now < startMs ? startMs : null;
  const targetForEnd = !targetForStart && endMs && now < endMs ? endMs : null;

  const countdown = useCountdown(targetForStart ?? targetForEnd ?? null);

  if (targetForStart) return { mode: "untilStart", countdown };
  if (targetForEnd) return { mode: "untilEnd", countdown };
  if (!startMs && !endMs) return { mode: "none" };
  return { mode: "finished", countdown };
}