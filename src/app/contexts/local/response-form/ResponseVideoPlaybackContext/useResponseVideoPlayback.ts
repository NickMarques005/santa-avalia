import { useContext } from "react";
import { ResponseVideoPlaybackContext } from "./ResponseVideoPlaybackContext";

/** `null` fora de um provider: o bloco de vídeo mostra só o cartão, sem reprodução. */
export const useResponseVideoPlayback = () => useContext(ResponseVideoPlaybackContext);
