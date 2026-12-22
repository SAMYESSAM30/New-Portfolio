import React, { useEffect, useRef } from "react";
import { observeReveal } from "./observer";
import "./motion.css";

/**
 * Animates its element in when it enters the screen and out when it leaves.
 *
 * effect: "rise" (default), "card", "start" or "end" (from that side, follows
 * the text direction), "title", "blur", "photo", "scrub", or "still" to only
 * mark the element for its own CSS.
 */
const Reveal = ({ as: Tag = "div", effect = "rise", children, ...props }) => {
  const ref = useRef(null);

  useEffect(() => observeReveal(ref.current), []);

  return (
    <Tag ref={ref} data-reveal={effect} {...props}>
      {children}
    </Tag>
  );
};

export default Reveal;
