import { createContext } from "react";
import { ResponseVideoPlaybackContextValue } from "./types";

export const ResponseVideoPlaybackContext = createContext<ResponseVideoPlaybackContextValue | null>(null);

ResponseVideoPlaybackContext.displayName = "ResponseVideoPlaybackContext";
