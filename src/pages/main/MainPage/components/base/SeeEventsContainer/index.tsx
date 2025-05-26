import ToggleButton from "@/shared-components/toggle/button/GenericButton";
import styles from "./seeEventsContainer.module.css";

export const SeeEventsContainer = () => {
    return (
        <div className={styles.seeEventsContainer}>
            <ToggleButton
                onClick={() => console.log("go to events!")} 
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