import React from "react";

const ARABIC = /[\u0600-\u06FF]/;

/**
 * Splits a short title into pieces that rise one after the other: letters in
 * English, whole words in Arabic, where letters must stay joined.
 * Screen readers get the text in one piece.
 */
const SplitText = ({ text }) => {
  const byWord = ARABIC.test(text);
  let index = 0;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wordIndex) => (
          <React.Fragment key={wordIndex}>
            {wordIndex > 0 && " "}
            <span className="split__word">
              {(byWord ? [word] : [...word]).map((piece) => (
                <span key={index} className="split__piece" style={{ "--i": index++ }}>
                  {piece}
                </span>
              ))}
            </span>
          </React.Fragment>
        ))}
      </span>
    </>
  );
};

export default SplitText;
