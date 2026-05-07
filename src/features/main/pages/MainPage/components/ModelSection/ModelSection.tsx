import videos from "@/shared/utils/ui/videos/videos";
import styles from "./ModelSection.module.scss";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const ModelSection = () => {
  const modelSectionVideo = videos.main.main_page_idle_animation;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current; // Garantia de que o vídeo existe antes de tentar acessar suas propriedades
    if (!video) return;

    const tryPlay = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Autoplay bloqueado — silencia o erro, o loop vai tentar novamente
        });
      }
    };

    // Retoma quando a tab volta a ficar visível
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") tryPlay();
    };

    // Retoma quando o vídeo entra no viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) tryPlay(); // Tenta retomar quando o vídeo entra na tela
      },
      { threshold: 0.1 },
    );

    document.addEventListener("visibilitychange", handleVisibilityChange); // Retoma quando a tab volta a ficar visível
    observer.observe(video); // Começa a observar o vídeo para retomar quando entrar no viewport

    // Garante que o vídeo começa do início se tiver pausado
    video.addEventListener("pause", tryPlay);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observer.disconnect();
      video.removeEventListener("pause", tryPlay);
    };
  }, []);

  return (
    <motion.div
      className={styles.section}
      // Remover scale do spring — scale + opacity juntos com bounce alto
      // geram muitos frames extras. Separar em duas props simples:
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        // Tween é mais previsível e leve que spring com bounce
        type: "tween",
        ease: [0.22, 0.9, 0.3, 1],
        duration: 0.75,
        delay: 1.4, // Aparece um pouco depois do texto para dar foco
      }}
      // Hint pro browser compositar essa camada antecipadamente
      style={{ willChange: "opacity, transform" }}
    >
      <div className={styles.container}>
        <video
          className={styles.idleAnimation}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={modelSectionVideo} type="video/webm" />
          Seu navegador não suporta vídeo.
        </video>
      </div>
    </motion.div>
  );
};

export default ModelSection;
