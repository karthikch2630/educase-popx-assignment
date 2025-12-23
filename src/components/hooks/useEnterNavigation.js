import { useEffect } from "react";

export default function useEnterNavigation(callback) {
  useEffect(() => {
    const handler = (e) => e.key === "Enter" && callback();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [callback]);
}
