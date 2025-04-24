import ToggleButton from "@/shared-components/toggle/button/GenericButton";
import "./styles.css";

export const SeeEventsContainer = () => {
    return (
        <div className={"see-events-container"}>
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