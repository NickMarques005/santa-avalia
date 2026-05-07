import styles from "./PurposeEventSection.module.scss";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import React from "react";
import CardGlowOverlay from "../CardGlowOverlay";
import images from "@/shared/utils/ui/images/images";

const PurposeEventSection = () => {
  const motionX = useMotionValue(0.5);
  const motionY = useMotionValue(0.5);

  const smoothX = useSpring(motionX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(motionY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(smoothY, [0, 1], [15, -15]);
  const rotateY = useTransform(smoothX, [0, 1], [-15, 15]);

  const translateX = useTransform(smoothX, [0, 1], [-7, 7]);
  const translateY = useTransform(smoothY, [0, 1], [-7, 7]);

  const scale = useMotionValue(1);
  const smoothScale = useSpring(scale, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    motionX.set(x);
    motionY.set(y);
    scale.set(1.05);
  };

  const handleMouseLeave = () => {
    motionX.set(0.5);
    motionY.set(0.5);
    scale.set(1);
  };

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <CardGlowOverlay side="right" />
        <motion.div
          className={styles.cardContainer}
          style={{
            rotateX,
            rotateY,
            perspective: 1000,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, scale: 0.9, x: -80, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.div
            className={styles.imageWrapper}
            style={{
              x: translateX,
              y: translateY,
              scale: smoothScale,
            }}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
          >
            {/* IMAGEM SHADOW / LAYER 1 */}
            <motion.img
              className={styles.imageShadow}
              src={images.main_images.illustration.main_page_event_illustration}
              alt="Organização de Eventos"
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                x: translateX,
                y: translateY,
                opacity: 0.6,
                filter: "blur(5px)",
                mixBlendMode: "multiply",
                position: "absolute",
                top: 0,
                left: 0,
                width: "110%",
                pointerEvents: "none",
                userSelect: "none",
                zIndex: 1,
              }}
            />

            {/* IMAGEM PRINCIPAL / LAYER 2 */}
            <motion.img
              className={styles.image}
              src={images.main_images.illustration.main_page_event_illustration}
              alt="Organização de Eventos"
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                x: translateX,
                y: translateY,
                zIndex: 2,
              }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.textWrapper}
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2>Organize eventos de forma flexível e profissional</h2>
          <p>
            Crie e gerencie eventos acadêmicos de forma simples e eficiente.
            Defina datas, horários, participantes e acompanhe tudo de maneira
            organizada em uma plataforma fácil de usar.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PurposeEventSection;
