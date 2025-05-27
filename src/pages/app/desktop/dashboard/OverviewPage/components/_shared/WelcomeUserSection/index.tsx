import React from "react";
import { MdWavingHand } from "react-icons/md";
import styles from "./welcomeUserSection.module.css";

interface WelcomeSectionProps {
    userName?: string;
}

const WelcomeSection: React.FC<WelcomeSectionProps> = ({ userName }) => {
    return (
        <div className={styles.welcomeContainer}>
            <div className={styles.welcomeContent}>
                <div className={styles.helloContainer}>
                    <span className={styles.helloText}>Olá</span>
                    <MdWavingHand size={28} />
                </div>
                <h1 className={styles.welcomeText}>
                    Bem-vindo(a), {userName}!
                </h1>
            </div>
        </div>
    );
};

export default WelcomeSection;