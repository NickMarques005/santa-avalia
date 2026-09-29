import { useEffect, useState } from "react";

const REFRESH_INTERVAL_MS = 60_000;

// Instante único de "agora" compartilhado por badge/filtro/stats desta
// página — evita que cada consumidor calcule seu próprio `new Date()` e
// discorde sobre o status de uma sessão no mesmo render. Atualiza a cada
// minuto: granularidade suficiente pra transição de status de sessão
// (ver getSessionStatus.helper.ts).
export function useSessionsNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return now;
}

export default useSessionsNow;
