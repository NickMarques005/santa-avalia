import React from "react";
import { usePrint } from "@/app/contexts/global/feature/PrintContext";
import PrintOptionsFloatingPanel from "../PrintOptionsFloatingPanel";

const PrintRenderer: React.FC = () => {
    const { state, closePrintOptionsPanel } = usePrint();

    return (
        <>
            <PrintOptionsFloatingPanel isOpen={state.isPanelOptionsOpen} onClose={closePrintOptionsPanel} />
        </>
    );
};


export default PrintRenderer;