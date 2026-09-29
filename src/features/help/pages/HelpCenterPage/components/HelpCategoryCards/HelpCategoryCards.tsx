import { Link } from "react-router-dom";
import styles from "./HelpCategoryCards.module.scss";
import { HELP_CENTER_CATEGORIES } from "@/features/help/constants/helpCenterCategories";
import { LuChevronRight } from "react-icons/lu";

const HelpCategoryCards = () => {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Precisa de ajuda?</h2>
        <p className={styles.subtitle}>
          Selecione um tópico abaixo para tirar suas dúvidas.
        </p>
      </div>

      <div className={styles.grid}>
        {HELP_CENTER_CATEGORIES.map((category) => (
          <Link
            key={category.title}
            to={category.href}
            className={styles.card}
            style={
              {
                "--card-accent": category.accent,
              } as React.CSSProperties
            }
          >
            <div className={styles.iconWrapper}>
              {category.icon && (
                <category.icon
                  color={"currentColor"}
                  className={styles.icon}
                  size={24}
                />
              )}
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{category.title}</h3>
              <p className={styles.cardDesc}>{category.description}</p>
            </div>
            <span className={styles.arrow}>
              <LuChevronRight size={20} color="currentColor" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default HelpCategoryCards;
