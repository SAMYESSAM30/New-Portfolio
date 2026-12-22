import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Link to a home page section that scrolls to it without leaving a hash in the
 * address bar. The href is kept for "open in new tab" and "copy link".
 */
const SectionLink = ({ section, children, ...props }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (pathname === "/") {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // ScrollManager scrolls to the section once the home page is rendered
      navigate("/", { state: { section } });
    }
  };

  return (
    <a href={`/#${section}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default SectionLink;
