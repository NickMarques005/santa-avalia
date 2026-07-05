import { useEffect } from "react";

const usePreloadImages = (urls: string[]) => {
  useEffect(() => {
    urls.forEach((url) => {
      if (!url) return;
      const img = new Image();
      img.src = url;
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
};

export default usePreloadImages;