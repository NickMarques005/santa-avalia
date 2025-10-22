import AppPaths from "@/shared/constants/paths/app/appPaths";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import ErrorPaths from "@/shared/constants/paths/errorPaths";
import MainPaths from "@/shared/constants/paths/mainPaths";

const pathGroups = {
    APP: Object.values(AppPaths),
    AUTH: Object.values(AuthPaths),
    ERROR: Object.values(ErrorPaths),
    MAIN: Object.values(MainPaths),
};

const getSection = (path: string): keyof typeof pathGroups | null => {
    for (const [section, paths] of Object.entries(pathGroups)) {
        if (paths.some(p => path.startsWith(p))) {
            return section as keyof typeof pathGroups;
        }
    }
    return null;
}

/**
 * Define se a navegação deve usar replace em vez de push.
 */
export const shouldReplaceNavigation = (fromPath: string, toPath: string): boolean => {
    const fromSection = getSection(fromPath);
    const toSection = getSection(toPath);

    if (!fromSection || !toSection) return false;

    const isFromNotAllowedSections = ["AUTH", "ERROR"].includes(fromSection);
    const isCrossSection = fromSection !== toSection;

    if (isFromNotAllowedSections && isCrossSection) {
        return true;
    }

    return false;
}
