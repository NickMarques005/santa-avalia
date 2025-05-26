import ToggleButton from "@/shared-components/toggle/button/GenericButton";
import styles from "./seeEventsContainer.module.css";

interface SeeEventsContainerProps {
    goToEvents: () => void;
}

export const SeeEventsContainer = ({
    goToEvents
}: SeeEventsContainerProps) => {
    return (
        <div className={styles.seeEventsContainer}>
            <ToggleButton
                onClick={goToEvents} 
                textLabel={"Ver Eventos"}
                iconRight={{
                    name: "FaAngleRight",
                    color: 'white'
                }}
                variant={"main"}
            />
        </div>
    );
};