import { useState, useCallback, useRef, FocusEvent } from "react";

export const useToolboxSidebarBehavior = () => {
    const [showSidebarControls, setShowSidebarControls] = useState(false);
    const sidebarRef = useRef<HTMLDivElement>(null);

    const handleMouseEnterSidebar = useCallback(() => {
        setShowSidebarControls(true);
    }, []);

    const handleMouseLeaveSidebar = useCallback(() => {
        setShowSidebarControls(false);
    }, []);

    const handleFocusWithin = useCallback((e: FocusEvent<HTMLDivElement>) => {
        if (sidebarRef.current?.contains(e.target)) {
            setShowSidebarControls(true);
        }
    }, []);

    const handleBlurWithin = useCallback((e: FocusEvent<HTMLDivElement>) => {
        if (sidebarRef.current && !sidebarRef.current.contains(e.relatedTarget as Node)) {
            setShowSidebarControls(false);
        }
    }, []);

    return {
        sidebarRef,
        showSidebarControls,
        handleMouseEnterSidebar,
        handleMouseLeaveSidebar,
        handleFocusWithin,
        handleBlurWithin,
    };
};