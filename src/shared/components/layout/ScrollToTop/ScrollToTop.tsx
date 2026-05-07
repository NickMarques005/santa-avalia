import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import useScrollToTop from "@/shared/hooks/ui/scroll/useScrollToTop";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useScrollToTop({
        dependencies: [pathname],
        scrollId: MAIN_LAYOUT_SCROLL_ID,
        behavior: "instant",
    });

    return null;
};

export default ScrollToTop;