import { useMemo } from "react";
import { useParams } from "react-router-dom";

export const useViewedProfileRouteParam = () => {
  const params = useParams<{ username?: string }>();
  const raw = params.username;

  const decoded = useMemo(() => {
    if (!raw) return null;
    const v = raw.startsWith("@") ? raw.slice(1) : raw;
    try {
      return decodeURIComponent(v);
    } catch {
      return v;
    }
  }, [raw]);

  const needsAtPrefix = !!raw && !raw.startsWith("@");

  return { raw: raw ?? null, decodedUsername: decoded, needsAtPrefix };
};

export default useViewedProfileRouteParam;