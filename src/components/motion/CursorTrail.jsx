import React, { useEffect, useRef } from "react";
import { createTagDealer } from "./htmlTags";
import "./cursorTrail.css";

const POOL_SIZE = 20;
const STEP = 70; // px travelled between two tags
const LIFETIME = 1300; // ms
const CAN_PLAY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const between = (min, max) => min + Math.random() * (max - min);
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

const drop = (tag, x, y, dx, dy) => {
  // Keeps some of the pointer's speed, then falls
  const driftX = clamp(dx * 0.5, 60) + between(-15, 15);
  const driftY = clamp(dy * 0.3, 30);
  const tilt = between(-25, 25);
  const at = (left, top, rotate, scale) =>
    `translate(${left}px, ${top}px) translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`;

  tag.getAnimations().forEach((animation) => animation.cancel());
  tag.animate(
    [
      { opacity: 0, transform: at(x, y, 0, 0.4), easing: "ease-out" },
      {
        opacity: 0.75,
        transform: at(x + driftX * 0.6, y + driftY - 12, tilt * 0.4, 1),
        offset: 0.2,
        easing: "ease-in",
      },
      { opacity: 0, transform: at(x + driftX, y + driftY + 80, tilt, 0.85) },
    ],
    { duration: LIFETIME }
  );
};

// Leaves falling HTML tags behind the mouse. Mouse only: touch screens and
// visitors who prefer reduced motion get nothing.
const CursorTrail = () => {
  const layer = useRef(null);

  useEffect(() => {
    const media = window.matchMedia?.(CAN_PLAY);
    const tags = layer.current.children;
    if (!media || !tags[0].animate) return undefined;

    const nextTag = createTagDealer();
    let last = null;
    let count = 0;

    const onMove = ({ pointerType, clientX: x, clientY: y, buttons, target }) => {
      // Stay out of the way while typing, selecting text or dragging
      const busy = buttons > 0 || target.closest?.("input, textarea, select");
      if (pointerType !== "mouse" || !media.matches || busy) {
        last = null;
        return;
      }
      if (!last) {
        last = { x, y };
        return;
      }

      const dx = x - last.x;
      const dy = y - last.y;
      if (Math.hypot(dx, dy) < STEP) return;

      const tag = tags[count % POOL_SIZE];
      tag.textContent = nextTag();
      drop(tag, x, y, dx, dy);
      count += 1;
      last = { x, y };
    };

    const onLeave = () => {
      last = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="cursor-trail" ref={layer} aria-hidden="true">
      {Array.from({ length: POOL_SIZE }, (_, index) => (
        <span className="cursor-trail__tag" key={index} />
      ))}
    </div>
  );
};

export default CursorTrail;
