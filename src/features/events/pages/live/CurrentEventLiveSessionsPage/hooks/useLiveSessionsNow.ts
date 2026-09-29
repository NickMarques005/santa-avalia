import { useEffect, useState } from "react";

const REFRESH_INTERVAL_MS = 30_000;

// Instante único de "agora" pra esta página (linha do "Agora" na régua,
// estado ao vivo dos cards) — atualiza a cada 30s, granularidade suficiente
// pra uma linha do tempo em horas sem re-renderizar a cada segundo.
export function useLiveSessionsNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return now;
}

export default useLiveSessionsNow;
