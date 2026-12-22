import React from "react";
import Reveal from "./Reveal";
import SplitText from "./SplitText";

const SectionHeading = ({ title, subtitle }) => (
  <>
    <Reveal as="h2" effect="title" className="section__title">
      <SplitText text={title} />
    </Reveal>
    <Reveal as="span" effect="blur" className="section__subtitle">
      {subtitle}
    </Reveal>
  </>
);

export default SectionHeading;
