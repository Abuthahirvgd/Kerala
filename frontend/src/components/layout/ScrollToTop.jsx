import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant" // We want instant reset for page switches, transitions handle visual effects
    });
  }, [pathname]);

  return null;
}
