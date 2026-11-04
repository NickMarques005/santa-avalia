import { useEffect, useState } from "react";

/**
 * "Agora" em ms que se atualiza a cada `intervalMs` (default 60s) — pra rótulos
 * relativos ("começa em 12 dias") que não precisam do tick por segundo do
 * useCountdown. Só o componente que chama re-renderiza.
 */
export default function useNow(intervalMs = 60_000): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}
