import { useEffect, useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Last scroll position of each history entry, keyed by location.key
const positions = new Map();

/**
 * Restores the previous position on back/forward, scrolls to the section in
 * the URL hash or navigation state, and starts every other navigation at the top of the page.
 */
const ScrollManager = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Handle in-app history ourselves, but let the browser restore on reload
  useEffect(() => {
    const setAuto = () => {
      window.history.scrollRestoration = "auto";
    };
    window.history.scrollRestoration = "manual";
    window.addEventListener("pagehide", setAuto);
    return () => {
      window.removeEventListener("pagehide", setAuto);
      setAuto();
    };
  }, []);

  // Layout effect: its cleanup runs before the old page leaves the DOM, while
  // window.scrollY is still that page's position
  useLayoutEffect(() => {
    const { key, hash, state } = location;
    // Set by SectionLink; ignored on back/forward and reload
    const section =
      navigationType === "POP" ? hash.slice(1) : state?.section || hash.slice(1);
    const saved = navigationType === "POP" ? positions.get(key) : undefined;

    // "instant" overrides the global `scroll-behavior: smooth`
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else if (section) {
      document
        .getElementById(section)
        ?.scrollIntoView({ behavior: "smooth" });
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    return () => {
      positions.set(key, window.scrollY);
    };
  }, [location, navigationType]);

  return null;
};

export default ScrollManager;
