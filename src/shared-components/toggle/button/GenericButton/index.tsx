import { BaseIconProps } from "@/types/components/IconTypes";
import { BaseIcon } from "../../../icon/BaseIcon";
import "./styles.css";

interface GenericButtonProps {
    onClick: () => void
    label?: string;
    iconLeft?: BaseIconProps;
    iconRight?: BaseIconProps;
    textLabel: string;
    variant?: string;
}

export default function GenericButton({
    onClick,
    textLabel,
    iconLeft,
    iconRight,
    variant
}: GenericButtonProps) {
    return (
        <button className={`generic-button ${variant}`} onClick={onClick}>
            {iconLeft && <BaseIcon name={iconLeft.name} size={iconLeft.size} color={iconLeft.color} />}
            {textLabel && <label className={`generic-label`}>{textLabel}</label>}
            {iconRight && <BaseIcon name={iconRight.name} size={iconRight.size} color={iconRight.color} />}
        </button>
    );
}