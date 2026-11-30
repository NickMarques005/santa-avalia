import { type CSSProperties, Fragment, type ReactNode } from "react";
import styles from "./SectionTitle.module.scss";
import { SectionTitleProps } from "./types";

// Separa por palavra (--i contínuo a partir de offset). Com perChar, cada
// palavra vira um bloco que não quebra e as letras recebem o --i
const split = (text: string, offset: number, className: string, perChar = false) => {
  let index = offset;
  return text.split(" ").map((word, wordIndex) => {
    const content: ReactNode = perChar
      ? [...word].map((char, charIndex) => (
          <span key={charIndex} className={className} style={{ "--i": index++ } as CSSProperties}>
            {char}
          </span>
        ))
      : word;

    return (
      <Fragment key={wordIndex}>
        {wordIndex > 0 && " "}
        <span
          className={perChar ? styles.wordBox : className}
          style={perChar ? undefined : ({ "--i": index++ } as CSSProperties)}
        >
          {content}
        </span>
      </Fragment>
    );
  });
};

// Título de 2 linhas das seções da landing, com a 2ª linha em destaque.
// Dentro de uma seção com useReveal, entra com a animação de `reveal`
const SectionTitle = ({ lead, highlight, as: Tag = "h2", align = "start", reveal = "rise", adornment, id, className }: SectionTitleProps) => {
  const renderHighlight = () => {
    if (reveal === "words") return split(highlight, lead.split(" ").length, `${styles.word} ${styles.gradient}`);
    if (reveal === "import") {
      return (
        <span className={`${styles.inner} ${styles.importBox}`}>
          {split(highlight, 0, `${styles.char} ${styles.gradient}`, true)}
          {adornment}
        </span>
      );
    }
    if (reveal === "convert") {
      return (
        <span className={styles.inner}>
          <span className={`${styles.gradient} ${styles.convertTo}`}>{highlight}</span>
          <span className={styles.convertFrom} aria-hidden>
            {highlight}
          </span>
          {adornment}
        </span>
      );
    }
    if (reveal === "fill") {
      return (
        <span className={`${styles.inner} ${styles.fillBox}`}>
          <span className={styles.outline} aria-hidden>
            {highlight}
          </span>
          <span className={`${styles.fillText} ${styles.gradient}`}>{highlight}</span>
          {adornment}
        </span>
      );
    }
    return (
      <span className={styles.inner}>
        <span className={styles.gradient}>{highlight}</span>
        {adornment}
      </span>
    );
  };

  return (
    <Tag id={id} className={`${styles.title} ${styles[align]} ${styles[reveal]} ${className ?? ""}`}>
      <span className={styles.line}>
        {reveal === "words" ? split(lead, 0, styles.word) : <span className={styles.inner}>{lead}</span>}
      </span>{" "}
      <span className={styles.line}>{renderHighlight()}</span>
    </Tag>
  );
};

export default SectionTitle;
