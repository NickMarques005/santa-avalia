import { useEffect, useState } from "react";

const useVideoPreload = (src: string | string[]): boolean => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sources = Array.isArray(src) ? src : [src];
    let resolved = 0;

    const videos = sources.map((source) => {
      const video = document.createElement("video");
      video.src = source;
      video.muted = true;
      video.preload = "auto";

      const onReady = () => {
        resolved += 1;
        if (resolved === sources.length) setReady(true);
      };

      video.addEventListener("canplaythrough", onReady, { once: true });
      video.load();

      return { video, onReady };
    });

    return () => {
      videos.forEach(({ video, onReady }) => {
        video.removeEventListener("canplaythrough", onReady);
      });
    };
  }, []);

  return ready;
};

export default useVideoPreload;
