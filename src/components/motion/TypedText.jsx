import React, { useEffect, useState } from "react";

const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 2200;

const prefersStillness = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Types each text, holds it, erases it and moves on to the next one. */
const TypedText = ({ texts }) => {
  const [still] = useState(prefersStillness);
  const [{ current, length, erasing }, setState] = useState({
    current: 0,
    length: 0,
    erasing: false,
  });
  const text = texts[current];

  useEffect(() => {
    if (still) return undefined;
    const full = length === text.length;
    const delay = erasing ? ERASE_MS : full ? HOLD_MS : TYPE_MS;
    const timer = setTimeout(() => {
      if (erasing && length === 0) {
        setState({ current: (current + 1) % texts.length, length: 0, erasing: false });
      } else if (full && !erasing) {
        setState({ current, length: length - 1, erasing: true });
      } else {
        setState({ current, length: length + (erasing ? -1 : 1), erasing });
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [current, length, erasing, still, text, texts.length]);

  if (still) return texts[0];

  return (
    <>
      <span className="sr-only">{texts.join(", ")}</span>
      <span aria-hidden="true">
        {text.slice(0, length)}
        <span className="typing-cursor">|</span>
      </span>
    </>
  );
};

export default TypedText;
