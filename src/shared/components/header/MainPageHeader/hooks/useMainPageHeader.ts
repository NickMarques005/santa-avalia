import { useEffect, useState } from "react";
import { useUser } from "@/app/providers/user/UserProvider";

export const useMainPageHeader = () => {
  const { user, userLoading } = useUser();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!userLoading) {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    }
  }, [userLoading]);

  return { user, userLoading, isVisible };
}
