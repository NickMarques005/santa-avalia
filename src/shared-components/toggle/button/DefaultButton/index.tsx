import "./styles.css";

interface DefaultButtonProps {
    onClick?: () => void;
    textLabel: string;
    type?: "submit" | "reset" | "button";
}

export default function DefaultButton({
    onClick,
    textLabel,
    type = "button"
}: DefaultButtonProps) {

    return (
        <button
            className={`default-button`}
            onClick={onClick}
            type={type}
        >
            <label className="default-label">{textLabel}</label>
        </button>
    );
}