import GenericLoader from "@/shared-components/loader/GenericLoader";
import "./styles.css";

interface DefaultButtonProps {
    onClick?: () => void;
    textLabel: string;
    type?: "submit" | "reset" | "button";
    disabled?: boolean;
    loading?: boolean;
}

export default function DefaultButton({
    onClick,
    textLabel,
    type = "button",
    disabled = false,
    loading = false
}: DefaultButtonProps) {

    return (
        <button
            className={`default-button ${disabled && "disabled"}`}
            onClick={onClick}
            type={type}
            disabled={disabled}
        >
            {
                loading ? 
                <GenericLoader size={18} loading={loading} />
                :
                <label className="default-label">{textLabel}</label>
            }
            
        </button>
    );
}