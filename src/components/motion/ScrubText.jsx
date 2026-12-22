import React from "react";
import Reveal from "./Reveal";

/**
 * A paragraph whose words light up as it is scrolled through the screen.
 * The words stay inline, so mixed Arabic and English keep their order.
 */
const ScrubText = ({ text, className }) => {
  const words = text.split(" ");

  return (
    <Reveal as="p" effect="scrub" className={className}>
      {words.map((word, index) => (
        <React.Fragment key={index}>
          {index > 0 && " "}
          <span className="scrub__word" style={{ "--at": index / words.length }}>
            {word}
          </span>
        </React.Fragment>
      ))}
    </Reveal>
  );
};

export default ScrubText;
