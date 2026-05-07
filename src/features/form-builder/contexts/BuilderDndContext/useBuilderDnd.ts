import { useContext } from "react";
import { BuilderDndContext } from "./BuilderDndContext";

export const useBuilderDnd = () => {
    const context = useContext(BuilderDndContext);
    if (!context) {
        throw new Error("useBuilderDnd precisa ser usado dentro de BuilderDndProvider");
    }
    return context;
};